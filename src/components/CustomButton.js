import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, GRADIENTS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

const CustomButton = ({
  title,
  onPress,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'danger'
  icon,
  loading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  const isOutline = variant === 'outline';
  const isSecondary = variant === 'secondary';
  const isDanger = variant === 'danger';
  const useGradient = !disabled && !isOutline && !isDanger;

  const bgColor = disabled
    ? COLORS.border
    : isOutline
    ? 'transparent'
    : isDanger
    ? COLORS.errorBg
    : COLORS.primary;

  const txtColor = disabled
    ? COLORS.textMuted
    : isOutline
    ? COLORS.primary
    : isDanger
    ? COLORS.error
    : COLORS.textInverse;

  const innerContent = loading ? (
    <ActivityIndicator color={txtColor} />
  ) : (
    <View style={styles.content}>
      {icon ? (
        <Ionicons
          name={icon}
          size={18}
          color={txtColor}
          style={styles.icon}
        />
      ) : null}
      <Text style={[styles.text, { color: txtColor }, textStyle]}>
        {title}
      </Text>
    </View>
  );

  if (useGradient) {
    return (
      <TouchableOpacity
        activeOpacity={0.88}
        onPress={onPress}
        disabled={disabled || loading}
        style={[styles.touchableWrap, SHADOWS.sm, style]}
      >
        <LinearGradient
          colors={isSecondary ? GRADIENTS.dark : GRADIENTS.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.button}
        >
          {innerContent}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        {
          backgroundColor: bgColor,
          borderColor: isOutline
            ? COLORS.primary
            : isDanger
            ? '#FECACA'
            : 'transparent',
          borderWidth: isOutline || isDanger ? 1.5 : 0,
        },
        style,
      ]}
    >
      {innerContent}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchableWrap: {
    borderRadius: RADIUS.md,
    overflow: 'hidden',
  },
  button: {
    height: 52,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: SPACING.sm,
  },
  text: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});

export default CustomButton;
