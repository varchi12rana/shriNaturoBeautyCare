import React, { useRef, useState } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity, FlatList } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { BookPages } from './BookPages';
import Animated, { useAnimatedScrollHandler, useSharedValue, useAnimatedStyle, interpolate, Extrapolation } from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const SLIDER_WIDTH = Math.min(width - 40, 900);
const SLIDER_HEIGHT = (SLIDER_WIDTH * 3) / 4;

export function TailoringBook() {
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useSharedValue(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const slideNext = () => {
    if (currentIndex < BookPages.length - 1) {
      const nextIndex = currentIndex + 1;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    }
  };

  const slidePrev = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      flatListRef.current?.scrollToIndex({ index: prevIndex, animated: true });
      setCurrentIndex(prevIndex);
    }
  };

  const renderItem = ({ item, index }: { item: React.ReactNode, index: number }) => {
    return (
      <AnimatedPage index={index} scrollX={scrollX}>
        {item}
      </AnimatedPage>
    );
  };

  return (
    <View style={styles.container}>
      {/* Slider Viewport */}
      <View style={styles.sliderViewport}>
        <Animated.FlatList
          ref={flatListRef as any}
          data={BookPages}
          keyExtractor={(_, idx) => idx.toString()}
          renderItem={renderItem}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={scrollHandler}
          scrollEventThrottle={16}
          onMomentumScrollEnd={(event) => {
            const index = Math.round(event.nativeEvent.contentOffset.x / SLIDER_WIDTH);
            setCurrentIndex(index);
          }}
          style={styles.flatList}
        />
      </View>

      {/* Custom Navigation */}
      {currentIndex > 0 && (
        <TouchableOpacity style={[styles.navButton, styles.navButtonLeft]} onPress={slidePrev}>
          <ChevronLeft size={28} color="#B79EDB" />
        </TouchableOpacity>
      )}

      {currentIndex < BookPages.length - 1 && (
        <TouchableOpacity style={[styles.navButton, styles.navButtonRight]} onPress={slideNext}>
          <ChevronRight size={28} color="#B79EDB" />
        </TouchableOpacity>
      )}

      {/* Pagination Dots */}
      <View style={styles.paginationContainer}>
        {BookPages.map((_, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => {
              flatListRef.current?.scrollToIndex({ index: idx, animated: true });
              setCurrentIndex(idx);
            }}
            style={[
              styles.dot,
              idx === currentIndex ? styles.dotActive : styles.dotInactive
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const AnimatedPage = ({ children, index, scrollX }: { children: React.ReactNode, index: number, scrollX: Animated.SharedValue<number> }) => {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * SLIDER_WIDTH,
      index * SLIDER_WIDTH,
      (index + 1) * SLIDER_WIDTH,
    ];

    const scale = interpolate(
      scrollX.value,
      inputRange,
      [0.9, 1, 0.9],
      Extrapolation.CLAMP
    );

    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.5, 1, 0.5],
      Extrapolation.CLAMP
    );

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  return (
    <Animated.View style={[{ width: SLIDER_WIDTH, height: SLIDER_HEIGHT }, animatedStyle]}>
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: SLIDER_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 40,
  },
  sliderViewport: {
    width: SLIDER_WIDTH,
    height: SLIDER_HEIGHT,
    overflow: 'hidden',
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#EADFCF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.15,
    shadowRadius: 50,
    elevation: 10,
  },
  flatList: {
    width: SLIDER_WIDTH,
    height: SLIDER_HEIGHT,
  },
  navButton: {
    position: 'absolute',
    top: '50%',
    width: 56,
    height: 56,
    marginTop: -28,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#C8A45D',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 50,
  },
  navButtonLeft: {
    left: -20,
  },
  navButtonRight: {
    right: -20,
  },
  paginationContainer: {
    position: 'absolute',
    bottom: -40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 8,
    width: '100%',
  },
  dot: {
    height: 12,
    borderRadius: 6,
  },
  dotActive: {
    width: 32,
    backgroundColor: '#C8A45D',
  },
  dotInactive: {
    width: 12,
    backgroundColor: '#EADFCF',
  }
});
