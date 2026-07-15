import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { ToolPanel } from './ToolPanel';
import { ModelCanvas } from './ModelCanvas';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export const MakeupGame = () => {
  return (
    <GestureHandlerRootView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          {/* Top/Center: Canvas */}
          <View style={styles.canvasContainer}>
            <ModelCanvas />
          </View>
          
          {/* Bottom: Tools */}
          <View style={styles.toolContainer}>
            <ToolPanel />
          </View>
        </View>
      </ScrollView>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F6', // brand-cream
  },
  scrollContent: {
    padding: 16,
    paddingTop: 48,
    paddingBottom: 48,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: 'rgba(255, 255, 255, 0.7)', // glass-panel
    borderRadius: 32,
    padding: 24,
    shadowColor: '#3A1F44', // brand-text shadow
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 32,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(195, 177, 225, 0.3)', // glass-panel border
    flexDirection: 'column',
    gap: 32,
    overflow: 'hidden',
  },
  canvasContainer: {
    width: '100%',
    alignItems: 'center',
  },
  toolContainer: {
    width: '100%',
  }
});
