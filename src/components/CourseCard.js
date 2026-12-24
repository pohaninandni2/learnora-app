import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

const CourseCard = ({ course, onPress, horizontal = false, enrolled = false }) => {
  const difficultyColor =
    course.difficulty === 'Beginner'
      ? { bg: COLORS.successBg, text: COLORS.primaryDark }
      : course.difficulty === 'Intermediate'
      ? { bg: COLORS.infoBg, text: COLORS.info }
      : { bg: COLORS.warningBg, text: '#B45309' };

  if (horizontal) {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        style={[styles.hCard, SHADOWS.sm]}
      >
        <Image source={{ uri: course.image }} style={styles.hImage} />
        <View style={styles.hBody}>
          <View style={styles.metaRow}>
            <View
              style={[
                styles.badge,
                { backgroundColor: difficultyColor.bg },
              ]}
            >
              <Text style={[styles.badgeText, { color: difficultyColor.text }]}>
                {course.difficulty}
              </Text>
            </View>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={13} color={COLORS.warning} />
              <Text style={styles.ratingText}>{course.rating}</Text>
            </View>
          </View>
          <Text style={styles.hTitle} numberOfLines={2}>
            {course.title}
          </Text>
          <Text style={styles.instructor} numberOfLines={1}>
            {course.instructor}
          </Text>
          <View style={styles.footerRow}>
            <View style={styles.durationRow}>
              <Ionicons name="time-outline" size={13} color={COLORS.textMuted} />
              <Text style={styles.durationText}>{course.duration}</Text>
            </View>
            {enrolled ? (
              <Text style={styles.enrolledTag}>Enrolled</Text>
            ) : (
              <Text style={styles.categoryTag}>{course.category.split(' ')[0]}</Text>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.vCard, SHADOWS.sm]}
    >
      <Image source={{ uri: course.image }} style={styles.vImage} />
      <View style={styles.vBody}>
        <View style={styles.metaRow}>
          <View style={[styles.badge, { backgroundColor: difficultyColor.bg }]}>
            <Text style={[styles.badgeText, { color: difficultyColor.text }]}>
              {course.difficulty}
            </Text>
          </View>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={12} color={COLORS.warning} />
            <Text style={styles.ratingText}>{course.rating}</Text>
          </View>
        </View>
        <Text style={styles.vTitle} numberOfLines={2}>
          {course.title}
        </Text>
        <Text style={styles.instructor} numberOfLines={1}>
          {course.instructor} • {course.lessons} lessons
        </Text>
        <View style={styles.footerRow}>
          <View style={styles.durationRow}>
            <Ionicons name="time-outline" size={13} color={COLORS.textMuted} />
            <Text style={styles.durationText}>{course.duration}</Text>
          </View>
          {enrolled ? (
            <Text style={styles.enrolledTag}>Enrolled</Text>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  hCard: {
    width: 248,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    marginRight: SPACING.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  hImage: {
    width: '100%',
    height: 126,
    backgroundColor: COLORS.surfaceMuted,
  },
  hBody: {
    padding: SPACING.md,
  },
  vCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    padding: SPACING.sm + 2,
  },
  vImage: {
    width: 96,
    height: 96,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceMuted,
  },
  vBody: {
    flex: 1,
    marginLeft: SPACING.md,
    justifyContent: 'space-between',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
    marginLeft: 3,
  },
  hTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 3,
    lineHeight: 20,
  },
  vTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 19,
  },
  instructor: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginBottom: 6,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  durationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  durationText: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginLeft: 4,
    fontWeight: '500',
  },
  categoryTag: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primary,
  },
  enrolledTag: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primaryDark,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
});

export default CourseCard;
