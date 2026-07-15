import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Sparkles, RotateCcw } from 'lucide-react-native';
import { useMakeupStore, LookType } from '@/store/useMakeupStore';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';

const looks: { id: LookType; label: string; sub: string }[] = [
  { id: 'natural', label: 'Natural Look', sub: 'Subtle & flawless everyday beauty' },
  { id: 'bridal', label: 'Western Bridal Look', sub: 'Romantic, glowing & elegant' },
  { id: 'indian', label: 'Indian Bridal Look', sub: 'Traditional, vibrant & royal' },
  { id: 'party', label: 'Party Look', sub: 'Bold, striking & contoured' },
  { id: 'glam', label: 'Glam Makeup Look', sub: 'Rich, dramatic & flawless' },
  { id: 'luxury', label: 'Luxury Makeup Look', sub: 'High fashion editorial finish' },
];

export const ToolPanel = () => {
  const { activeLook, applyLook, makeupProgress, resetGame } = useMakeupStore();
  const progressWidth = useSharedValue(0);

  useEffect(() => {
    progressWidth.value = withTiming(makeupProgress, { duration: 400 });
  }, [makeupProgress]);

  const animatedProgressStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value}%`
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Sparkles size={18} color="#D4AF37" />
        <Text style={styles.title}>Luxury Look Book</Text>
      </View>
      <Text style={styles.subtitle}>Select a professionally curated makeover style.</Text>
      
      <View style={styles.lookList}>
        {looks.map((look) => {
          const isActive = activeLook === look.id;
          return (
            <TouchableOpacity
              key={look.id}
              onPress={() => applyLook(look.id)}
              style={[styles.lookItem, isActive && styles.lookItemActive]}
              activeOpacity={0.7}
            >
              <View style={styles.lookItemContent}>
                <Text style={[styles.lookLabel, isActive && styles.textActive]}>{look.label}</Text>
                <Text style={[styles.lookSub, isActive && styles.textActive]}>{look.sub}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.footer}>
        <View style={styles.scoreRow}>
          <Text style={styles.scoreLabel}>Transformation Score</Text>
          <Text style={styles.scoreValue}>{Math.round(makeupProgress)}%</Text>
        </View>
        <View style={styles.progressContainer}>
          <Animated.View style={[styles.progressBar, animatedProgressStyle]} />
        </View>

        <TouchableOpacity onPress={resetGame} style={styles.resetButton}>
          <RotateCcw size={14} color="#D4AF37" />
          <Text style={styles.resetText}>Clear Makeover</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 32,
    padding: 24,
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(195, 177, 225, 0.3)',
    shadowColor: '#3A254E',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3A254E', // brand-text
    fontFamily: 'serif',
  },
  subtitle: {
    fontSize: 12,
    color: 'rgba(58, 37, 78, 0.7)', // brand-text with opacity
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  lookList: {
    flexDirection: 'column',
    gap: 12,
    marginBottom: 32,
  },
  lookItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  lookItemActive: {
    backgroundColor: 'rgba(200, 162, 255, 0.2)', // brand-lavender
    borderColor: 'rgba(200, 162, 255, 0.4)',
  },
  lookItemContent: {
    flex: 1,
    paddingLeft: 8,
  },
  lookLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3A254E',
    marginBottom: 4,
  },
  lookSub: {
    fontSize: 12,
    color: 'rgba(58, 37, 78, 0.7)',
  },
  textActive: {
    color: '#7A4FB7', // brand-primary
  },
  footer: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(195, 177, 225, 0.3)',
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  scoreLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3A254E',
  },
  scoreValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#D8B36A', // brand-gold
  },
  progressContainer: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(58, 37, 78, 0.05)',
    overflow: 'hidden',
    marginBottom: 24,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#D8B36A', // brand-gold
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(216, 179, 106, 0.4)', // gold border
    backgroundColor: 'rgba(216, 179, 106, 0.05)',
  },
  resetText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D8B36A',
  }
});
