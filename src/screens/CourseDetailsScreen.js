import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton';
import { useApp } from '../context/AppContext';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

const CourseDetailsScreen = ({ route, navigation }) => {
  const { course } = route.params;
  const insets = useSafeAreaInsets();
  const { isCourseEnrolled, enrollCourse } = useApp();
  const enrolled = isCourseEnrolled(course.id);

  const handleEnroll = () => {
    enrollCourse(course.id);
    Alert.alert(
      'Enrolled Successfully!',
      `You are now enrolled in "${course.title}". Start learning anytime from your profile.`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageWrapper}>
          <Image source={{ uri: course.image }} style={styles.image} />
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={[styles.backBtn, { top: Math.max(insets.top + 8, 20) }, SHADOWS.md]}
          >
            <Ionicons name="arrow-back" size={20} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.badgeRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{course.category}</Text>
            </View>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color={COLORS.warning} />
              <Text style={styles.ratingText}>
                {course.rating} ({course.students} students)
              </Text>
            </View>
          </View>

          <Text style={styles.title}>{course.title}</Text>
          <Text style={styles.instructor}>Instructor: {course.instructor}</Text>

          <View style={[styles.metaCard, SHADOWS.sm]}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={18} color={COLORS.primary} />
              <Text style={styles.metaValue}>{course.duration}</Text>
              <Text style={styles.metaLabel}>Duration</Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Ionicons name="bar-chart-outline" size={18} color={COLORS.primary} />
              <Text style={styles.metaValue}>{course.difficulty}</Text>
              <Text style={styles.metaLabel}>Level</Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Ionicons name="play-circle-outline" size={18} color={COLORS.primary} />
              <Text style={styles.metaValue}>{course.lessons}</Text>
              <Text style={styles.metaLabel}>Lessons</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>About This Course</Text>
          <Text style={styles.description}>{course.description}</Text>

          <Text style={styles.sectionTitle}>Course Curriculum</Text>
          <View style={[styles.modulesCard, SHADOWS.sm]}>
            {course.modules.map((mod, idx) => (
              <View
                key={idx}
                style={[
                  styles.moduleRow,
                  idx === course.modules.length - 1 && { borderBottomWidth: 0 },
                ]}
              >
                <View style={styles.moduleIndex}>
                  <Text style={styles.moduleIndexText}>{idx + 1}</Text>
                </View>
                <Text style={styles.moduleTitle}>{mod}</Text>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={18}
                  color={enrolled ? COLORS.primary : COLORS.border}
                />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, SHADOWS.md]}>
        <CustomButton
          title={enrolled ? 'Enrolled ✓' : 'Enroll Now — Free'}
          icon={enrolled ? 'checkmark-circle' : 'school-outline'}
          variant={enrolled ? 'secondary' : 'primary'}
          disabled={enrolled}
          onPress={handleEnroll}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  imageWrapper: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 240,
    backgroundColor: COLORS.surfaceMuted,
  },
  backBtn: {
    position: 'absolute',
    left: SPACING.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: SPACING.xl,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  categoryBadge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  title: {
    fontSize: 23,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.3,
    marginBottom: 4,
  },
  instructor: {
    fontSize: 14,
    color: COLORS.textMuted,
    fontWeight: '500',
    marginBottom: SPACING.lg,
  },
  metaCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.lg,
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  metaItem: {
    flex: 1,
    alignItems: 'center',
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 4,
  },
  metaLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 1,
  },
  metaDivider: {
    width: 1,
    backgroundColor: COLORS.border,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  description: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: SPACING.xl,
  },
  modulesCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SPACING.lg,
  },
  moduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  moduleIndex: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  moduleIndexText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.secondary,
  },
  moduleTitle: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  bottomBar: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
});

export default CourseDetailsScreen;
