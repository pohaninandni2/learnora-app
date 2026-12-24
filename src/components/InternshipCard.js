import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

const InternshipCard = ({
  internship,
  onPress,
  saved = false,
  applied = false,
  onToggleSave,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.card, SHADOWS.sm]}
    >
      <View style={styles.topRow}>
        <View
          style={[
            styles.companyLogo,
            { backgroundColor: internship.companyColor || COLORS.secondary },
          ]}
        >
          <Text style={styles.companyInitials}>
            {internship.companyInitials}
          </Text>
        </View>
        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {internship.title}
          </Text>
          <Text style={styles.company}>{internship.company}</Text>
        </View>
        <TouchableOpacity
          onPress={onToggleSave}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={styles.bookmarkBtn}
        >
          <Ionicons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color={saved ? COLORS.primary : COLORS.textLight}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.tagsRow}>
        <View style={styles.tag}>
          <Ionicons name="location-outline" size={12} color={COLORS.primary} />
          <Text style={styles.tagText}>{internship.location}</Text>
        </View>
        <View style={styles.tag}>
          <Ionicons name="time-outline" size={12} color={COLORS.textMuted} />
          <Text style={styles.tagText}>{internship.duration}</Text>
        </View>
        <View style={styles.tag}>
          <Ionicons name="cash-outline" size={12} color={COLORS.textMuted} />
          <Text style={styles.tagText}>{internship.stipend}</Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <Text style={styles.posted}>{internship.posted}</Text>
        {applied ? (
          <View style={styles.appliedBadge}>
            <Ionicons name="checkmark-circle" size={13} color={COLORS.primaryDark} />
            <Text style={styles.appliedText}>Applied</Text>
          </View>
        ) : (
          <View style={styles.applyLink}>
            <Text style={styles.applyLinkText}>View Details</Text>
            <Ionicons name="arrow-forward" size={13} color={COLORS.primary} />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  companyLogo: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyInitials: {
    color: COLORS.surface,
    fontSize: 16,
    fontWeight: '800',
  },
  titleBlock: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  company: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  bookmarkBtn: {
    padding: 4,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.md,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceMuted,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
    marginRight: 8,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginLeft: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: SPACING.sm + 2,
  },
  posted: {
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  appliedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  appliedText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primaryDark,
    marginLeft: 4,
  },
  applyLink: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  applyLinkText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    marginRight: 4,
  },
});

export default InternshipCard;
