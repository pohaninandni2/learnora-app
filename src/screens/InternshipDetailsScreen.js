import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton';
import { useApp } from '../context/AppContext';
import { COLORS, GRADIENTS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

// Screen 4: Internship Details Screen
const InternshipDetailsScreen = ({ route, navigation }) => {
  const { internship } = route.params;
  const {
    isInternshipSaved,
    isInternshipApplied,
    toggleSaveInternship,
    applyInternship,
  } = useApp();

  const [confirmVisible, setConfirmVisible] = useState(false);

  const saved = isInternshipSaved(internship.id);
  const applied = isInternshipApplied(internship.id);

  const handleApply = () => {
    applyInternship(internship.id);
    setConfirmVisible(true);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Custom Top Header */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.iconBtn, SHADOWS.sm]}
        >
          <Ionicons name="arrow-back" size={20} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Internship Details</Text>
        <TouchableOpacity
          onPress={() => toggleSaveInternship(internship.id)}
          style={[styles.iconBtn, SHADOWS.sm]}
        >
          <Ionicons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color={saved ? COLORS.primary : COLORS.text}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Company Hero Card */}
        <LinearGradient
          colors={GRADIENTS.cardGlow}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[styles.heroCard, SHADOWS.sm]}
        >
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
          <Text style={styles.title}>{internship.title}</Text>
          <Text style={styles.company}>{internship.company}</Text>

          <View style={styles.metaGrid}>
            <View style={styles.metaChip}>
              <Ionicons name="location-outline" size={14} color={COLORS.primary} />
              <Text style={styles.metaChipText}>{internship.location}</Text>
            </View>
            <View style={styles.metaChip}>
              <Ionicons name="time-outline" size={14} color={COLORS.primary} />
              <Text style={styles.metaChipText}>{internship.duration}</Text>
            </View>
            <View style={styles.metaChip}>
              <Ionicons name="cash-outline" size={14} color={COLORS.primary} />
              <Text style={styles.metaChipText}>{internship.stipend}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Required Skills */}
        <Text style={styles.sectionTitle}>Required Skills</Text>
        <View style={styles.skillsWrap}>
          {internship.skills.map((skill) => (
            <View key={skill} style={styles.skillChip}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>

        {/* Description */}
        <Text style={styles.sectionTitle}>About the Internship</Text>
        <Text style={styles.bodyText}>{internship.description}</Text>

        {/* Responsibilities */}
        <Text style={styles.sectionTitle}>Responsibilities</Text>
        <View style={[styles.listCard, SHADOWS.sm]}>
          {internship.responsibilities.map((item, idx) => (
            <View key={idx} style={styles.bulletRow}>
              <Ionicons
                name="checkmark-circle"
                size={17}
                color={COLORS.primary}
                style={styles.bulletIcon}
              />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Requirements */}
        <Text style={styles.sectionTitle}>Requirements</Text>
        <View style={[styles.listCard, SHADOWS.sm]}>
          {internship.requirements.map((item, idx) => (
            <View key={idx} style={styles.bulletRow}>
              <View style={styles.bulletDot} />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={[styles.bottomBar, SHADOWS.md]}>
        <TouchableOpacity
          onPress={() => toggleSaveInternship(internship.id)}
          style={[styles.saveBtn, saved && styles.saveBtnActive]}
        >
          <Ionicons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={22}
            color={saved ? COLORS.primary : COLORS.textSecondary}
          />
        </TouchableOpacity>
        <CustomButton
          title={applied ? 'Application Submitted' : 'Apply Now'}
          icon={applied ? 'checkmark-circle' : 'paper-plane-outline'}
          variant={applied ? 'secondary' : 'primary'}
          disabled={applied}
          onPress={handleApply}
          style={{ flex: 1, marginLeft: SPACING.md }}
        />
      </View>

      {/* Application Confirmation Modal */}
      <Modal
        visible={confirmVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, SHADOWS.lg]}>
            <LinearGradient
              colors={GRADIENTS.primaryBright}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.successCircle}
            >
              <Ionicons name="checkmark" size={32} color={COLORS.surface} />
            </LinearGradient>
            <Text style={styles.modalTitle}>Application Sent!</Text>
            <Text style={styles.modalDesc}>
              You have successfully applied for {internship.title} at{' '}
              {internship.company}. Track your applications in your Profile.
            </Text>
            <CustomButton
              title="Done"
              onPress={() => setConfirmVisible(false)}
              style={{ width: '100%' }}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  topBarTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  content: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxl,
  },
  heroCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  companyLogo: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  companyInitials: {
    color: COLORS.surface,
    fontSize: 22,
    fontWeight: '800',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  company: {
    fontSize: 14,
    color: COLORS.textMuted,
    fontWeight: '600',
    marginBottom: SPACING.lg,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    marginHorizontal: 4,
    marginBottom: 6,
  },
  metaChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primaryDark,
    marginLeft: 5,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.xl,
  },
  skillChip: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
    marginRight: 8,
    marginBottom: 8,
  },
  skillText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  bodyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: SPACING.xl,
  },
  listCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm + 2,
  },
  bulletIcon: {
    marginRight: SPACING.sm,
    marginTop: 2,
  },
  bulletDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.secondary,
    marginRight: SPACING.md,
    marginTop: 7,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 21,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  saveBtn: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  saveBtnActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  modalCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.xxl,
    alignItems: 'center',
  },
  successCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  modalTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  modalDesc: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: SPACING.xl,
  },
});

export default InternshipDetailsScreen;
