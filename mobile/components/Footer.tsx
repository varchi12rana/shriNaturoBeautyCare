import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        
        {/* Brand Section */}
        <View style={styles.section}>
          <View style={styles.brandContainer}>
            <Text style={styles.brandText}>SHRI NATURO</Text>
            <Text style={styles.brandDot}>.</Text>
          </View>
          <Text style={styles.brandDescription}>
            Premium Beauty Academy & Salon Services tailored for professional excellence.
          </Text>
        </View>

        {/* Explore Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>EXPLORE</Text>
          <View style={styles.linkList}>
            <Link href="/beauty-courses" asChild>
              <TouchableOpacity><Text style={styles.linkText}>Beauty Courses</Text></TouchableOpacity>
            </Link>
            <Link href="/tailoring-courses" asChild>
              <TouchableOpacity><Text style={styles.linkText}>Tailoring Courses</Text></TouchableOpacity>
            </Link>
            <Link href="/mehendi-courses" asChild>
              <TouchableOpacity><Text style={styles.linkText}>Mehendi Courses</Text></TouchableOpacity>
            </Link>
            <Link href="/salon-services" asChild>
              <TouchableOpacity><Text style={styles.linkText}>Salon Services</Text></TouchableOpacity>
            </Link>
          </View>
        </View>

        {/* Resources Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>RESOURCES</Text>
          <View style={styles.linkList}>
            <TouchableOpacity><Text style={styles.linkText}>Gallery</Text></TouchableOpacity>
            <TouchableOpacity><Text style={styles.linkText}>Contact Us</Text></TouchableOpacity>
            <TouchableOpacity><Text style={styles.linkText}>Privacy Policy</Text></TouchableOpacity>
          </View>
        </View>

        {/* Contact Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CONTACT</Text>
          <View style={styles.linkList}>
            <Text style={styles.linkTextStatic}>Shri Naturo Beauty Care</Text>
            <Text style={styles.linkTextStatic}>Academy & Salon</Text>
            <Text style={styles.linkTextStatic}>contact@shrinaturo.com</Text>
          </View>
        </View>

      </View>
      
      {/* Copyright */}
      <View style={styles.copyrightContainer}>
        <Text style={styles.copyrightText}>
          © {currentYear} SHRI NATURO BEAUTY CARE. ALL RIGHTS RESERVED.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#301934',
    borderTopWidth: 1,
    borderTopColor: 'rgba(212,175,55,0.2)',
    width: '100%',
  },
  content: {
    padding: 32,
    flexDirection: 'column',
    gap: 32,
  },
  section: {
    marginBottom: 8,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  brandText: {
    fontSize: 24,
    fontFamily: 'serif',
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
  },
  brandDot: {
    fontSize: 24,
    fontFamily: 'serif',
    fontWeight: 'bold',
    color: '#D4AF37', // gold-metallic
  },
  brandDescription: {
    fontSize: 14,
    color: '#D1D5DB', // gray-300
    lineHeight: 22,
    maxWidth: '80%',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: 2,
    marginBottom: 20,
  },
  linkList: {
    gap: 16,
  },
  linkText: {
    fontSize: 12,
    color: '#D1D5DB',
    letterSpacing: 1.5,
  },
  linkTextStatic: {
    fontSize: 12,
    color: '#D1D5DB',
    letterSpacing: 1.5,
  },
  copyrightContainer: {
    paddingVertical: 24,
    paddingHorizontal: 32,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212,175,55,0.2)',
    alignItems: 'center',
  },
  copyrightText: {
    fontSize: 10,
    color: '#9CA3AF',
    letterSpacing: 2,
    textAlign: 'center',
  }
});
