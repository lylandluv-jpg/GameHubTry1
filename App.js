import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { COLORS } from './src/constants/theme';

// Import Screens
import CategoryScreen from './src/screens/CategoryScreen';
import NeverHaveIEver from './src/screens/games/NeverHaveIEver';
import MostLikelyTo from './src/screens/games/MostLikelyTo';
import TruthOrDare from './src/screens/games/TruthOrDare';
import GameHub from './src/screens/GameHub';

export default function App() {
  const [gameMode, setGameMode] = useState(null); // 'NEVER', 'MOST', 'TOD', 'IMPOSTOR', 'WIZARDS', 'COMEDY', 'WEREWOLF', 'TWIT', 'BRAIN'
  const [category, setCategory] = useState(null); // 'FUNNY', 'DIRTY', 'DEEP'

  const reset = () => {
    setGameMode(null);
    setCategory(null);
  };

  // 1. GAME RENDERER
  if (gameMode && category) {
    switch (gameMode) {
      case 'NEVER': return <NeverHaveIEver category={category} onExit={reset} />;
      case 'MOST': return <MostLikelyTo category={category} onExit={reset} />;
      case 'TOD': return <TruthOrDare category={category} onExit={reset} />;
      default:
        console.log(`Game mode ${gameMode} not implemented yet`);
        reset();
        return <GameHub setGameMode={setGameMode} />;
    }
  }

  // 2. CATEGORY SELECTOR
  if (gameMode && !category) {
    let title = "";
    let color = "#333";
    if (gameMode === 'NEVER') { title = "Never Have I Ever"; color = COLORS.never; }
    if (gameMode === 'MOST') { title = "Most Likely To"; color = COLORS.most; }
    if (gameMode === 'TOD') { title = "Truth or Dare"; color = COLORS.tod; }
    if (gameMode === 'IMPOSTOR') { title = "Impostor"; color = COLORS.impostor; }
    if (gameMode === 'WIZARDS') { title = "Word Wizards"; color = COLORS.wordWizards; }
    if (gameMode === 'COMEDY') { title = "Comedy God"; color = COLORS.comedyGod; }
    if (gameMode === 'WEREWOLF') { title = "Werewolf"; color = COLORS.werewolf; }
    if (gameMode === 'TWIT') { title = "Twit"; color = COLORS.twit; }
    if (gameMode === 'BRAIN') { title = "Explain Brain"; color = COLORS.explainBrain; }

    return <CategoryScreen gameTitle={title} baseColor={color} onSelect={setCategory} onBack={() => setGameMode(null)} />;
  }

  // 3. MAIN HUB
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <GameHub setGameMode={setGameMode} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
});