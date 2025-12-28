import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type BaseProps = {
  children: React.ReactNode;
  className?: string;
};

export const ScreenBackground: React.FC<BaseProps> = ({ children, className }) => (
  <LinearGradient
    colors={['rgba(52, 211, 153, 0.3)', 'rgba(56, 189, 248, 0.3)', 'rgba(99, 102, 241, 0.3)']}
    style={styles.flex}
    className={className}
  >
    <SafeAreaView style={styles.screenPadding}>{children}</SafeAreaView>
  </LinearGradient>
);

export const GlassCard: React.FC<BaseProps> = ({ children, className }) => (
  <BlurView intensity={40} tint="light" style={styles.glass} className={className}>
    <View style={styles.cardInner}>{children}</View>
  </BlurView>
);

export const PrimaryButton: React.FC<
  BaseProps & {
    onPress?: () => void;
  }
> = ({ children, className, onPress }) => (
  <Pressable onPress={onPress} style={styles.primaryButton} className={className}>
    <Text style={styles.primaryButtonText}>{children}</Text>
  </Pressable>
);

export const TagPill: React.FC<{
  tag: string;
  className?: string;
}> = ({ tag, className }) => {
  const labelMap: Record<string, string> = {
    outdoor: '아웃도어',
    campus: '캠퍼스',
    home: '집',
  };

  return (
    <View style={styles.tagPill} className={className}>
      <Text style={styles.tagText}>{labelMap[tag] ?? tag}</Text>
    </View>
  );
};

export const AppShell: React.FC<
  BaseProps & {
    title: string;
    subtitle?: string;
    footer?: string;
  }
> = ({ title, subtitle, footer, children }) => {
  return (
    <View style={styles.shell}>
      <View style={styles.headerRow}>
        <Text style={styles.logo}>🌿</Text>
        <View>
          <Text style={styles.logoTitle}>Eco Quest</Text>
          <Text style={styles.logoSubtitle}>친환경 선택 퀘스트</Text>
        </View>
      </View>

      <View style={styles.titleBlock}>
        <Text style={styles.screenTitle}>{title}</Text>
        {subtitle ? <Text style={styles.screenSubtitle}>{subtitle}</Text> : null}
      </View>

      <View style={styles.body}>{children}</View>

      {footer ? (
        <View style={styles.footer}>
          <Text style={styles.footerText}>{footer}</Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screenPadding: { flex: 1, paddingHorizontal: 20, paddingVertical: 16 },
  glass: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderColor: 'rgba(255,255,255,0.3)',
    borderWidth: 1,
    borderRadius: 24,
    overflow: 'hidden',
  },
  cardInner: { padding: 16 },
  primaryButton: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderColor: 'rgba(255,255,255,0.4)',
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  tagPill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderColor: 'rgba(255,255,255,0.4)',
    borderWidth: 1,
  },
  tagText: { color: '#fff', fontWeight: '600', fontSize: 12 },
  shell: { flex: 1, gap: 12 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 18,
    padding: 10,
    borderColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
  },
  logo: { fontSize: 22 },
  logoTitle: { color: '#fff', fontWeight: '800', fontSize: 16, letterSpacing: 0.2 },
  logoSubtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  titleBlock: { gap: 4 },
  screenTitle: { color: '#fff', fontSize: 24, fontWeight: '800' },
  screenSubtitle: { color: 'rgba(255,255,255,0.85)', fontSize: 14 },
  body: { flex: 1, gap: 12 },
  footer: {
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 14,
    borderColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
  },
  footerText: { color: 'rgba(255,255,255,0.85)', fontSize: 12, textAlign: 'center' },
});

