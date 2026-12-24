import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import { useApp } from '../context/AppContext';
import { COURSES, INTERNSHIPS } from '../data/mockData';
import { getInitials, validateName } from '../utils/validation';
import { COLORS, GRADIENTS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

// Screen 5: User Profile Screen
const ProfileScreen = ({ navigation }) => {
  const { user, updateProfile, logout } = useApp();

  const [editVisible, setEditVisible] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editEducation, setEditEducation] = useState(user.education);
  const [editUniversity, setEditUniversity] = useState(user.university);
  const [editSkills, setEditSkills] = useState(user.skills.join(', '));

  const enrolledCourses = COURSES.filter((c) =>
    user.enrolledCourseIds.includes(c.id)
  );
  const appliedInternships = INTERNSHIPS.filter((i) =>
    user.appliedInternshipIds.includes(i.id)
  );

  const openEditModal = () => {
    setEditName(user.name);
    setEditEducation(user.education);
    setEditUniversity(user.university);
    setEditSkills(user.skills.join(', '));
    setEditVisible(true);
  };

  const handleSaveProfile = () => {
    const nameErr = validateName(editName);
    if (nameErr) {
      Alert.alert('Validation Error', nameErr);
      return;
    }
    const parsedSkills = editSkills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    updateProfile({
      name: editName.trim(),
      education: editEducation.trim(),
      university: editUniversity.trim(),
      skills: parsedSkills.length > 0 ? parsedSkills : user.skills,
    });
    setEditVisible(false);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to log out of Learnora?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          logout();
          navigation.reset({ index: 0, routes: [{ name: 'Auth' }] });
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.topRow}>
          <Text style={styles.screenTitle}>My Profile</Text>
          <TouchableOpacity
            onPress={openEditModal}
            style={[styles.editIconBtn, SHADOWS.sm]}
          >
            <Ionicons name="create-outline" size={18} color={COLORS.primary} />
            <Text style={styles.editIconText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Identity Card */}
        <LinearGradient
          colors={GRADIENTS.heroBanner}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.profileCard, SHADOWS.md]}
        >
          <View style={styles.profileOrb} />
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
          </View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{enrolledCourses.length}</Text>
              <Text style={styles.statLabel}>Courses</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{appliedInternships.length}</Text>
              <Text style={styles.statLabel}>Applied</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statValue}>
                {user.savedInternshipIds.length}
              </Text>
              <Text style={styles.statLabel}>Saved</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Education */}
        <Text style={styles.sectionTitle}>Education</Text>
        <View style={[styles.infoCard, SHADOWS.sm]}>
          <View style={styles.eduIcon}>
            <Ionicons name="school-outline" size={22} color={COLORS.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.eduTitle}>{user.education}</Text>
            <Text style={styles.eduSubtitle}>{user.university}</Text>
          </View>
        </View>

        {/* Skills */}
        <Text style={styles.sectionTitle}>Skills</Text>
        <View style={styles.skillsWrap}>
          {user.skills.map((skill) => (
            <View key={skill} style={styles.skillChip}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>

        {/* Enrolled Courses */}
        <Text style={styles.sectionTitle}>Enrolled Courses</Text>
        {enrolledCourses.length > 0 ? (
          enrolledCourses.map((course) => (
            <TouchableOpacity
              key={course.id}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('CourseDetails', { course })}
              style={[styles.itemCard, SHADOWS.sm]}
            >
              <View style={styles.itemIcon}>
                <Ionicons name="book-outline" size={18} color={COLORS.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle} numberOfLines={1}>
                  {course.title}
                </Text>
                <Text style={styles.itemSub}>
                  {course.duration} • {course.difficulty}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={COLORS.textLight}
              />
            </TouchableOpacity>
          ))
        ) : (
          <Text style={styles.emptyText}>No enrolled courses yet.</Text>
        )}

        {/* Applied Internships */}
        <Text style={styles.sectionTitle}>Applied Internships</Text>
        {appliedInternships.length > 0 ? (
          appliedInternships.map((intern) => (
            <TouchableOpacity
              key={intern.id}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('InternshipDetails', { internship: intern })
              }
              style={[styles.itemCard, SHADOWS.sm]}
            >
              <View
                style={[
                  styles.companyMini,
                  { backgroundColor: intern.companyColor || COLORS.secondary },
                ]}
              >
                <Text style={styles.companyMiniText}>
                  {intern.companyInitials}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle} numberOfLines={1}>
                  {intern.title}
                </Text>
                <Text style={styles.itemSub}>
                  {intern.company} • {intern.location}
                </Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>Applied</Text>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={styles.emptyText}>No internship applications yet.</Text>
        )}

        {/* Logout */}
        <CustomButton
          title="Logout"
          variant="danger"
          icon="log-out-outline"
          onPress={handleLogout}
          style={styles.logoutBtn}
        />
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={editVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setEditVisible(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalBackdrop}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={[styles.modalCard, SHADOWS.lg]}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Edit Profile</Text>
                <TouchableOpacity onPress={() => setEditVisible(false)}>
                  <Ionicons name="close" size={22} color={COLORS.textMuted} />
                </TouchableOpacity>
              </View>
              <CustomInput
                label="Full Name"
                value={editName}
                onChangeText={setEditName}
                icon="person-outline"
                autoCapitalize="words"
              />
              <CustomInput
                label="Education"
                value={editEducation}
                onChangeText={setEditEducation}
                icon="school-outline"
                autoCapitalize="words"
              />
              <CustomInput
                label="University"
                value={editUniversity}
                onChangeText={setEditUniversity}
                icon="business-outline"
                autoCapitalize="words"
              />
              <CustomInput
                label="Skills (comma separated)"
                value={editSkills}
                onChangeText={setEditSkills}
                icon="code-slash-outline"
              />
              <CustomButton title="Save Changes" onPress={handleSaveProfile} />
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
    paddingBottom: SPACING.xxxl,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.4,
  },
  editIconBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  editIconText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: 4,
  },
  profileCard: {
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    overflow: 'hidden',
    position: 'relative',
  },
  profileOrb: {
    position: 'absolute',
    top: -40,
    left: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#34D399',
    marginBottom: SPACING.md,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.surface,
  },
  name: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.surface,
    marginBottom: 2,
  },
  email: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: SPACING.lg,
  },
  statsRow: {
    flexDirection: 'row',
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
    paddingTop: SPACING.md,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#A7F3D0',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
    fontWeight: '600',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
    marginTop: SPACING.xs,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  eduIcon: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  eduTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  eduSubtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.lg,
  },
  skillChip: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    marginRight: 8,
    marginBottom: 8,
  },
  skillText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm + 2,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  companyMini: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  companyMiniText: {
    color: COLORS.surface,
    fontSize: 13,
    fontWeight: '800',
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  itemSub: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  emptyText: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: SPACING.lg,
  },
  logoutBtn: {
    marginTop: SPACING.lg,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    padding: SPACING.xl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
  },
});

export default ProfileScreen;
