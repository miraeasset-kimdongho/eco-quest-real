import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenBackground, GlassCard, PrimaryButton, TagPill, AppShell } from '../src/components/ui';
import { useEco } from '../src/state/EcoProvider';
import { formatDateKey } from '../src/utils/date';

export default function QuestScreen() {
  const { daily, loading, completeQuest, user } = useEco();
  const router = useRouter();
  const today = formatDateKey();

  useEffect(() => {
    if (loading) return;
    if (!daily || daily.status === 'story' || !daily.quest) {
      router.replace('/');
      return;
    }
    if (user.lastCompletedDate === today || daily.status === 'complete') {
      router.replace('/complete');
    }
  }, [daily, loading, router, today, user.lastCompletedDate]);

  if (loading || !daily || !daily.quest) {
    return (
      <ScreenBackground>
        <View className="flex-1 items-center justify-center">
          <Text className="text-white text-lg font-medium">퀘스트를 준비 중...</Text>
        </View>
      </ScreenBackground>
    );
  }

  const handleComplete = async () => {
    await completeQuest();
    router.replace('/complete');
  };

  return (
    <ScreenBackground>
      <AppShell
        title="미니 에코 퀘스트 🚀"
        subtitle="선택한 태그로 랜덤 매칭된 오늘의 미션"
        footer={user.devMode ? 'Dev 모드: 시뮬레이션 완료가 100회까지 허용됩니다.' : '완료를 누르면 streak가 업데이트돼요!'}
      >
        <GlassCard>
          <View style={{ gap: 12 }}>
            <TagPill tag={daily.quest.tag} />
            <Text style={{ color: '#fff', fontSize: 20, fontWeight: '800' }}>{daily.quest.title}</Text>
            <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 16, lineHeight: 22 }}>
              {daily.quest.desc}
            </Text>
          </View>
        </GlassCard>

        <View style={{ gap: 10, marginTop: 'auto' }}>
          <PrimaryButton onPress={handleComplete}>실천 완료 ✅</PrimaryButton>
          <PrimaryButton onPress={() => router.push('/history')}>
            최근 7일 히스토리 보기 📒
          </PrimaryButton>
        </View>
      </AppShell>
    </ScreenBackground>
  );
}

