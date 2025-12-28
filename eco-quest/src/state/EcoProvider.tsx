import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { stories } from '../data/stories';
import { quests } from '../data/quests';
import { DailyState, Tag, UserState } from '../types';
import { formatDateKey, getYesterdayKey } from '../utils/date';

const USER_KEY = 'ecoquest:user';
const DAILY_KEY = 'ecoquest:daily';

const initialUser: UserState = {
  lastCompletedDate: null,
  streak: 0,
  history: [],
  devMode: false,
  devRuns: 0,
};

type EcoContextShape = {
  user: UserState;
  daily: DailyState | null;
  loading: boolean;
  selectChoice: (tag: Tag) => Promise<void>;
  completeQuest: () => Promise<void>;
  resetForToday: () => Promise<void>;
  toggleDevMode: () => Promise<void>;
};

const EcoContext = createContext<EcoContextShape | null>(null);

const pickStory = () => {
  const index = Math.floor(Math.random() * stories.length);
  return stories[index];
};

const pickQuest = (tag: Tag) => {
  const filtered = quests.filter((quest) => quest.tag === tag);
  if (filtered.length === 0) return undefined;
  const index = Math.floor(Math.random() * filtered.length);
  return filtered[index];
};

const createDaily = (date: string): DailyState => ({
  date,
  story: pickStory(),
  status: 'story',
});

export const EcoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserState>(initialUser);
  const [daily, setDaily] = useState<DailyState | null>(null);
  const [loading, setLoading] = useState(true);

  const persist = useCallback(async (nextUser: UserState, nextDaily: DailyState) => {
    await AsyncStorage.multiSet([
      [USER_KEY, JSON.stringify(nextUser)],
      [DAILY_KEY, JSON.stringify(nextDaily)],
    ]);
  }, []);

  const hydrate = useCallback(async () => {
    const today = formatDateKey();
    let nextUser = initialUser;
    let nextDaily: DailyState = createDaily(today);

    try {
      const entries = await AsyncStorage.multiGet([USER_KEY, DAILY_KEY]);
      const userRaw = entries.find(([key]) => key === USER_KEY)?.[1];
      const dailyRaw = entries.find(([key]) => key === DAILY_KEY)?.[1];

      if (userRaw) {
        nextUser = JSON.parse(userRaw);
      }

      if (dailyRaw) {
        const parsedDaily = JSON.parse(dailyRaw) as DailyState;
        nextDaily = parsedDaily.date === today ? parsedDaily : createDaily(today);
      }
    } catch (error) {
      console.warn('상태 불러오기 실패', error);
    }

    if (nextUser.lastCompletedDate === today) {
      nextDaily = { ...nextDaily, status: 'complete' };
    }

    if (nextUser.devMode) {
      // dev 모드에서는 항상 새 스토리부터 시작
      nextDaily = createDaily(today);
    }

    setUser(nextUser);
    setDaily(nextDaily);
    setLoading(false);
    await persist(nextUser, nextDaily);
  }, [persist]);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const resetForToday = useCallback(async () => {
    const today = formatDateKey();
    const nextDaily = createDaily(today);
    setDaily(nextDaily);
    await AsyncStorage.setItem(DAILY_KEY, JSON.stringify(nextDaily));
  }, []);

  const toggleDevMode = useCallback(async () => {
    const nextUser: UserState = {
      ...user,
      devMode: !user.devMode,
      devRuns: 0,
      lastCompletedDate: null, // dev 모드에서는 날짜 완료 상태를 리셋
    };
    const today = formatDateKey();
    const nextDaily = createDaily(today);
    setUser(nextUser);
    setDaily(nextDaily);
    await persist(nextUser, nextDaily);
  }, [persist, user]);

  const selectChoice = useCallback(
    async (tag: Tag) => {
      if (!daily || daily.status !== 'story') return;

      const quest = pickQuest(tag);
      if (!quest) return;

      const nextDaily: DailyState = {
        ...daily,
        choiceTag: tag,
        quest,
        status: 'quest',
      };

      setDaily(nextDaily);
      await AsyncStorage.setItem(DAILY_KEY, JSON.stringify(nextDaily));
    },
    [daily],
  );

  const completeQuest = useCallback(async () => {
    if (!daily || !daily.quest) return;
    const today = formatDateKey();
    const yesterday = getYesterdayKey();

    const nextStreak = user.lastCompletedDate === yesterday ? user.streak + 1 : 1;
    const nextHistory = [
      {
        date: today,
        title: daily.quest.title,
        tag: daily.quest.tag,
      },
      ...user.history,
    ].slice(0, 30);

    if (user.devMode) {
      const runs = (user.devRuns ?? 0) + 1;
      const nextUser: UserState = {
        ...user,
        devRuns: runs,
        // dev 모드에서는 날짜 완료를 기록하지 않아 반복 실행을 막지 않음
        lastCompletedDate: user.lastCompletedDate,
        history: nextHistory,
      };
      const allowed = runs < 100;
      const nextDaily = allowed ? createDaily(today) : { ...daily, status: 'complete' };
      setUser(nextUser);
      setDaily(nextDaily);
      await persist(nextUser, nextDaily);
      return;
    }

    const nextUser: UserState = {
      lastCompletedDate: today,
      streak: nextStreak,
      history: nextHistory,
      devMode: user.devMode,
      devRuns: user.devRuns,
    };

    const nextDaily: DailyState = { ...daily, status: 'complete' };

    setUser(nextUser);
    setDaily(nextDaily);
    await persist(nextUser, nextDaily);
  }, [daily, persist, user.devMode, user.devRuns, user.history, user.lastCompletedDate, user.streak]);

  const value = useMemo(
    () => ({
      user,
      daily,
      loading,
      selectChoice,
      completeQuest,
      resetForToday,
      toggleDevMode,
    }),
    [completeQuest, daily, loading, resetForToday, selectChoice, toggleDevMode, user],
  );

  return <EcoContext.Provider value={value}>{children}</EcoContext.Provider>;
};

export const useEco = () => {
  const ctx = useContext(EcoContext);
  if (!ctx) {
    throw new Error('useEco는 EcoProvider 내부에서만 사용할 수 있습니다.');
  }
  return ctx;
};

