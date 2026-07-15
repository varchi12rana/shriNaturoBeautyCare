import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Sparkles, Scissors, Hand, PenTool, Smile, Droplet, BookOpen, CheckCircle2, Award, Clock } from 'lucide-react-native';
import { Footer } from '@/components/Footer';

const { width } = Dimensions.get('window');

const categories = [
  { id: 'makeup', label: 'Makeup Artistry', icon: Sparkles, image: require('@/assets/images/makeup_artistry.png') },
  { id: 'hair', label: 'Hairstyling', icon: Scissors, image: require('@/assets/images/hairstyling.png') },
  { id: 'nails', label: 'Nail Art', icon: Hand, image: require('@/assets/images/nail_art.png') },
  { id: 'mehendi', label: 'Mehendi Design', icon: PenTool, image: require('@/assets/images/mehendi_design.png') },
  { id: 'facial', label: 'Premium Facial', icon: Smile, image: require('@/assets/images/premium_facial.png') },
  { id: 'color', label: 'Hair Coloring', icon: Droplet, image: require('@/assets/images/hair_coloring.png') }
];

const courseDetails = [
  {
    title: 'Basic Skincare & Grooming',
    topics: ['Threading', 'Waxing', 'Bleaching', 'Clean-up', 'Skin Hygiene', 'Professional Grooming', 'Customer Consultation'],
  },
  {
    title: 'Skin Analysis',
    topics: ['Understanding Skin Types', 'Oily Skin', 'Dry Skin', 'Combination Skin', 'Sensitive Skin', 'Pigmentation', 'Acne Analysis', 'Skin Consultation', 'Product Selection'],
  },
  {
    title: 'Facial Training',
    topics: ['Basic Facial', 'Fruit Facial', 'Gold Facial', 'Diamond Facial', 'Pearl Facial', 'Anti Aging Facial', 'Hydra Facial', 'Cleanup', 'Massage Techniques', 'Premium Spa Facial'],
  },
  {
    title: 'Makeup Artistry',
    topics: ['Basic Makeup', 'Daily Makeup', 'Office Makeup', 'Party Makeup', 'HD Makeup', 'Airbrush Makeup', '3D Makeup', 'Bridal Makeup', 'Editorial Makeup', 'Color Theory', 'Contouring', 'Highlighting'],
  }
];

