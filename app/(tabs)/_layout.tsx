import React, { useEffect, useRef } from 'react';
import { router, Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Animated, Platform, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FloatingWorkoutBar } from '@/components/workout/FloatingWorkoutBar';
import { useThemeColors } from '@/constants/colors';
import { fonts } from '@/constants/typography';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { hapticLight } from '@/lib/haptics';
import { useI18n } from '@/lib/i18n';

function AnimatedTabIcon({
  name,
  size,
  color,
  focused,
  activePillColor,
}: {
  name: keyof typeof Ionicons.glyphMap;
  size: number;
  color: string;
  focused: boolean;
  activePillColor: string;
}) {
  const reducedMotion = useReducedMotion();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const prevFocusedRef = useRef(focused);

  useEffect(() => {
    if (focused && !prevFocusedRef.current && !reducedMotion) {
      scaleAnim.setValue(0.84);
      Animated.spring(scaleAnim, {
        toValue: 1,
        stiffness: 380,
        damping: 18,
        mass: 0.7,
        useNativeDriver: true,
      }).start();
    }
    prevFocusedRef.current = focused;
  }, [focused, reducedMotion, scaleAnim]);

  return (
    <Animated.View
      style={[
        {
          width: 46,
          height: 28,
          borderRadius: 14,
          alignItems: 'center',
          justifyContent: 'center',
          transform: [{ scale: scaleAnim }],
        },
        focused && { backgroundColor: activePillColor },
      ]}
    >
      <Ionicons name={name} size={21} color={color} />
    </Animated.View>
  );
}

export default function TabsLayout() {
  const colors = useThemeColors();
  const { t } = useI18n();
  const insets = useSafeAreaInsets();

  const islandBottom =
    Platform.OS === 'ios'
      ? Math.max(insets.bottom - 6, 12)
      : Platform.OS === 'android'
        ? Math.max(insets.bottom + 8, 12)
        : 12;
  const islandHeight = 64;
  const activePillColor = colors.isDark
    ? 'rgba(200, 255, 61, 0.14)'
    : 'rgba(21, 128, 61, 0.10)';

  return (
    <View style={{ flex: 1, position: 'relative', backgroundColor: colors.background }}>
      <Tabs
        safeAreaInsets={{ bottom: 0 }}
        screenListeners={{
          tabPress: () => {
            hapticLight();
          },
        }}
        screenOptions={{
          headerShown: false,
          freezeOnBlur: true,
          tabBarActiveTintColor: colors.isDark ? colors.primary : colors.primaryText,
          tabBarInactiveTintColor: colors.muted,
          tabBarStyle: {
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: islandBottom,
            height: islandHeight,
            borderRadius: 32,
            backgroundColor: colors.isDark ? '#161A21' : '#FFFFFF',
            borderTopWidth: 1,
            borderWidth: 1,
            borderColor: colors.isDark
              ? 'rgba(255, 255, 255, 0.10)'
              : 'rgba(15, 23, 42, 0.09)',
            borderTopColor: colors.isDark
              ? 'rgba(255, 255, 255, 0.10)'
              : 'rgba(15, 23, 42, 0.09)',
            paddingTop: 6,
            paddingBottom: 7,
            paddingHorizontal: 8,
            shadowColor: '#000000',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: colors.isDark ? 0.48 : 0.12,
            shadowRadius: 20,
            elevation: 14,
          },
          tabBarItemStyle: {
            paddingVertical: 0,
            justifyContent: 'center',
            alignItems: 'center',
          },
          tabBarIconStyle: {
            width: 48,
            height: 28,
          },
          tabBarLabelStyle: {
            fontFamily: fonts.semiBold,
            fontSize: 10.5,
            lineHeight: 13,
            marginTop: 2,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: t('tabHome'),
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon
                name={focused ? 'flash' : 'flash-outline'}
                size={size}
                color={color as string}
                focused={focused}
                activePillColor={activePillColor}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="program"
          options={{
            title: t('tabProgram'),
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon
                name={focused ? 'calendar' : 'calendar-outline'}
                size={size}
                color={color as string}
                focused={focused}
                activePillColor={activePillColor}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="progress"
          listeners={{
            tabPress: (e) => {
              e.preventDefault();
              router.navigate({ pathname: '/(tabs)/progress', params: { view: 'analytics' } });
            },
          }}
          options={{
            title: t('tabAnalytics'),
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon
                name={focused ? 'stats-chart' : 'stats-chart-outline'}
                size={size}
                color={color as string}
                focused={focused}
                activePillColor={activePillColor}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: t('tabProfile'),
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon
                name={focused ? 'person' : 'person-outline'}
                size={size}
                color={color as string}
                focused={focused}
                activePillColor={activePillColor}
              />
            ),
          }}
        />
      </Tabs>

      {/* Global Floating Workout Mini-Player & Live Rest Timer above Floating Island */}
      <View
        pointerEvents="box-none"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: islandBottom + islandHeight + 6,
          zIndex: 60,
        }}
      >
        <FloatingWorkoutBar />
      </View>
    </View>
  );
}
