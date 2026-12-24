import React, { createContext, useContext, useState } from 'react';
import { DEFAULT_USER } from '../data/mockData';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(DEFAULT_USER);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Login or Sign-Up handler
  const login = ({ name, email }) => {
    setUser((prev) => ({
      ...prev,
      name: name?.trim() ? name.trim() : prev.name,
      email: email?.trim() ? email.trim() : prev.email,
    }));
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  // Update editable profile fields
  const updateProfile = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }));
  };

  // Toggle bookmark/save internship
  const toggleSaveInternship = (internshipId) => {
    setUser((prev) => {
      const exists = prev.savedInternshipIds.includes(internshipId);
      const savedInternshipIds = exists
        ? prev.savedInternshipIds.filter((id) => id !== internshipId)
        : [...prev.savedInternshipIds, internshipId];
      return { ...prev, savedInternshipIds };
    });
  };

  // Apply for an internship
  const applyInternship = (internshipId) => {
    setUser((prev) => {
      if (prev.appliedInternshipIds.includes(internshipId)) return prev;
      return {
        ...prev,
        appliedInternshipIds: [...prev.appliedInternshipIds, internshipId],
      };
    });
  };

  // Enroll in a course
  const enrollCourse = (courseId) => {
    setUser((prev) => {
      if (prev.enrolledCourseIds.includes(courseId)) return prev;
      return {
        ...prev,
        enrolledCourseIds: [...prev.enrolledCourseIds, courseId],
      };
    });
  };

  const isInternshipSaved = (id) => user.savedInternshipIds.includes(id);
  const isInternshipApplied = (id) => user.appliedInternshipIds.includes(id);
  const isCourseEnrolled = (id) => user.enrolledCourseIds.includes(id);

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
        updateProfile,
        toggleSaveInternship,
        applyInternship,
        enrollCourse,
        isInternshipSaved,
        isInternshipApplied,
        isCourseEnrolled,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside an AppProvider');
  return ctx;
};
