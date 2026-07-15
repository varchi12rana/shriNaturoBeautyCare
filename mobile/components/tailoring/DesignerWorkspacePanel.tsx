import React from 'react';
import { View, Text, StyleSheet, Dimensions, FlatList } from 'react-native';
import { Ruler } from 'lucide-react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const modules = [
  'Basic Stitching', 'Hand Sewing', 'Machine Operation', 'Measurements', 
  'Fabric Knowledge', 'Pattern Making', 'Blouse Cutting', 'Salwar Suit', 
  'Kurti', 'Lehenga', 'Kids Wear', 'Gowns', 'Western Dresses', 
  'Designer Wear', 'Alteration', 'Finishing', 'Embroidery Basics', 
  'Boutique Setup', 'Fashion Designing Basics'
];

export function DesignerWorkspacePanel() {
  return (
    <View style={styles.container}>
      {/* Decorative Lights */}
      <View style={styles.lightOverlay} />

      <View style={styles.content}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Detailed Services</Text>
          <Text style={styles.headerSubtitle}>COURSE MODULES & SYLLABUS</Text>
        </View>

        <View style={styles.grid}>
          {modules.map((mod, idx) => (
            <Animated.View 
              key={idx}
              entering={FadeInUp.delay((idx % 8) * 50).springify()}
              style={styles.card}
            >
              <View style={styles.iconContainer}>
                <Ruler size={16} color="#B79EDB" />
              </View>
              <Text style={styles.cardText}>{mod}</Text>
            </Animated.View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#FFFDF8',
    borderTopWidth: 4,
    borderTopColor: '#C8A45D',
    paddingVertical: 64,
    paddingHorizontal: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  lightOverlay: {
    position: 'absolute',
    top: '25%',
    left: '25%',
    width: 200,
    height: 200,
    backgroundColor: '#B79EDB',
    borderRadius: 100,
    opacity: 0.1,
  },
  content: {
    maxWidth: 1200,
    width: '100%',
    alignSelf: 'center',
    zIndex: 10,
  },
  headerContainer: {
    marginBottom: 40,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(200, 164, 93, 0.3)',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontFamily: 'serif',
    color: '#C8A45D',
    marginBottom: 8,
  },
  headerSubtitle: {
    color: '#B79EDB',
    fontSize: 12,
    letterSpacing: 2,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'center',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F8F4EC',
    borderWidth: 1,
    borderColor: '#EADFCF',
    width: width > 768 ? '23%' : width > 480 ? '47%' : '100%',
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(183, 158, 219, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: {
    color: '#374151', // gray-700
    fontWeight: '500',
    flex: 1,
  }
});
