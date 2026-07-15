import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { LandingHero } from '@/components/LandingHero';
import { MakeupGame } from '@/components/MakeupGame/MakeupGame';
import { Footer } from '@/components/Footer';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} bounces={false}>
      <LandingHero />
      <MakeupGame />
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF5F5',
  },
});
