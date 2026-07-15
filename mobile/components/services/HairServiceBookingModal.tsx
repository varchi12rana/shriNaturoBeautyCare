import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, ScrollView, Modal, Image, Linking, TextInput } from 'react-native';
import { X, Calendar, Clock, ChevronRight, CheckCircle2, Scissors, Palette, Sparkles, Wind, Brush, Star, Heart } from 'lucide-react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { IMAGES } from './ImageMapping';

interface HairServiceBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: string;
}

const CATEGORIES = [
  { id: 'haircuts', name: 'Haircut', icon: Scissors },
  { id: 'hair color', name: 'Hair Colour', icon: Palette },
  { id: 'treatment', name: 'Treatment', icon: Sparkles },
  { id: 'hairstyles', name: 'Hairstyle', icon: Wind },
  { id: 'Makeup', name: 'Makeup', icon: Brush },
  { id: 'Regular Service', name: 'Regular Service', icon: Star },
  { id: 'nails', name: 'Nails', icon: Heart },
  { id: 'facial', name: 'Facial', icon: Sparkles }
];

const { width, height } = Dimensions.get('window');

export function HairServiceBookingModal({ isOpen, onClose, initialCategory }: HairServiceBookingModalProps) {
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<any>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleConfirmBooking = () => {
    const phoneNumber = "919879870810";
    const message = encodeURIComponent(`Hello! I would like to book an appointment:\n\n*Category:* ${selectedCategory}\n*Style:* ${selectedStyle?.name}\n*Date:* ${date}\n*Time:* ${time}`);
    const whatsappUrl = `whatsapp://send?phone=${phoneNumber}&text=${message}`;
    
    Linking.canOpenURL(whatsappUrl)
      .then(supported => {
        if (!supported) {
          // Fallback to web if WhatsApp is not installed
          Linking.openURL(`https://wa.me/${phoneNumber}?text=${message}`);
        } else {
          return Linking.openURL(whatsappUrl);
        }
      })
      .catch(err => console.error('An error occurred', err));
      
    setStep(4);
  };

  useEffect(() => {
    if (isOpen) {
      if (initialCategory) {
        setStep(2);
        setSelectedCategory(initialCategory);
      } else {
        setStep(1);
        setSelectedCategory('');
      }
    } else {
      setTimeout(() => {
        setStep(initialCategory ? 2 : 1);
        setSelectedCategory(initialCategory || '');
        setSelectedStyle(null);
        setDate('');
        setTime('');
      }, 300);
    }
  }, [isOpen, initialCategory]);

  if (!isOpen) return null;

  return (
    <Modal
      visible={isOpen}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
        
        <Animated.View 
          entering={SlideInDown.springify()} 
          exiting={SlideOutDown} 
          style={styles.modalContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.headerTitle}>Custom Beauty Service</Text>
              <Text style={styles.headerSubtitle}>Design your perfect look</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <View style={styles.body}>
            {/* STEP 1: CATEGORY */}
            {step === 1 && (
              <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.stepContainer}>
                <View style={styles.stepHeader}>
                  <Text style={styles.stepTitle}>What are you looking for today?</Text>
                  <Text style={styles.stepSubtitle}>Select a category to explore our curated styles.</Text>
                </View>
                
                <ScrollView contentContainerStyle={styles.categoryGrid}>
                  {CATEGORIES.map((cat) => (
                    <TouchableOpacity
                      key={cat.id}
                      style={styles.categoryCard}
                      onPress={() => {
                        setSelectedCategory(cat.id);
                        setStep(2);
                      }}
                    >
                      <View style={styles.categoryIconWrapper}>
                        <cat.icon size={36} color="#9CA3AF" />
                      </View>
                      <Text style={styles.categoryName}>{cat.name}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </Animated.View>
            )}

            {/* STEP 2: STYLE/IMAGE */}
            {step === 2 && (
              <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.stepContainer}>
                <View style={styles.stepHeaderRow}>
                  <View style={{flex: 1}}>
                    <Text style={styles.stepTitleSerif}>Select your {selectedCategory}</Text>
                    <Text style={styles.stepSubtitle}>Choose the style that fits you best.</Text>
                  </View>
                  {!initialCategory && (
                    <TouchableOpacity onPress={() => setStep(1)} style={styles.backButton}>
                      <Text style={styles.backButtonText}>Back to Categories</Text>
                    </TouchableOpacity>
                  )}
                </View>

                <ScrollView style={{ flex: 1, width: '100%' }} contentContainerStyle={styles.styleGrid} showsVerticalScrollIndicator={false}>
                  {IMAGES[selectedCategory]?.map((item: any, idx: number) => (
                    <TouchableOpacity 
                      key={idx}
                      style={[
                        styles.styleCard,
                        selectedStyle?.name === item.name && styles.styleCardSelected
                      ]}
                      onPress={() => setSelectedStyle(item)}
                    >
                      <Image source={item.file} style={styles.styleImage} resizeMode="cover" />
                      <View style={styles.styleOverlay}>
                        <Text style={styles.styleName} numberOfLines={1}>{item.name}</Text>
                      </View>
                      
                      {selectedStyle?.name === item.name && (
                        <View style={styles.checkIcon}>
                          <CheckCircle2 size={20} color="#fff" />
                        </View>
                      )}
                    </TouchableOpacity>
                  ))}
                </ScrollView>

                <View style={styles.stepFooter}>
                  <Text style={styles.stepFooterText}>
                    {selectedStyle ? (
                      <Text>Selected: <Text style={styles.stepFooterTextBold}>{selectedStyle.name}</Text></Text>
                    ) : (
                      'Please select a style to continue.'
                    )}
                  </Text>
                  <TouchableOpacity 
                    style={[styles.continueButton, !selectedStyle && styles.continueButtonDisabled]}
                    disabled={!selectedStyle}
                    onPress={() => setStep(3)}
                  >
                    <Text style={styles.continueButtonText}>Continue</Text>
                    <ChevronRight size={18} color="#fff" />
                  </TouchableOpacity>
                </View>
              </Animated.View>
            )}

            {/* STEP 3: SCHEDULE */}
            {step === 3 && (
              <Animated.ScrollView entering={FadeIn} exiting={FadeOut} contentContainerStyle={styles.scheduleContainer}>
                <View style={styles.stepHeader}>
                  <Text style={styles.stepTitleSerifCentered}>Schedule Appointment</Text>
                  <Text style={styles.stepSubtitle}>Pick a date and time for your service.</Text>
                </View>

                {/* Summary Card */}
                <View style={styles.summaryCard}>
                  <Image source={selectedStyle?.file} style={styles.summaryImage} />
                  <View style={styles.summaryDetails}>
                    <Text style={styles.summaryCategory}>{selectedCategory}</Text>
                    <Text style={styles.summaryStyle}>{selectedStyle?.name}</Text>
                  </View>
                </View>

                {/* Date Input */}
                <View style={styles.inputGroup}>
                  <View style={styles.inputLabelRow}>
                    <Calendar size={18} color="#72404D" />
                    <Text style={styles.inputLabel}>Select Date</Text>
                  </View>
                  <TextInput
                    style={styles.textInput}
                    placeholder="YYYY-MM-DD"
                    value={date}
                    onChangeText={setDate}
                  />
                  <Text style={styles.inputHint}>* Type date as YYYY-MM-DD</Text>
                </View>

                {/* Time Input */}
                <View style={styles.inputGroup}>
                  <View style={styles.inputLabelRow}>
                    <Clock size={18} color="#72404D" />
                    <Text style={styles.inputLabel}>Select Time</Text>
                  </View>
                  <View style={styles.timeGrid}>
                    {['10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM'].map((slot) => (
                      <TouchableOpacity
                        key={slot}
                        onPress={() => setTime(slot)}
                        style={[
                          styles.timeSlot,
                          time === slot && styles.timeSlotSelected
                        ]}
                      >
                        <Text style={[
                          styles.timeSlotText,
                          time === slot && styles.timeSlotTextSelected
                        ]}>
                          {slot}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View style={styles.scheduleActions}>
                  <TouchableOpacity onPress={() => setStep(2)} style={styles.backButton2}>
                    <Text style={styles.backButton2Text}>Back</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.confirmButton, (!date || !time) && styles.continueButtonDisabled]}
                    disabled={!date || !time}
                    onPress={handleConfirmBooking}
                  >
                    <Text style={styles.confirmButtonText}>Confirm Booking</Text>
                  </TouchableOpacity>
                </View>
              </Animated.ScrollView>
            )}

            {/* STEP 4: SUCCESS */}
            {step === 4 && (
              <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.successContainer}>
                <View style={styles.successIconWrapper}>
                  <CheckCircle2 size={56} color="#22C55E" />
                </View>
                <Text style={styles.successTitle}>Booking Confirmed!</Text>
                <Text style={styles.successText}>
                  Your appointment for a <Text style={styles.successTextBold}>{selectedStyle?.name}</Text> ({selectedCategory}) is scheduled for <Text style={styles.successTextBoldDark}>{date}</Text> at <Text style={styles.successTextBoldDark}>{time}</Text>.
                </Text>
                <TouchableOpacity onPress={onClose} style={styles.doneButton}>
                  <Text style={styles.doneButtonText}>Back to Services</Text>
                </TouchableOpacity>
              </Animated.View>
            )}

          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalContent: {
    width: '100%',
    maxWidth: 900,
    height: '90%',
    maxHeight: '90%',
    backgroundColor: '#fff',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    backgroundColor: 'rgba(250,249,246,0.4)',
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'serif',
    color: '#3A254E',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  closeButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#F9FAFB',
  },
  body: {
    flex: 1,
    padding: 24,
  },
  stepContainer: {
    flex: 1,
  },
  stepHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  stepHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingBottom: 16,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  stepTitleSerif: {
    fontSize: 24,
    fontFamily: 'serif',
    color: '#3A254E',
    textTransform: 'capitalize',
  },
  stepTitleSerifCentered: {
    fontSize: 32,
    fontFamily: 'serif',
    color: '#3A254E',
    textAlign: 'center',
    marginBottom: 8,
  },
  stepSubtitle: {
    color: '#6B7280',
    textAlign: 'center',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'center',
  },
  categoryCard: {
    width: width > 768 ? '23%' : '47%',
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  categoryIconWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(250,249,246,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: '500',
    color: '#374151',
  },
  backButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  backButtonText: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '500',
  },
  styleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    width: '100%',
    paddingBottom: 24,
  },
  styleCard: {
    width: width > 768 ? '23%' : '47%',
    aspectRatio: 3/4,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  styleCardSelected: {
    borderColor: '#D4AF37',
  },
  styleImage: {
    width: '100%',
    height: '100%',
  },
  styleOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
    padding: 12,
  },
  styleName: {
    color: '#fff',
    fontWeight: '500',
    fontSize: 14,
  },
  checkIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#D4AF37',
    borderRadius: 12,
    padding: 4,
  },
  stepFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    marginTop: 16,
  },
  stepFooterText: {
    color: '#6B7280',
    fontSize: 14,
  },
  stepFooterTextBold: {
    fontWeight: '600',
    color: '#3A254E',
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#2D1B1E',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
  },
  continueButtonDisabled: {
    opacity: 0.5,
  },
  continueButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  scheduleContainer: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    width: '100%',
    maxWidth: 600,
    marginBottom: 32,
  },
  summaryImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  summaryDetails: {
    flex: 1,
  },
  summaryCategory: {
    fontSize: 12,
    color: '#D4AF37',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 4,
  },
  summaryStyle: {
    fontSize: 20,
    fontWeight: '500',
    color: '#1F2937',
  },
  inputGroup: {
    backgroundColor: '#F9FAFB',
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    width: '100%',
    maxWidth: 600,
    marginBottom: 24,
  },
  inputLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  textInput: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    fontSize: 16,
    color: '#1F2937',
  },
  inputHint: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 8,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  timeSlot: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff',
    width: '30%',
    alignItems: 'center',
  },
  timeSlotSelected: {
    borderColor: '#D4AF37',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  timeSlotText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4B5563',
  },
  timeSlotTextSelected: {
    color: '#3A254E',
  },
  scheduleActions: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
    maxWidth: 600,
    marginTop: 16,
  },
  backButton2: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton2Text: {
    color: '#4B5563',
    fontWeight: '500',
    fontSize: 16,
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#2D1B1E',
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  successContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  successIconWrapper: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: '#F0FDF4',
    borderWidth: 4,
    borderColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  successTitle: {
    fontSize: 36,
    fontFamily: 'serif',
    color: '#3A254E',
    marginBottom: 16,
  },
  successText: {
    fontSize: 18,
    color: '#4B5563',
    textAlign: 'center',
    maxWidth: 500,
    lineHeight: 28,
    marginBottom: 32,
  },
  successTextBold: {
    fontWeight: '600',
    color: '#72404D',
  },
  successTextBoldDark: {
    fontWeight: '600',
    color: '#1F2937',
  },
  doneButton: {
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  doneButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
  }
});
