import { PropsWithChildren } from 'react';
import { Platform, ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { useWorkoutSessionStore } from '@/store/workoutSessionStore';

/**
 * Returns the bottom scroll padding needed so neither the Floating Island Tab Bar
 * nor `FloatingWorkoutBar` ever overlaps bottom cards on `Home`, `Program`, `Progress`, or `Profile`.
 */
export function useWorkoutBarBottomInset(basePadding: number = spacing.huge): number {
  const insets = useSafeAreaInsets();
  const hasActiveSession = useWorkoutSessionStore((s) => Boolean(s.session && !s.session.completed));
  const islandClearance =
    (Platform.OS === 'ios'
      ? Math.max(insets.bottom - 6, 12)
      : Platform.OS === 'android'
        ? Math.max(insets.bottom + 8, 12)
        : 12) + 68;
  const normalPadding = islandClearance + Math.max(16, basePadding - 16);
  return hasActiveSession ? normalPadding + 74 : normalPadding;
}

export function Screen({
  children,
  scroll = true,
  style,
}: PropsWithChildren<{ scroll?: boolean; style?: ViewStyle }>) {
  const colors = useThemeColors();
  const bottomInset = useWorkoutBarBottomInset(spacing.huge);
  const content = (
    <View
      style={[
        styles.content,
        { paddingBottom: bottomInset },
        style,
      ]}
    >
      {children}
    </View>
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      {scroll ? (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { flexGrow: 1 },
  content: { flex: 1, paddingHorizontal: 20, paddingTop: spacing.lg },
});
