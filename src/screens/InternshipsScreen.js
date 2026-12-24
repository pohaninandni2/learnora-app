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
import InternshipCard from '../components/InternshipCard';
import EmptyState from '../components/EmptyState';
import { INTERNSHIPS } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

const FILTERS = ['All', 'Remote', 'Hybrid', 'On-site', 'Saved'];

const InternshipsScreen = ({ navigation }) => {
  const { isInternshipSaved, isInternshipApplied, toggleSaveInternship } =
    useApp();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return INTERNSHIPS.filter((item) => {
      const filterMatch =
        filter === 'All'
          ? true
          : filter === 'Saved'
          ? isInternshipSaved(item.id)
          : item.location === filter;

      const queryMatch =
        !search.trim() ||
        item.title.toLowerCase().includes(search.trim().toLowerCase()) ||
        item.company.toLowerCase().includes(search.trim().toLowerCase()) ||
        item.skills.some((s) =>
          s.toLowerCase().includes(search.trim().toLowerCase())
        );

      return filterMatch && queryMatch;
    });
  }, [filter, search, isInternshipSaved]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Internships</Text>
        <Text style={styles.subtitle}>
          Discover real-world opportunities for students
        </Text>
      </View>

      <View style={[styles.searchBar, SHADOWS.sm]}>
        <Ionicons name="search-outline" size={19} color={COLORS.textLight} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search role, company, or skill..."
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

      <View style={styles.filtersWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersScroll}
        >
          {FILTERS.map((f) => (
            <CategoryPill
              key={f}
              label={f}
              icon={f === 'Saved' ? 'bookmark-outline' : undefined}
              active={filter === f}
              onPress={() => setFilter(f)}
            />
          ))}
        </ScrollView>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      >
        {filtered.length > 0 ? (
          filtered.map((internship) => (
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
            icon={filter === 'Saved' ? 'bookmark-outline' : 'briefcase-outline'}
            title={
              filter === 'Saved'
                ? 'No saved internships yet'
                : 'No internships found'
            }
            subtitle={
              filter === 'Saved'
                ? 'Tap the bookmark icon on any internship to save it here.'
                : 'Try changing the filter or search query.'
            }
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
  filtersWrap: {
    marginBottom: SPACING.md,
  },
  filtersScroll: {
    paddingHorizontal: SPACING.xl,
  },
  listContent: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxl,
  },
});

export default InternshipsScreen;
