import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MOST_LIKELY_DATA } from '../../data/questions';
import { COLORS } from '../../constants/theme';
import { PrimaryButton } from '../../components/SharedComponents';

export default function MostLikelyTo({ category, onExit }) {
  const [text, setText] = useState("Tap Next to Start!");
  const deck = MOST_LIKELY_DATA[category] || MOST_LIKELY_DATA.FUNNY;

  const nextCard = () => {
    const random = deck[Math.floor(Math.random() * deck.length)];
    setText(random);
  };

  return (
    <View style={[styles.container, { backgroundColor: COLORS.most }]}>
      <Text style={styles.title}>Most Likely To...</Text>
      <View style={styles.card}><Text style={styles.cardText}>{text}</Text></View>
      <PrimaryButton title="Next Card" onPress={nextCard} />
      <TouchableOpacity style={styles.exitBtn} onPress={onExit}><Text style={styles.exitText}>Exit Game</Text></TouchableOpacity>
    </View>
  );
}

// Reuse styles or import from a shared style file
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.white, marginBottom: 30 },
  card: { width: '90%', minHeight: 200, backgroundColor: COLORS.white, borderRadius: 25, alignItems: 'center', justifyContent: 'center', padding: 30, marginBottom: 30, elevation: 10 },
  cardText: { fontSize: 22, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
  exitBtn: { marginTop: 30 },
  exitText: { color: COLORS.exit, fontWeight: 'bold', fontSize: 16 }
});