export default function BeautyCoursesScreen() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <ScrollView style={styles.container} bounces={false}>
      
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>
            Become a Professional <Text style={styles.heroTitleItalic}>Beauty Expert</Text>
          </Text>
          <Text style={styles.heroSubtitle}>
            Learn from Basic to Advanced with Industry Professionals. Elevate your skills and build a luxury career in beauty and wellness.
          </Text>

          {/* Category Selector */}
          <View style={styles.categoryContainer}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setActiveCategory(cat)}
                style={[styles.categoryButton, activeCategory.id === cat.id && styles.categoryButtonActive]}
              >
                <cat.icon size={16} color={activeCategory.id === cat.id ? '#FAF5F5' : '#D8B36A'} />
                <Text style={[styles.categoryText, activeCategory.id === cat.id && styles.categoryTextActive]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <TouchableOpacity style={styles.enrollButton}>
            <Text style={styles.enrollButtonText}>Enroll Now</Text>
          </TouchableOpacity>
        </View>

        {/* Hero Image */}
        <View style={styles.heroImageContainer}>
          <Image source={activeCategory.image} style={styles.heroImage} />
          <View style={styles.heroImageOverlay}>
            <Text style={styles.heroImageText}>{activeCategory.label} Expert</Text>
            <Text style={styles.heroImageSubtext}>MASTERCLASS</Text>
          </View>
        </View>
      </View>

      {/* Curriculum Section */}
      <View style={styles.curriculumSection}>
        <Text style={styles.sectionTitle}>Comprehensive <Text style={styles.sectionTitleGold}>Curriculum</Text></Text>
        <Text style={styles.sectionSubtitle}>Master every aspect of the beauty industry with our highly structured professional modules.</Text>
        
        <View style={styles.courseGrid}>
          {courseDetails.map((course, idx) => (
            <View key={idx} style={styles.courseCard}>
              <View style={styles.courseCardHeader}>
                <View style={styles.courseCardIcon}>
                  <BookOpen size={20} color="#fff" />
                </View>
                <Text style={styles.courseCardTitle}>{course.title}</Text>
              </View>
              <View style={styles.topicList}>
                {course.topics.map((topic, i) => (
                  <View key={i} style={styles.topicItem}>
                    <CheckCircle2 size={16} color="#D8B36A" />
                    <Text style={styles.topicText}>{topic}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
        
        <TouchableOpacity style={styles.enrollButtonAlt}>
          <Text style={styles.enrollButtonAltText}>Enroll Now - Limited Seats</Text>
        </TouchableOpacity>
      </View>

      {/* Perks Section */}
      <View style={styles.perksSection}>
        <View style={styles.perkItem}>
          <Award size={48} color="#D8B36A" />
          <Text style={styles.perkTitle}>Government Certified</Text>
          <Text style={styles.perkText}>Receive industry-recognized certification upon successful completion.</Text>
        </View>
        <View style={styles.perkItem}>
          <Clock size={48} color="#D8B36A" />
          <Text style={styles.perkTitle}>Flexible Timings</Text>
          <Text style={styles.perkText}>Choose batches that fit your schedule perfectly. Weekend available.</Text>
        </View>
        <View style={styles.perkItem}>
          <Sparkles size={48} color="#D8B36A" />
          <Text style={styles.perkTitle}>100% Job Assistance</Text>
          <Text style={styles.perkText}>We help our top students secure placements in premium salons.</Text>
        </View>
      </View>

      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF5F5',
  },
  heroSection: {
    paddingTop: 80,
    paddingBottom: 40,
    paddingHorizontal: 20,
    backgroundColor: '#FAF5F5',
  },
  heroContent: {
    alignItems: 'center',
    marginBottom: 40,
  },
  heroTitle: {
    fontSize: 40,
    fontFamily: 'serif',
    color: '#3A254E',
    textAlign: 'center',
    lineHeight: 48,
    marginBottom: 16,
  },
  heroTitleItalic: {
    fontStyle: 'italic',
    color: '#D8B36A',
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(58, 37, 78, 0.8)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 32,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(114, 64, 77, 0.2)',
    backgroundColor: 'transparent',
  },
  categoryButtonActive: {
    backgroundColor: '#D8B36A',
    borderColor: '#72404D',
    shadowColor: '#72404D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#D8B36A',
  },
  categoryTextActive: {
    color: '#FAF5F5',
  },
  enrollButton: {
    backgroundColor: '#72404D', // brand-burgundy
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    shadowColor: '#72404D',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 5,
  },
  enrollButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  },
  heroImageContainer: {
    width: '100%',
    aspectRatio: 4/5,
    borderRadius: 32,
    overflow: 'hidden',
    shadowColor: '#3A254E',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.2,
    shadowRadius: 30,
    elevation: 8,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroImageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    paddingTop: 60,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  heroImageText: {
    color: '#fff',
    fontFamily: 'serif',
    fontSize: 24,
    marginBottom: 4,
  },
  heroImageSubtext: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    letterSpacing: 2,
    fontWeight: 'bold',
  },
  curriculumSection: {
    backgroundColor: '#fff',
    paddingVertical: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 32,
    fontFamily: 'serif',
    color: '#3A254E',
    textAlign: 'center',
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  sectionTitleGold: {
    color: '#D8B36A',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: 'rgba(216, 179, 106, 0.7)',
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  courseGrid: {
    width: '100%',
    gap: 20,
    marginBottom: 40,
  },
  courseCard: {
    backgroundColor: '#FAF5F5',
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(216, 179, 106, 0.2)',
  },
  courseCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  courseCardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#D8B36A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseCardTitle: {
    fontSize: 20,
    fontFamily: 'serif',
    color: '#3A254E',
    flex: 1,
  },
  topicList: {
    gap: 12,
  },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  topicText: {
    fontSize: 14,
    color: 'rgba(216, 179, 106, 0.8)',
    flex: 1,
    lineHeight: 20,
  },
  enrollButtonAlt: {
    backgroundColor: '#3A254E',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
  },
  enrollButtonAltText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  },
  perksSection: {
    backgroundColor: '#D8B36A',
    paddingVertical: 60,
    paddingHorizontal: 20,
    gap: 40,
    alignItems: 'center',
  },
  perkItem: {
    alignItems: 'center',
  },
  perkTitle: {
    fontSize: 20,
    fontFamily: 'serif',
    color: '#3A254E',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  perkText: {
    fontSize: 14,
    color: 'rgba(58, 37, 78, 0.8)',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  }
});
