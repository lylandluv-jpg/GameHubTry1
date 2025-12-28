// src/screens/GameHub.js
import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  ImageBackground,
  Dimensions 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES } from '../constants/theme'; // Assuming these exist in your theme file

const { width } = Dimensions.get('window');

const games = [
  {
    id: '1',
    title: 'Never Have I Ever',
    screen: 'NeverHaveIEver',
    color: '#FF6B6B', // Red/Coral
    description: 'Reveal secrets and spicy stories!'
  },
  {
    id: '2',
    title: 'Most Likely To',
    screen: 'MostLikelyTo',
    color: '#4ECDC4', // Teal
    description: 'Who is the wildest of them all?'
  },
  {
    id: '3',
    title: 'Truth or Dare',
    screen: 'TruthOrDare',
    color: '#FFE66D', // Yellow
    description: 'Spin the bottle, face the truth.'
  },
];

const GameHub = () => {
  const navigation = useNavigation();

  const renderGameCard = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: item.color }]}
      onPress={() => navigation.navigate(item.screen)}
      activeOpacity={0.9}
    >
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardDescription}>{item.description}</Text>
        <View style={styles.playButton}>
            <Text style={styles.playText}>PLAY NOW</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Party Games</Text>
        <Text style={styles.headerSubtitle}>Select a game to start the party!</Text>
      </View>

      <FlatList
        data={games}
        keyExtractor={item => item.id}
        renderItem={renderGameCard}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A', // Dark background
    paddingTop: 50,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#CCCCCC',
    marginTop: 5,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    height: 160,
    borderRadius: 20,
    marginBottom: 20,
    padding: 20,
    justifyContent: 'center',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 10
  },
  cardDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 5,
  },
  playButton: {
      backgroundColor: 'rgba(255,255,255,0.2)',
      paddingVertical: 8,
      paddingHorizontal: 15,
      borderRadius: 20,
      alignSelf: 'flex-start',
      marginTop: 15
  },
  playText: {
      color: '#FFF',
      fontWeight: 'bold',
      fontSize: 12
  }
});

export default GameHub;