import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import CategoryPill from '../components/CategoryPill';
import CourseCard from '../components/CourseCard';
import EmptyState from '../components/EmptyState';
import { CATEGORIES, COURSES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

const CoursesScreen = ({ navigation }) => {
  const { isCourseEnrolled } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return COURSES.filter((c) => {
      const catMatch =
        selectedCategory === 'All' || c.category === selectedCategory;
      const queryMatch =
        !search.trim() ||
        c.title.toLowerCase().includes(search.trim().toLowerCase()) ||
        c.instructor.toLowerCase().includes(search.trim().toLowerCase()) ||
        c.category.toLowerCase().includes(search.trim().toLowerCase());
      return catMatch && queryMatch;
    });
  }, [selectedCategory, search]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore Courses</Text>
        <Text style={styles.subtitle}>
          Level up your skills with hands-on tracks
        </Text>
      </View>

      <View style={[styles.searchBar, SHADOWS.sm]}>
        <Ionicons name="search-outline" size={19} color={COLORS.textLight} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search courses or instructors..."
          placeholderTextColor={COLORS.textLight}
          value={search}
          onChangeText={setSearch}
        />
        {search ? (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={18} color={COLORS.textLight} />
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.categoriesWrap}>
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
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      >
        {filtered.length > 0 ? (
          filtered.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              enrolled={isCourseEnrolled(course.id)}
              onPress={() => navigation.navigate('CourseDetails', { course })}
            />
          ))
        ) : (
          <EmptyState
            icon="book-outline"
            title="No courses found"
            subtitle="Try adjusting your category filter or search query."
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
  header: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.md,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    marginHorizontal: SPACING.xl,
    paddingHorizontal: SPACING.md,
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SPACING.md,
  },
  searchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: 14,
    color: COLORS.text,
  },
  categoriesWrap: {
    marginBottom: SPACING.md,
  },
  categoriesScroll: {
    paddingHorizontal: SPACING.xl,
  },
  listContent: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxl,
  },
});

export default CoursesScreen;
