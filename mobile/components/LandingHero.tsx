import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { Sparkles, Scissors, PenTool, Crown } from 'lucide-react-native';
import { Link } from 'expo-router';

const { width, height } = Dimensions.get('window');

const landingCards = [
  { title: 'Beauty Courses', icon: Sparkles },
  { title: 'Tailoring Courses', icon: Scissors },
  { title: 'Mehendi Courses', icon: PenTool },
  { title: 'Salon Services', icon: Crown },
];

export const LandingHero = () => {
  const video = useRef(null);

  return (
    <View style={styles.container}>
      {/* Background Video */}
      <Video
        ref={video}
        source={require('@/assets/videos/reate_a_second_ultra_realis.mp4')}
        style={styles.video}
        resizeMode={ResizeMode.COVER}
        shouldPlay
        isLooping
        isMuted
      />

      {/* Overlay to lighten the video */}
      <View style={styles.overlay} />

      <View style={styles.content}>
        {/* Premium Badge */}
        <View style={styles.badgeContainer}>
          <Sparkles size={14} color="#D8B36A" />
          <Text style={styles.badgeText}>PREMIUM BEAUTY ACADEMY & LUXURY SALON</Text>
        </View>

        {/* Main Heading */}
        <Text style={styles.heading}>Beauty.</Text>
        <Text style={styles.heading}>Skill.</Text>
        <Text style={styles.headingScript}>Elegance.</Text>

        {/* Subheading */}
        <Text style={styles.subheading}>Luxury Education Meets Professional Salon Care.</Text>
        <Text style={styles.description}>
          Learn Beauty, Tailoring and Mehendi from professionals while enjoying premium salon services under one elegant destination.
        </Text>

        {/* Buttons */}
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>EXPLORE COURSES</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>BOOK APPOINTMENT</Text>
        </TouchableOpacity>

        {/* 4 Cards */}
        <View style={styles.grid}>
          {landingCards.map((card, index) => {
            const href = card.title === 'Beauty Courses' ? '/beauty-courses' 
                       : card.title === 'Tailoring Courses' ? '/tailoring-courses'
                       : card.title === 'Mehendi Courses' ? '/mehendi-courses'
                       : '/salon-services';
                       
            return (
              <Link href={href as any} asChild key={index}>
                <TouchableOpacity style={styles.card}>
                  <View style={styles.iconContainer}>
                    <card.icon size={24} color="#7A4FB7" />
                  </View>
                  <Text style={styles.cardText}>{card.title}</Text>
                  <View style={styles.cardDivider} />
                </TouchableOpacity>
              </Link>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    minHeight: height, // At least full screen height
    position: 'relative',
    backgroundColor: '#fff',
  },
  video: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.6, // To match web's opacity 40-60
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.4)', // White overlay
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: 'center',
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#E8D9FF',
    marginBottom: 40,
    shadowColor: '#3A254E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#7A4FB7',
    letterSpacing: 1.5,
  },
  heading: {
    fontSize: 48,
    fontFamily: 'serif',
    color: '#3A254E',
    lineHeight: 52,
    textAlign: 'center',
  },
  headingScript: {
    fontSize: 64,
    fontFamily: 'serif', // Expo doesn't have a built-in script font unless loaded, using serif as fallback or italic
    fontStyle: 'italic',
    color: '#7A4FB7',
    marginTop: -10,
    marginBottom: 32,
    textAlign: 'center',
  },
  subheading: {
    fontSize: 18,
    fontFamily: 'serif',
    color: '#3A254E',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    color: 'rgba(58, 37, 78, 0.7)', // #6A567D equiv
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    paddingHorizontal: 10,
  },
  primaryButton: {
    backgroundColor: '#7A4FB7',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#7A4FB7',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 5,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  },
  secondaryButton: {
    backgroundColor: 'transparent', // Looks transparent with border in screenshot
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#7A4FB7',
  },
  secondaryButtonText: {
    color: '#7A4FB7',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
    gap: 16,
  },
  card: {
    width: '47%', // roughly half minus gap
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F4EEFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardText: {
    fontFamily: 'serif',
    fontSize: 14,
    color: '#3A254E',
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 12,
  },
  cardDivider: {
    width: 30,
    height: 2,
    backgroundColor: '#D8B36A',
    borderRadius: 1,
  }
});
