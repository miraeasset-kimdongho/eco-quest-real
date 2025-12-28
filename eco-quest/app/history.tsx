import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenBackground, GlassCard, PrimaryButton, TagPill, AppShell } from '../src/components/ui';
import { useEco } from '../src/state/EcoProvider';
import { formatDisplayDate } from '../src/utils/date';

export default function HistoryScreen() {
  const { user } = useEco();
  const router = useRouter();

  const data = user.history.slice(0, 7);

  return (
    <ScreenBackground>
      <AppShell
        title="히스토리 📒"
        subtitle="최근 7일의 에코 퀘스트 기록"
        footer="꾸준히 하면 streak가 쌓여요!"
      >
        {data.length === 0 ? (
          <GlassCard>
            <Text style={{ color: 'rgba(255,255,255,0.85)' }}>
              아직 완료 기록이 없어요. 오늘 첫 퀘스트를 시작해보세요!
            </Text>
          </GlassCard>
        ) : (
          <FlatList
            data={data}
            keyExtractor={(item) => `${item.date}-${item.title}`}
            contentContainerStyle={{ gap: 12 }}
            renderItem={({ item }) => (
              <GlassCard>
                <View style={{ gap: 8 }}>
                  <TagPill tag={item.tag} />
                  <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>{item.title}</Text>
                  <Text style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>
                    {formatDisplayDate(item.date)}
                  </Text>
                </View>
              </GlassCard>
            )}
          />
        )}

        <View style={{ marginTop: 'auto' }}>
          <PrimaryButton onPress={() => router.back()}>돌아가기 🔙</PrimaryButton>
        </View>
      </AppShell>
    </ScreenBackground>
  );
}

