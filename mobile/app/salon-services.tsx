import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, Image, TouchableOpacity } from 'react-native';
import { Crown, Clock, ArrowRight } from 'lucide-react-native';
import { Footer } from '@/components/Footer';
import { HairServiceBookingModal } from '@/components/services/HairServiceBookingModal';

const { width } = Dimensions.get('window');

export default function SalonServicesScreen() {
  const [isHairModalOpen, setIsHairModalOpen] = useState(false);
  const [selectedHairCategory, setSelectedHairCategory] = useState<string | undefined>();

  const fallbackServices = [
    {
      category: 'Hair Care',
      categoryId: 'haircuts', // map to haircuts by default for this group
      items: [
        { name: 'Haircut', categoryId: 'haircuts', duration: 'Flexible', price: 'Explore', img: require('@/assets/images/haircuts/layer cuts.jpg') },
        { name: 'Hair Colour', categoryId: 'hair color', duration: 'Flexible', price: 'Explore', img: require('@/assets/images/hair color/Balayage.jpg') },
        { name: 'Treatment', categoryId: 'treatment', duration: 'Flexible', price: 'Explore', img: require('@/assets/images/treatment/Keratin Treatment.jpg') },
        { name: 'Hairstyle', categoryId: 'hairstyles', duration: 'Flexible', price: 'Explore', img: require('@/assets/images/hairstyles/1.jpg') }
      ]
    },
    {
      category: 'Facials & Skin',
      categoryId: 'facial',
      items: [
        { name: 'Hydra Facial', categoryId: 'facial', duration: '60 mins', price: 'Luxury', img: { uri: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' } },
        { name: 'Bridal Makeup', categoryId: 'Makeup', duration: '4 hrs', price: 'Exclusive', img: require('@/assets/images/Makeup/Bridal Look.jpg') },
        { name: 'Nails & Spa', categoryId: 'nails', duration: '90 mins', price: 'Premium', img: require('@/assets/images/nails/Bridal Nail Art.jpg') },
        { name: 'Detan & Bleach', categoryId: 'Regular Service', duration: '45 mins', price: 'Standard', img: { uri: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' } }
      ]
    }
  ];

  return (
    <ScrollView style={styles.container} bounces={false}>
      
      <HairServiceBookingModal 
        isOpen={isHairModalOpen} 
        onClose={() => {
          setIsHairModalOpen(false);
          setTimeout(() => setSelectedHairCategory(undefined), 300);
        }} 
        initialCategory={selectedHairCategory}
      />

      {/* Hero Section */}
      <View style={styles.heroSection}>
        <View style={styles.iconContainer}>
          <Crown size={40} color="#7A4FB7" />
        </View>
        <Text style={styles.heroTitle}>
          Luxury Salon{'\n'}
          <Text style={styles.heroTitleItalic}>Services</Text>
        </Text>
        <Text style={styles.heroSubtitle}>
          Experience world-class beauty treatments designed for your absolute perfection.
        </Text>
      </View>

      {/* Services List */}
      <View style={styles.servicesSection}>
        {fallbackServices.map((cat, idx) => (
          <View key={idx} style={styles.categoryBlock}>
            <View style={styles.categoryHeader}>
              <View style={styles.categoryBar} />
              <Text style={styles.categoryTitle}>{cat.category}</Text>
            </View>

            <View style={styles.grid}>
              {cat.items.map((item, i) => (
                <View key={i} style={styles.serviceCard}>
                  <View style={styles.imageWrapper}>
                    <Image source={item.img} style={styles.serviceImage} resizeMode="cover" />
                    <View style={styles.categoryTag}>
                      <Text style={styles.categoryTagText}>{cat.category}</Text>
                    </View>
                  </View>
                  
                  <View style={styles.serviceContent}>
                    <Text style={styles.serviceName}>{item.name}</Text>
                    
                    <View style={styles.metaRow}>
                      <Clock size={14} color="#7A4FB7" />
                      <Text style={styles.duration}>{item.duration}</Text>
                      <View style={styles.pricePill}>
                        <Text style={styles.priceText}>{item.price}</Text>
                      </View>
                    </View>

                    <TouchableOpacity 
                      style={styles.exploreButton}
                      onPress={() => {
                        setSelectedHairCategory(item.categoryId);
                        setIsHairModalOpen(true);
                      }}
                    >
                      <Text style={styles.exploreButtonText}>Explore Options</Text>
                      <ArrowRight size={14} color="#72404D" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>

      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  heroSection: {
    paddingTop: 100,
    paddingBottom: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderWidth: 1,
    borderColor: '#E8D9FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  heroTitle: {
    fontSize: 48,
    fontFamily: 'serif',
    color: '#3A254E',
    textAlign: 'center',
    letterSpacing: 1,
    marginBottom: 24,
  },
  heroTitleItalic: {
    fontStyle: 'italic',
    color: '#7A4FB7',
    fontSize: 56,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#6A567D',
    textAlign: 'center',
    maxWidth: 600,
    lineHeight: 24,
  },
  servicesSection: {
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  categoryBlock: {
    marginBottom: 60,
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  categoryBar: {
    width: 4,
    height: 32,
    backgroundColor: '#7A4FB7',
    marginRight: 16,
  },
  categoryTitle: {
    fontSize: 32,
    fontFamily: 'serif',
    color: '#3A254E',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
    justifyContent: 'space-between',
  },
  serviceCard: {
    width: width > 1024 ? '23%' : width > 768 ? '47%' : '100%',
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#3A254E',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(232, 217, 255, 0.5)',
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 4/3,
    position: 'relative',
  },
  serviceImage: {
    width: '100%',
    height: '100%',
  },
  categoryTag: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  categoryTagText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#3A254E',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  serviceContent: {
    padding: 24,
  },
  serviceName: {
    fontSize: 20,
    fontFamily: 'serif',
    color: '#3A254E',
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  duration: {
    fontSize: 12,
    color: '#6A567D',
  },
  pricePill: {
    marginLeft: 'auto',
    backgroundColor: 'rgba(122, 79, 183, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  priceText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7A4FB7',
    letterSpacing: 1,
  },
  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  exploreButtonText: {
    color: '#72404D',
    fontWeight: '500',
    fontSize: 14,
  }
});
