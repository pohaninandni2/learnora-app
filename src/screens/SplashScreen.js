import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import LearnoraLogo from '../components/LearnoraLogo';
import { COLORS, GRADIENTS, SPACING } from '../constants/theme';

// Screen 1: Animated Splash Screen that auto-navigates to Auth
const SplashScreen = ({ navigation }) => {
  const scaleAnim = useRef(new Animated.Value(0.6)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(18)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
          tension: 70,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 1400,
        useNativeDriver: false,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Auth');
    }, 2400);

    return () => clearTimeout(timer);
  }, [navigation, scaleAnim, fadeAnim, slideAnim, progressAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['10%', '100%'],
  });

  return (
    <LinearGradient
      colors={GRADIENTS.splash}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#0B1120" />

      {/* Decorative ambient glow orbs */}
      <View style={styles.glowOrbTop} />
      <View style={styles.glowOrbBottom} />

      <Animated.View
        style={[
          styles.brandBlock,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <LearnoraLogo size={96} variant="dark" />
        <Text style={styles.appName}>Learnora</Text>
      </Animated.View>

      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
          alignItems: 'center',
        }}
      >
        <Text style={styles.tagline}>Learn Today, Lead Tomorrow.</Text>
        <Text style={styles.subText}>Student Learning & Internship Platform</Text>
      </Animated.View>

      <View style={styles.footer}>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
        </View>
        <Text style={styles.programText}>NextGen Learners • Winter 2027</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxl,
    overflow: 'hidden',
  },
  glowOrbTop: {
    position: 'absolute',
    top: -80,
    right: -60,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(16, 185, 129, 0.16)',
  },
  glowOrbBottom: {
    position: 'absolute',
    bottom: -90,
    left: -70,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(20, 184, 166, 0.12)',
  },
  brandBlock: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  appName: {
    fontSize: 38,
    fontWeight: '800',
    color: COLORS.surface,
    letterSpacing: -0.8,
    marginTop: SPACING.lg,
  },
  tagline: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.primary,
    letterSpacing: 0.2,
    marginBottom: 6,
  },
  subText: {
    fontSize: 13,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 52,
    width: '100%',
    alignItems: 'center',
  },
  progressTrack: {
    width: 140,
    height: 4,
    borderRadius: 999,
    backgroundColor: COLORS.secondaryLight,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 999,
  },
  programText: {
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: '500',
    letterSpacing: 0.4,
  },
});

export default SplashScreen;
