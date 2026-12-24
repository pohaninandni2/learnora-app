import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import LearnoraLogo from '../components/LearnoraLogo';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useApp } from '../context/AppContext';
import {
  validateEmail,
  validatePassword,
  validateName,
} from '../utils/validation';
import { COLORS, GRADIENTS, RADIUS, SPACING, SHADOWS } from '../constants/theme';

// Screen 2: Login & Sign-Up Screen
const AuthScreen = ({ navigation }) => {
  const { login } = useApp();
  const [isSignUp, setIsSignUp] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('nandni.lohana@learnora.edu');
  const [password, setPassword] = useState('learnora2027');
  const [errors, setErrors] = useState({});

  // Forgot password modal state
  const [forgotVisible, setForgotVisible] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetError, setResetError] = useState('');

  const handleToggleMode = (signUpMode) => {
    setIsSignUp(signUpMode);
    setErrors({});
  };

  const handleSubmit = () => {
    const newErrors = {};
    if (isSignUp) {
      const nameErr = validateName(fullName);
      if (nameErr) newErrors.fullName = nameErr;
    }
    const emailErr = validateEmail(email);
    if (emailErr) newErrors.email = emailErr;

    const passErr = validatePassword(password);
    if (passErr) newErrors.password = passErr;

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    login({
      name: isSignUp ? fullName : undefined,
      email,
    });
    navigation.replace('MainTabs');
  };

  const handleSendReset = () => {
    const err = validateEmail(resetEmail);
    if (err) {
      setResetError(err);
      return;
    }
    setResetError('');
    setForgotVisible(false);
    setResetEmail('');
    Alert.alert(
      'Reset Link Sent',
      'We have sent password reset instructions to your email address.'
    );
  };

  return (
    <LinearGradient colors={GRADIENTS.softHeader} style={styles.gradientBg}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#ECFDF5" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Brand Header */}
          <View style={styles.header}>
            <LearnoraLogo size={64} variant="dark" />
            <Text style={styles.title}>
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </Text>
            <Text style={styles.subtitle}>
              {isSignUp
                ? 'Start your learning & internship journey with Learnora.'
                : 'Sign in to continue learning and applying for internships.'}
            </Text>
          </View>

          {/* Toggle Tabs */}
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[styles.toggleTab, !isSignUp && styles.activeTab]}
              onPress={() => handleToggleMode(false)}
            >
              <Text
                style={[styles.toggleText, !isSignUp && styles.activeTabText]}
              >
                Login
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleTab, isSignUp && styles.activeTab]}
              onPress={() => handleToggleMode(true)}
            >
              <Text
                style={[styles.toggleText, isSignUp && styles.activeTabText]}
              >
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>

          {/* Form Card */}
          <View style={[styles.card, SHADOWS.sm]}>
            {isSignUp ? (
              <CustomInput
                label="Full Name"
                value={fullName}
                onChangeText={setFullName}
                placeholder="e.g. Nandni Lohana"
                icon="person-outline"
                autoCapitalize="words"
                error={errors.fullName}
              />
            ) : null}

            <CustomInput
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="student@learnora.edu"
              icon="mail-outline"
              keyboardType="email-address"
              error={errors.email}
            />

            <CustomInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              icon="lock-closed-outline"
              secureTextEntry
              error={errors.password}
            />

            {!isSignUp ? (
              <TouchableOpacity
                style={styles.forgotBtn}
                onPress={() => setForgotVisible(true)}
              >
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>
            ) : null}

            <CustomButton
              title={isSignUp ? 'Create Account' : 'Sign In'}
              onPress={handleSubmit}
              icon={isSignUp ? 'person-add-outline' : 'log-in-outline'}
              style={styles.submitBtn}
            />
          </View>

          {/* Bottom Switch */}
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>
              {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
            </Text>
            <TouchableOpacity onPress={() => handleToggleMode(!isSignUp)}>
              <Text style={styles.footerLink}>
                {isSignUp ? 'Login' : 'Sign Up'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Forgot Password Modal */}
      <Modal
        visible={forgotVisible}
        transparent
        animationType="fade"
        onRequestClose={() => {
          setResetError('');
          setForgotVisible(false);
        }}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, SHADOWS.lg]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Reset Password</Text>
              <TouchableOpacity
                onPress={() => {
                  setResetError('');
                  setForgotVisible(false);
                }}
              >
                <Ionicons name="close" size={22} color={COLORS.textMuted} />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalDesc}>
              Enter the email linked to your Learnora account and we will send
              you a reset link.
            </Text>
            <CustomInput
              label="Email Address"
              value={resetEmail}
              onChangeText={setResetEmail}
              placeholder="student@learnora.edu"
              icon="mail-outline"
              keyboardType="email-address"
              error={resetError}
            />
            <CustomButton title="Send Reset Link" onPress={handleSendReset} />
          </View>
        </View>
      </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientBg: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xxl,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: SPACING.lg,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
    paddingHorizontal: SPACING.md,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADIUS.md,
    padding: 4,
    marginBottom: SPACING.lg,
  },
  toggleTab: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: RADIUS.sm + 2,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: COLORS.surface,
    ...SHADOWS.sm,
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  activeTabText: {
    color: COLORS.text,
    fontWeight: '700',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginTop: -SPACING.sm,
    marginBottom: SPACING.lg,
  },
  forgotText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
  submitBtn: {
    marginTop: 4,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.xl,
  },
  footerText: {
    fontSize: 14,
    color: COLORS.textMuted,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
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
    padding: SPACING.xl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
  },
  modalDesc: {
    fontSize: 13,
    color: COLORS.textMuted,
    lineHeight: 19,
    marginBottom: SPACING.lg,
  },
});

export default AuthScreen;
