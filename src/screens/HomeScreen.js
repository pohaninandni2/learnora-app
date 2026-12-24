import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import CategoryPill from '../components/CategoryPill';
import CourseCard from '../components/CourseCard';
import InternshipCard from '../components/InternshipCard';
import SectionHeader from '../components/SectionHeader';
import EmptyState from '../components/EmptyState';
import { CATEGORIES, COURSES, INTERNSHIPS } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { getInitials } from '../utils/validation';
import { COLORS, GRADIENTS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

// Screen 3: Home Screen
const HomeScreen = ({ navigation }) => {
  const {
    user,
    isInternshipSaved,
    isInternshipApplied,
    toggleSaveInternship,
    isCourseEnrolled,
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const firstName = user.name.split(' ')[0] || 'Student';

  const matchesCategory = (item) =>
    selectedCategory === 'All' || item.category === selectedCategory;

  const matchesSearch = (text) =>
    !searchQuery.trim() ||
    text.toLowerCase().includes(searchQuery.trim().toLowerCase());

  const featuredCourses = useMemo(
    () =>
      COURSES.filter(
        (c) =>
          c.featured &&
          matchesCategory(c) &&
          (matchesSearch(c.title) || matchesSearch(c.category))
      ),
    [selectedCategory, searchQuery]
  );

  const recommendedCourses = useMemo(
    () =>
      COURSES.filter(
        (c) =>
          c.recommended &&
          matchesCategory(c) &&
          (matchesSearch(c.title) || matchesSearch(c.instructor))
      ),
    [selectedCategory, searchQuery]
  );

  const latestInternships = useMemo(
    () =>
      INTERNSHIPS.filter(
        (i) =>
          matchesCategory(i) &&
          (matchesSearch(i.title) ||
            matchesSearch(i.company) ||
            matchesSearch(i.location))
      ),
    [selectedCategory, searchQuery]
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Top Welcome Header */}
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.userName}>{firstName} 👋</Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Profile')}
            style={[styles.avatar, SHADOWS.sm]}
          >
            <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={[styles.searchBar, SHADOWS.sm]}>
          <Ionicons name="search-outline" size={19} color={COLORS.textLight} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search courses or internships..."
            placeholderTextColor={COLORS.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textLight} />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {CATEGORIES.map((cat) => (
            <CategoryPill
              key={cat.id}
              label={cat.name}
              icon={cat.icon}
              active={selectedCategory === cat.name}
              onPress={() => setSelectedCategory(cat.name)}
            />
          ))}
        </ScrollView>

        {/* Quick Stats Banner */}
        <LinearGradient
          colors={GRADIENTS.heroBanner}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.statsBanner, SHADOWS.md]}
        >
          <View style={styles.bannerOrb} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{user.enrolledCourseIds.length}</Text>
            <Text style={styles.statLabel}>Enrolled</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {user.appliedInternshipIds.length}
            </Text>
            <Text style={styles.statLabel}>Applied</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {user.savedInternshipIds.length}
            </Text>
            <Text style={styles.statLabel}>Saved</Text>
          </View>
        </LinearGradient>

        {/* Featured Courses */}
        <SectionHeader
          title="Featured Courses"
          actionLabel="See All"
          onAction={() => navigation.navigate('Courses')}
        />
        {featuredCourses.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                horizontal
                enrolled={isCourseEnrolled(course.id)}
                onPress={() =>
                  navigation.navigate('CourseDetails', { course })
                }
              />
            ))}
          </ScrollView>
        ) : (
          <EmptyState
            icon="book-outline"
            title="No featured courses found"
            subtitle="Try another category or clear your search."
          />
        )}

        {/* Latest Internships */}
        <SectionHeader
          title="Latest Internships"
          actionLabel="View All"
          onAction={() => navigation.navigate('Internships')}
        />
        {latestInternships.length > 0 ? (
          latestInternships.slice(0, 3).map((internship) => (
            <InternshipCard
              key={internship.id}
              internship={internship}
              saved={isInternshipSaved(internship.id)}
              applied={isInternshipApplied(internship.id)}
              onToggleSave={() => toggleSaveInternship(internship.id)}
              onPress={() =>
                navigation.navigate('InternshipDetails', { internship })
              }
            />
          ))
        ) : (
          <EmptyState
            icon="briefcase-outline"
            title="No internships match"
            subtitle="Try switching categories or search terms."
          />
        )}

        {/* Recommended Courses */}
        <SectionHeader
          title="Recommended for You"
          actionLabel="Explore"
          onAction={() => navigation.navigate('Courses')}
        />
        {recommendedCourses.length > 0 ? (
          recommendedCourses.slice(0, 3).map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              enrolled={isCourseEnrolled(course.id)}
              onPress={() => navigation.navigate('CourseDetails', { course })}
            />
          ))
        ) : (
          <EmptyState
            icon="sparkles-outline"
            title="No recommendations found"
            subtitle="Try another category or clear your search."
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  greeting: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.4,
    marginTop: 2,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  avatarText: {
    color: COLORS.surface,
    fontSize: 15,
    fontWeight: '800',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    height: 50,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SPACING.lg,
  },
  searchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: 14,
    color: COLORS.text,
  },
  categoriesScroll: {
    paddingBottom: SPACING.lg,
  },
  statsBanner: {
    flexDirection: 'row',
    borderRadius: RADIUS.xl,
    paddingVertical: SPACING.xl,
    marginBottom: SPACING.xl,
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  bannerOrb: {
    position: 'absolute',
    right: -30,
    top: -30,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.surface,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  horizontalList: {
    paddingBottom: SPACING.lg,
    paddingRight: SPACING.sm,
  },
});

export default HomeScreen;
