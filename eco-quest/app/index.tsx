import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenBackground, GlassCard, PrimaryButton, AppShell, TagPill } from '../src/components/ui';
import { useEco } from '../src/state/EcoProvider';
import { formatDateKey } from '../src/utils/date';
import { Tag } from '../src/types';
import { Pressable } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { daily, loading, selectChoice, user, toggleDevMode, resetForToday } = useEco();
  const today = formatDateKey();
  const ecoScore = user.streak * 10 + user.history.length * 5;
  const badge =
    user.streak >= 7 ? '레전드 🌟' : user.streak >= 3 ? '브론즈 🥉' : user.streak >= 1 ? '스타터 ✨' : '준비중';

  useEffect(() => {
    if (loading || !daily) return;
    if (daily.status === 'quest') {
      router.replace('/quest');
    }
  }, [daily, loading, router]);

  const handleSelect = async (tag: Tag) => {
    await selectChoice(tag);
    router.push('/quest');
  };

  if (loading || !daily) {
    return (
      <ScreenBackground>
        <View className="flex-1 items-center justify-center">
          <Text className="text-white text-lg font-medium">데이터 불러오는 중...</Text>
        </View>
      </ScreenBackground>
    );
  }

  const completedToday = user.devMode
    ? (user.devRuns ?? 0) >= 100 // dev 모드에서는 100회 초과 시에만 완료 상태로 취급
    : user.lastCompletedDate === today || daily.status === 'complete';

  return (
    <ScreenBackground>
      <AppShell
        title="오늘의 에코 스토리 ✨"
        subtitle="하루 한 번 랜덤 스토리를 고르고 퀘스트를 시작하세요"
        footer="오프라인 저장 · 하루 1회 선택 · 친환경 퀴즈 느낌으로 진행!"
      >
        <GlassCard>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>
              Dev 모드 {user.devMode ? 'ON' : 'OFF'} {user.devMode ? '🧪' : ''}
            </Text>
            <Pressable onPress={toggleDevMode} style={{ paddingVertical: 6, paddingHorizontal: 12 }}>
              <Text style={{ color: '#bef264', fontWeight: '700' }}>
                {user.devMode ? '끄기' : '켜기'}
              </Text>
            </Pressable>
          </View>
        </GlassCard>

        <GlassCard>
          <View style={{ gap: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ gap: 4 }}>
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>나의 에코 점수</Text>
              <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>
                점수 {ecoScore} · 뱃지 {badge}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end', gap: 4 }}>
              <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}>연속 {user.streak}일</Text>
              <View style={{ width: 120, height: 8, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 8 }}>
                <View
                  style={{
                    width: `${Math.min(user.streak, 7) / 7 * 100}%`,
                    height: 8,
                    backgroundColor: '#a5f3fc',
                    borderRadius: 8,
                  }}
                />
              </View>
            </View>
          </View>
        </GlassCard>

        <GlassCard>
          <View style={{ gap: 12 }}>
            <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>
              {completedToday ? '오늘의 퀘스트 완료 🎉' : '랜덤 스토리'}
            </Text>
            <Text style={{ color: 'rgba(255,255,255,0.92)', fontSize: 16, lineHeight: 22 }}>
              {daily.story.text}
            </Text>
            {completedToday && daily.quest ? (
              <View style={{ gap: 8, marginTop: 8 }}>
                <TagPill tag={daily.quest.tag} />
                <Text style={{ color: '#fff', fontSize: 17, fontWeight: '700' }}>{daily.quest.title}</Text>
                <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 15 }}>{daily.quest.desc}</Text>
              </View>
            ) : null}
          </View>
        </GlassCard>

        {completedToday ? (
          <View style={{ gap: 10 }}>
            <PrimaryButton onPress={() => router.replace('/complete')}>완료 화면 다시 보기 🏆</PrimaryButton>
            <PrimaryButton onPress={() => router.push('/history')}>히스토리 보기 📒</PrimaryButton>
            {user.devMode && (user.devRuns ?? 0) < 100 ? (
              <PrimaryButton onPress={resetForToday}>다시 플레이 (Dev) 🔁</PrimaryButton>
            ) : null}
          </View>
        ) : (
          <>
            <View style={{ gap: 10 }}>
              {daily.story.choices.map((choice) => (
                <PrimaryButton key={choice.label} onPress={() => handleSelect(choice.tag)}>
                  {choice.label} {choice.tag === 'outdoor' ? '🌲' : choice.tag === 'home' ? '🏠' : '🏫'}
                </PrimaryButton>
              ))}
            </View>

            <GlassCard>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'space-between' }}>
                <TagPill tag="home" />
                <View style={{ flex: 1, gap: 6 }}>
                  <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>
                    오늘은 한 번만 선택할 수 있어요. 선택 후 퀘스트 화면으로 이동합니다!
                  </Text>
                  {user.devMode ? (
                    <Text style={{ color: '#bef264', fontSize: 12 }}>
                      Dev 모드 ON · {user.devRuns ?? 0}/100 시뮬레이션 가능
                    </Text>
                  ) : (
                    <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>
                      설정에서 Dev 모드를 켜면 최대 100회까지 시뮬레이션할 수 있어요.
                    </Text>
                  )}
                </View>
              </View>
            </GlassCard>
          </>
        )}
      </AppShell>
    </ScreenBackground>
  );
}

