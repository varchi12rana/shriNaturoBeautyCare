import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity, Image, Modal } from 'react-native';
import { PenTool, CheckCircle2, X } from 'lucide-react-native';
import { Footer } from '@/components/Footer';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  Easing,
  cancelAnimation
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const modules = [
  'Introduction', 'Cone Making', 'Henna Preparation', 'Basic Designs',
  'Arabic Mehendi', 'Indian Mehendi', 'Pakistani Mehendi', 'Bridal Mehendi',
  'Rajasthani Mehendi', 'Gujarati Mehendi', 'Mandala Art', 'Portrait Mehendi',
  'Finger Designs', 'Leg Mehendi', 'Modern Fusion Designs', 'Speed Practice',
  'Client Handling', 'Pricing', 'Photography', 'Business Setup', 'Certification'
];

const col1Images = [
  require('@/assets/images/mehendi/1.jpg'),
  require('@/assets/images/mehendi/2.jpg'),
  require('@/assets/images/mehendi/4.jpg'),
  require('@/assets/images/mehendi/5.jpg'),
  require('@/assets/images/mehendi/6.jpg'),
  require('@/assets/images/mehendi/7.jpg'),
];

const col2Images = [
  require('@/assets/images/mehendi/12.jpg'),
  require('@/assets/images/mehendi/13.jpg'),
  require('@/assets/images/mehendi/14.jpg'),
  require('@/assets/images/mehendi/15.jpg'),
  require('@/assets/images/mehendi/16.jpg'),
  require('@/assets/images/mehendi/17.jpg'),
];

const ITEM_HEIGHT = 200;
const ITEM_GAP = 16;
// Total height of one sequence of images + gaps
const COL_HEIGHT = (ITEM_HEIGHT + ITEM_GAP) * col1Images.length;

