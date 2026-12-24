import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, GRADIENTS, SHADOWS } from '../constants/theme';

// Reusable Learnora brand mark
const LearnoraLogo = ({ size = 72, variant = 'dark' }) => {
  const iconSize = Math.round(size * 0.46);
  const isLight = variant === 'light';
  const radius = Math.round(size * 0.28);

  return (
    <LinearGradient
      colors={isLight ? [COLORS.surface, '#ECFDF5'] : GRADIENTS.primaryBright}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: radius,
        },
        SHADOWS.lg,
      ]}
    >
      <Ionicons
        name="school"
        size={iconSize}
        color={isLight ? COLORS.primary : COLORS.surface}
      />
      <View
        style={[
          styles.dot,
          {
            width: Math.round(size * 0.16),
            height: Math.round(size * 0.16),
            borderRadius: 999,
            backgroundColor: COLORS.secondary,
            borderColor: isLight ? COLORS.surface : COLORS.primary,
          },
        ]}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  dot: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    borderWidth: 2,
  },
});

export default LearnoraLogo;
