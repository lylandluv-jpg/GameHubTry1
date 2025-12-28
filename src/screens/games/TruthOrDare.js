import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TRUTH_DARE_DATA } from '../../data/questions';
import { COLORS } from '../../constants/theme';
import { PrimaryButton } from '../../components/SharedComponents';

export default function TruthOrDare({ category, onExit }) {
  const [text, setText] = useState("Pick Truth or Dare!");
  const [type, setType] = useState("?");
  const deck = TRUTH_DARE_DATA[category] || TRUTH_DARE_DATA.FUNNY;

  const pick = (isTruth) => {
    const pool = isTruth ? deck.TRUTHS : deck.DARES;
    setText(pool[Math.floor(Math.random() * pool.length)]);
    setType(isTruth ? "TRUTH" : "DARE");
  };

  return (
    <View style={[styles.container, { backgroundColor: COLORS.tod }]}>
      <Text style={styles.title}>Truth or Dare</Text>
      <View style={styles.card}>
        <Text style={styles.type}>{type}</Text>
        <Text style={styles.cardText}>{text}</Text>
      </View>
      
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <PrimaryButton title="Truth" onPress={() => pick(true)} color={COLORS.primary} />
        <PrimaryButton title="Dare" onPress={() => pick(false)} color={COLORS.danger} />
      </View>

      <TouchableOpacity style={styles.exitBtn} onPress={onExit}><Text style={styles.exitText}>Exit Game</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.white, marginBottom: 30 },
  card: { width: '90%', minHeight: 200, backgroundColor: COLORS.white, borderRadius: 25, alignItems: 'center', justifyContent: 'center', padding: 30, marginBottom: 30, elevation: 10 },
  type: { color: '#B2BEC3', fontWeight: 'bold', letterSpacing: 2, marginBottom: 10 },
  cardText: { fontSize: 22, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
  exitBtn: { marginTop: 30 },
  exitText: { color: COLORS.exit, fontWeight: 'bold', fontSize: 16 }
});