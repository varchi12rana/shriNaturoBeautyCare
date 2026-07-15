import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Footer } from '@/components/Footer';
import { TailoringBook } from '@/components/tailoring/TailoringBook';
import { DesignerWorkspacePanel } from '@/components/tailoring/DesignerWorkspacePanel';

export default function TailoringCoursesScreen() {
  return (
    <ScrollView style={styles.container} bounces={false}>
      
      {/* Main Content Area (The Slider on Top) */}
      <View style={styles.heroSection}>
        
        {/* Header */}
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>
            Luxury Fashion <Text style={styles.headerTitleItalic}>Academy</Text>
          </Text>
          <Text style={styles.headerSubtitle}>Professional Tailoring Course</Text>
        </View>

        {/* The Slider Container */}
        <TailoringBook />

      </View>

      {/* Services Panel Below */}
      <DesignerWorkspacePanel />

      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F4EC',
  },
  heroSection: {
    minHeight: 600,
    paddingTop: 80,
    paddingBottom: 64,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
    zIndex: 20,
  },
  headerTitle: {
    fontSize: 36,
    fontFamily: 'serif',
    color: '#C8A45D',
    textAlign: 'center',
  },
  headerTitleItalic: {
    fontStyle: 'italic',
    color: '#B79EDB',
    fontSize: 42,
  },
  headerSubtitle: {
    fontSize: 12,
    letterSpacing: 2,
    color: '#6B7280', // gray-500
    textTransform: 'uppercase',
    fontWeight: '600',
    marginTop: 16,
  }
});
