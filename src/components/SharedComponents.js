import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

// 1. Main Action Button
export const PrimaryButton = ({ title, onPress, color = COLORS.primary, style }) => (
  <TouchableOpacity style={[styles.pBtn, { backgroundColor: color }, style]} onPress={onPress}>
    <Text style={styles.pBtnText}>{title}</Text>
  </TouchableOpacity>
);

// 2. Game Card on the Hub
export const GameMenuCard = ({ title, desc, emoji, color, onPress }) => (
  <TouchableOpacity style={[styles.card, { backgroundColor: color }]} onPress={onPress}>
    <Text style={styles.cardEmoji}>{emoji}</Text>
    <View>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDesc}>{desc}</Text>
    </View>
  </TouchableOpacity>
);

// 3. Category Select Button
export const CategoryButton = ({ title, emoji, color, onPress }) => (
  <TouchableOpacity style={[styles.catBtn, { backgroundColor: color }]} onPress={onPress}>
    <Text style={styles.catEmoji}>{emoji}</Text>
    <Text style={styles.catText}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  pBtn: { paddingVertical: 15, paddingHorizontal: 40, borderRadius: 50, elevation: 5, alignItems: 'center' },
  pBtnText: { color: COLORS.white, fontWeight: 'bold', fontSize: 18 },
  
  card: { width: '100%', padding: 20, borderRadius: 20, marginBottom: 15, flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 5, elevation: 5 },
  cardEmoji: { fontSize: 40, marginRight: 20 },
  cardTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.white },
  cardDesc: { fontSize: 14, color: 'rgba(255,255,255,0.9)' },

  catBtn: { width: '100%', padding: 20, borderRadius: 15, marginBottom: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  catEmoji: { fontSize: 24, marginRight: 10 },
  catText: { fontSize: 20, fontWeight: 'bold', color: COLORS.white },
});