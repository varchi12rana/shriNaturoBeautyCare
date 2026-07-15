import React from 'react';
import { View, Image, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const SLIDER_WIDTH = Math.min(width - 40, 900);
const SLIDER_HEIGHT = (SLIDER_WIDTH * 3) / 4; // aspect ratio 4:3

const Page1_Cover = () => (
  <View style={styles.coverContainer}>
    <Image 
      source={require('@/assets/images/tailoring/user-cover.png')} 
      style={styles.coverImage} 
      resizeMode="cover"
    />
  </View>
);

const SketchSlide = ({ imageIndex, source }: { imageIndex: number, source: any }) => (
  <View style={styles.sketchContainer}>
    <Text style={styles.sketchTitle}>Sketch Collection</Text>
    <Text style={styles.sketchNumber}>{imageIndex < 10 ? `0${imageIndex}` : imageIndex}</Text>
    
    <View style={styles.imageWrapper}>
      <View style={styles.imageInnerBorder} />
      <Image 
        source={source} 
        style={styles.sketchImage} 
        resizeMode="contain"
      />
    </View>
  </View>
);

export const BookPages = [
  <Page1_Cover key="cover" />,
  <SketchSlide key="1" imageIndex={1} source={require('@/assets/images/tailoring/1.jpg')} />,
  <SketchSlide key="2" imageIndex={2} source={require('@/assets/images/tailoring/2.jpg')} />,
  <SketchSlide key="3" imageIndex={3} source={require('@/assets/images/tailoring/3.jpg')} />,
  <SketchSlide key="4" imageIndex={4} source={require('@/assets/images/tailoring/4.jpg')} />,
  <SketchSlide key="5" imageIndex={5} source={require('@/assets/images/tailoring/5.jpg')} />,
  <SketchSlide key="6" imageIndex={6} source={require('@/assets/images/tailoring/6.jpg')} />,
  <SketchSlide key="7" imageIndex={7} source={require('@/assets/images/tailoring/7.jpg')} />,
  <SketchSlide key="8" imageIndex={8} source={require('@/assets/images/tailoring/8.jpg')} />,
  <SketchSlide key="9" imageIndex={9} source={require('@/assets/images/tailoring/9.jpg')} />,
  <SketchSlide key="10" imageIndex={10} source={require('@/assets/images/tailoring/10.jpg')} />,
  <SketchSlide key="11" imageIndex={11} source={require('@/assets/images/tailoring/11.jpg')} />,
  <SketchSlide key="12" imageIndex={12} source={require('@/assets/images/tailoring/12.jpg')} />,
  <SketchSlide key="13" imageIndex={13} source={require('@/assets/images/tailoring/13.jpg')} />
];

const styles = StyleSheet.create({
  coverContainer: {
    width: SLIDER_WIDTH,
    height: SLIDER_HEIGHT,
    backgroundColor: '#F8F4EC',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  sketchContainer: {
    width: SLIDER_WIDTH,
    height: SLIDER_HEIGHT,
    backgroundColor: '#FFFDF8',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  sketchTitle: {
    position: 'absolute',
    top: 24,
    left: 24,
    color: '#B79EDB',
    fontFamily: 'serif',
    fontSize: 16,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  sketchNumber: {
    position: 'absolute',
    top: 24,
    right: 24,
    color: '#C8A45D',
    fontFamily: 'serif',
    fontSize: 16,
  },
  imageWrapper: {
    width: '100%',
    height: '70%',
    marginTop: 40,
    backgroundColor: '#fff',
    borderWidth: 4,
    borderColor: '#F8F4EC',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
    padding: 16,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageInnerBorder: {
    position: 'absolute',
    inset: 8,
    borderWidth: 1,
    borderColor: '#EADFCF',
    zIndex: 1,
  },
  sketchImage: {
    width: '100%',
    height: '100%',
    zIndex: 2,
  }
});
