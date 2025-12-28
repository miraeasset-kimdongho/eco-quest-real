import React, { useEffect, useMemo } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenBackground, GlassCard, PrimaryButton, TagPill, AppShell } from '../src/components/ui';
import { useEco } from '../src/state/EcoProvider';
import { formatDateKey, formatDisplayDate } from '../src/utils/date';

export default function CompleteScreen() {
  const { daily, loading, user } = useEco();
  const router = useRouter();
  const today = formatDateKey();

  useEffect(() => {
    if (loading) return;
    if (!daily) {
      router.replace('/');
      return;
    }
    if (daily.status !== 'complete' && user.lastCompletedDate !== today) {
      router.replace('/');
    }
  }, [daily, loading, router, today, user.lastCompletedDate]);

  const rewardMessage = useMemo(() => {
    if (user.streak >= 7) return '레전드 에코러!';
    if (user.streak >= 3) return '브론즈 에코러!';
    if (user.streak >= 1) return '첫 에코 퀘스트 완료!';
    return '오늘도 수고했어요!';
  }, [user.streak]);

  return (
    <ScreenBackground>
      <AppShell
        title="실천 완료! 🏆"
        subtitle={`연속 ${user.streak}일 달성`}
        footer="오늘의 기록이 저장되었어요. 내일도 도전! ✨"
      >
        <GlassCard>
          <View style={{ gap: 12 }}>
            <Text style={{ color: '#fff', fontSize: 22, fontWeight: '800' }}>{rewardMessage}</Text>
            <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 15 }}>
              {formatDisplayDate(today)} 완료 기준
            </Text>
            {daily?.quest ? (
              <View style={{ gap: 8 }}>
                <TagPill tag={daily.quest.tag} />
                <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>{daily.quest.title}</Text>
                <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 15 }}>{daily.quest.desc}</Text>
              </View>
            ) : null}
          </View>
        </GlassCard>

        <View style={{ gap: 10, marginTop: 'auto' }}>
          <PrimaryButton onPress={() => router.push('/history')}>최근 7일 히스토리 보기 📒</PrimaryButton>
          <PrimaryButton onPress={() => router.replace('/')}>홈으로 돌아가기 🏠</PrimaryButton>
        </View>
      </AppShell>
    </ScreenBackground>
  );
}

