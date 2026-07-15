import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { useMakeupStore } from '@/store/useMakeupStore';
import { MoveHorizontal } from 'lucide-react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  runOnJS
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const { width: screenWidth } = Dimensions.get('window');
const CANVAS_MAX_WIDTH = Math.min(screenWidth - 48, 400); // with padding
const CANVAS_HEIGHT = CANVAS_MAX_WIDTH * (4 / 3); // 3:4 aspect ratio

export const ModelCanvas = () => {
  const { activeLook } = useMakeupStore();
  
  // Shared value for slider position (0 to 1)
  const sliderPosition = useSharedValue(0.5);

  const getActiveImage = () => {
    switch (activeLook) {
      case 'natural': return require('@/assets/images/model-face-natural.png');
      case 'bridal': return require('@/assets/images/model-face-bridal.png');
      case 'indian': return require('@/assets/images/model-face-indian.png');
      case 'party': return require('@/assets/images/model-face-party.png');
      case 'glam': return require('@/assets/images/model-face-glam.png');
      case 'luxury': return require('@/assets/images/model-face-luxury.png');
      default: return null;
    }
  };

  const activeImage = getActiveImage();

  const panGesture = Gesture.Pan()
    .onChange((event) => {
      // event.x is the position relative to the container
      const newPos = Math.max(0, Math.min(1, event.x / CANVAS_MAX_WIDTH));
      sliderPosition.value = newPos;
    });

  const animatedMaskStyle = useAnimatedStyle(() => {
    return {
      width: CANVAS_MAX_WIDTH * sliderPosition.value,
    };
  });

  const animatedThumbStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: CANVAS_MAX_WIDTH * sliderPosition.value - 16 }], // 16 is half the thumb width
    };
  });

  return (
    <View style={styles.container}>
      {/* Base "Before" Image */}
      <Image 
        source={require('@/assets/images/model-face.png')} 
        style={styles.baseImage}
        contentFit="cover"
      />

      {/* Crossfade Image Stack wrapped in overflow-hidden for Slider */}
      {activeImage && (
        <Animated.View style={[styles.maskContainer, animatedMaskStyle]}>
          <Image 
            source={activeImage}
            style={styles.afterImage}
            contentFit="cover"
          />
        </Animated.View>
      )}

      {/* Before / After Labels */}
      {activeLook && (
        <>
          <View style={[styles.label, styles.labelBefore]}>
            <Text style={styles.labelTextBefore}>Before</Text>
          </View>
          <View style={[styles.label, styles.labelAfter]}>
            <Text style={styles.labelTextAfter}>After</Text>
          </View>
        </>
      )}

      {/* Interactive Slider Input */}
      {activeLook && (
        <GestureDetector gesture={panGesture}>
          <Animated.View style={styles.gestureHandlerArea}>
            <Animated.View style={[styles.sliderLine, animatedThumbStyle]}>
              <View style={styles.sliderThumb}>
                <MoveHorizontal size={16} color="#D4AF37" />
              </View>
            </Animated.View>
          </Animated.View>
        </GestureDetector>
      )}
      
      {/* Helper text on start */}
      {!activeLook && (
        <View style={styles.helperContainer}>
          <View style={styles.helperPill}>
            <Text style={styles.helperText}>Select a Beauty Look to Begin</Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CANVAS_MAX_WIDTH,
    height: CANVAS_HEIGHT,
    borderRadius: 40,
    overflow: 'hidden',
    backgroundColor: '#FFF9F6', 
    borderWidth: 8,
    borderColor: 'rgba(195, 177, 225, 0.4)', // border-brand-lilac/40
    position: 'relative',
    alignSelf: 'center',
    shadowColor: '#3A254E',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 8,
  },
  baseImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  maskContainer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    overflow: 'hidden',
    zIndex: 10,
  },
  afterImage: {
    width: CANVAS_MAX_WIDTH,
    height: CANVAS_HEIGHT,
  },
  label: {
    position: 'absolute',
    bottom: 24,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    zIndex: 30,
  },
  labelBefore: {
    left: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  labelAfter: {
    right: 24,
    backgroundColor: 'rgba(122, 79, 183, 0.9)', // brand-primary/90
  },
  labelTextBefore: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3A254E', // brand-text
    letterSpacing: 0.5,
  },
  labelTextAfter: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  gestureHandlerArea: {
    position: 'absolute',
    inset: 0,
    zIndex: 40,
    width: '100%',
    height: '100%',
  },
  sliderLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
    zIndex: 30,
  },
  sliderThumb: {
    position: 'absolute',
    top: '50%',
    left: 1,
    transform: [{ translateX: -16 }, { translateY: -16 }],
    width: 32,
    height: 32,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3A254E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  helperContainer: {
    position: 'absolute',
    top: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  helperPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 30,
    shadowColor: '#3A254E',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(122, 79, 183, 0.2)', // brand-primary/20
  },
  helperText: {
    color: '#3A254E', // brand-text
    fontWeight: '700',
    fontSize: 14,
  }
});