export default function MehendiCoursesScreen() {
  const [selectedImage, setSelectedImage] = useState<any>(null);

  // Values for infinite scroll
  const translateY1 = useSharedValue(0);
  const translateY2 = useSharedValue(0);

  useEffect(() => {
    // Column 1 scrolls UP (translateY goes negative)
    translateY1.value = withRepeat(
      withTiming(-COL_HEIGHT, { duration: 25000, easing: Easing.linear }),
      -1, // Infinite
      false // Do not reverse
    );

    // Column 2 scrolls DOWN (translateY goes positive). Start at -COL_HEIGHT so it has room to go down.
    translateY2.value = -COL_HEIGHT;
    translateY2.value = withRepeat(
      withTiming(0, { duration: 25000, easing: Easing.linear }),
      -1,
      false
    );

    return () => {
      cancelAnimation(translateY1);
      cancelAnimation(translateY2);
    };
  }, []);

  const animatedStyle1 = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY1.value }]
  }));

  const animatedStyle2 = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY2.value }]
  }));

  const renderColumnImages = (images: any[], animatedStyle: any) => {
    // Render the list three times to ensure infinite scroll coverage
    const trippled = [...images, ...images, ...images];
    return (
      <Animated.View style={[styles.column, animatedStyle]}>
        {trippled.map((img, i) => (
          <TouchableOpacity 
            key={i} 
            activeOpacity={0.8}
            onPress={() => setSelectedImage(img)}
            style={styles.imageContainer}
          >
            <Image source={img} style={styles.image} resizeMode="cover" />
          </TouchableOpacity>
        ))}
      </Animated.View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container} bounces={false}>
        
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroBackground} />
          
          <View style={styles.heroContent}>
            
            {/* Left/Top Side: Cylindrical Flow Slider */}
            <View style={styles.sliderContainer}>
              {/* Fade out top and bottom */}
              <View style={styles.gradientTop} />
              <View style={styles.gradientBottom} />
              
              <View style={styles.sliderColumnsWrapper}>
                {renderColumnImages(col1Images, animatedStyle1)}
                {renderColumnImages(col2Images, animatedStyle2)}
              </View>
            </View>

            {/* Right/Bottom Side: Content */}
            <View style={styles.textContent}>
              <View style={styles.iconWrapper}>
                <PenTool size={32} color="#D4AF37" />
              </View>
              <Text style={styles.title}>
                Elegant Henna{'\n'}
                <Text style={styles.titleItalic}>Artistry</Text>
              </Text>
              
              <View style={styles.subtitleWrapper}>
                <View style={styles.subtitleLine} />
                <Text style={styles.subtitle}>BASIC TO ADVANCE</Text>
              </View>
              
              <Text style={styles.description}>
                We teach basic to advance hands-on practice and provide real world experience. Master traditional bridal designs to modern fusion art, and build your career as a professional Mehendi artist.
              </Text>
              
              <TouchableOpacity style={styles.enrollButton}>
                <Text style={styles.enrollButtonText}>Enroll Now</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>

        {/* Modules Section */}
        <View style={styles.modulesSection}>
          <Text style={styles.sectionTitle}>
            Mehendi <Text style={styles.sectionTitleGold}>Modules</Text>
          </Text>
          
          <View style={styles.modulesGrid}>
            {modules.map((mod, idx) => (
              <View key={idx} style={styles.moduleCard}>
                <CheckCircle2 size={16} color="#D4AF37" style={{ marginTop: 2 }} />
                <Text style={styles.moduleText}>{mod}</Text>
              </View>
            ))}
          </View>
        </View>

        <Footer />
      </ScrollView>

      {/* Lightbox Modal */}
      <Modal
        visible={!!selectedImage}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedImage(null)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.closeButton} 
            onPress={() => setSelectedImage(null)}
          >
            <X size={32} color="#fff" />
          </TouchableOpacity>
          {selectedImage && (
            <Image 
              source={selectedImage} 
              style={styles.modalImage} 
              resizeMode="contain" 
            />
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9F6',
  },
  heroSection: {
    position: 'relative',
    minHeight: 600,
    overflow: 'hidden',
    backgroundColor: '#FAF9F6',
    paddingTop: 60,
    paddingBottom: 40,
  },
  heroBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  heroContent: {
    flexDirection: width > 768 ? 'row' : 'column',
    paddingHorizontal: 20,
    gap: 40,
    alignItems: 'center',
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
  },
  sliderContainer: {
    flex: 1,
    height: 500,
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 24,
  },
  gradientTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 50,
    backgroundColor: 'rgba(250, 249, 246, 0.8)',
    zIndex: 10,
  },
  gradientBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 50,
    backgroundColor: 'rgba(250, 249, 246, 0.8)',
    zIndex: 10,
  },
  sliderColumnsWrapper: {
    flexDirection: 'row',
    gap: 16,
    height: COL_HEIGHT * 3, // Make sure there's enough room for the animated content
  },
  column: {
    flex: 1,
    flexDirection: 'column',
    gap: ITEM_GAP,
  },
  imageContainer: {
    height: ITEM_HEIGHT,
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#ddd',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textContent: {
    flex: 1,
    width: '100%',
    paddingVertical: 20,
  },
  iconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 42,
    fontFamily: 'serif',
    color: '#3A254E',
    textTransform: 'uppercase',
    letterSpacing: 1,
    lineHeight: 48,
    marginBottom: 16,
  },
  titleItalic: {
    fontStyle: 'italic',
    color: '#D4AF37',
  },
  subtitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  subtitleLine: {
    width: 4,
    height: 24,
    backgroundColor: '#D4AF37',
  },
  subtitle: {
    fontSize: 18,
    fontFamily: 'serif',
    color: 'rgba(58, 37, 78, 0.9)',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  description: {
    fontSize: 16,
    color: 'rgba(58, 37, 78, 0.7)',
    lineHeight: 24,
    marginBottom: 32,
  },
  enrollButton: {
    backgroundColor: '#2D1B1E',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    alignSelf: 'flex-start',
  },
  enrollButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  modulesSection: {
    backgroundColor: '#fff',
    paddingVertical: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 32,
    fontFamily: 'serif',
    color: '#3A254E',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 40,
  },
  sectionTitleGold: {
    color: '#D4AF37',
  },
  modulesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
    maxWidth: 1200,
  },
  moduleCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
    backgroundColor: '#FAF9F6',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.1)',
    borderRadius: 12,
    width: width > 768 ? '23%' : width > 480 ? '47%' : '100%',
  },
  moduleText: {
    fontSize: 14,
    color: '#3A254E',
    fontWeight: '500',
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 100,
    padding: 8,
  },
  modalImage: {
    width: '90%',
    height: '80%',
    borderRadius: 16,
  }
});
