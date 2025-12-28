import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NEVER_DATA } from '../../data/questions';
import { COLORS } from '../../constants/theme';
import { PrimaryButton } from '../../components/SharedComponents';

export default function NeverHaveIEver({ category, onExit }) {
  const [text, setText] = useState("Tap Next to Start!");
  const deck = NEVER_DATA[category] || NEVER_DATA.FUNNY;

  const nextCard = () => {
    const random = deck[Math.floor(Math.random() * deck.length)];
    setText(random);
  };

  return (
    <View style={[styles.container, { backgroundColor: COLORS.never }]}>
      <Text style={styles.title}>Never Have I Ever...</Text>
      <View style={styles.card}><Text style={styles.cardText}>{text}</Text></View>
      
      <PrimaryButton title="Next Card" onPress={nextCard} />
      
      <TouchableOpacity style={styles.exitBtn} onPress={onExit}>
        <Text style={styles.exitText}>Exit Game</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.white, marginBottom: 30 },
  card: { width: '90%', minHeight: 200, backgroundColor: COLORS.white, borderRadius: 25, alignItems: 'center', justifyContent: 'center', padding: 30, marginBottom: 30, elevation: 10 },
  cardText: { fontSize: 22, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
  exitBtn: { marginTop: 30 },
  exitText: { color: COLORS.exit, fontWeight: 'bold', fontSize: 16 }
});