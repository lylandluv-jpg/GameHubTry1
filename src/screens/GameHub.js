import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import { COLORS } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const games = [
    { id: 1, title: 'Impostor', players: '3-11', color: COLORS.impostor, image: require('../resource/1.jpg'), gameMode: 'IMPOSTOR' },
    { id: 2, title: 'Word Wizards', players: '4+', color: COLORS.wordWizards, image: require('../resource/1.jpg'), gameMode: 'WIZARDS' },
    { id: 3, title: 'Comedy God', players: '3-20', online: true, color: COLORS.comedyGod, image: require('../resource/1.jpg'), gameMode: 'COMEDY' },
    { id: 4, title: 'Werewolf', players: '6+', color: COLORS.werewolf, image: require('../resource/1.jpg'), gameMode: 'WEREWOLF' },
    { id: 5, title: 'Twit', players: '2-8', color: COLORS.twit, image: require('../resource/1.jpg'), gameMode: 'TWIT' },
    { id: 6, title: 'Explain Brain', players: '2-10', color: COLORS.explainBrain, image: require('../resource/1.jpg'), gameMode: 'BRAIN' },
];

const GameCard = ({ game, onPress }) => (
    <TouchableOpacity style={[styles.card, { backgroundColor: game.color }]} onPress={() => onPress(game.gameMode)}>
        <Image source={game.image} style={styles.cardImage} />
        <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{game.title}</Text>
            <View style={styles.cardFooter}>
                <Text style={styles.cardPlayers}>{game.players}</Text>
                {game.online && <Text style={styles.cardOnline}>Online</Text>}
            </View>
        </View>
    </TouchableOpacity>
);

const GameHub = ({ setGameMode }) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity>
                    <Ionicons name="settings-outline" size={24} color="white" />
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text style={styles.joinGame}>Join Game</Text>
                </TouchableOpacity>
            </View>
            <ScrollView>
                <View style={styles.gameList}>
                    {games.map(game => <GameCard key={game.id} game={game} onPress={setGameMode} />)}
                </View>
            </ScrollView>
            <View style={styles.footer}>
                <TouchableOpacity style={[styles.footerButton, styles.activeFooterButton]}>
                    <Text style={styles.footerButtonText}>Game Night</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerButton}>
                    <Text style={styles.footerButtonText}>Party</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerButton}>
                    <Text style={styles.footerButtonText}>Date</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
    },
    joinGame: {
        fontSize: 16,
        color: 'white',
        fontWeight: 'bold',
    },
    gameList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        padding: 10,
    },
    card: {
        width: '45%',
        height: 180,
        borderRadius: 20,
        marginBottom: 20,
        overflow: 'hidden',
    },
    cardImage: {
        width: '100%',
        height: '60%',
        resizeMode: 'cover',
        opacity: 0.5,
    },
    cardContent: {
        position: 'absolute',
        bottom: 10,
        left: 10,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
    },
    cardFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
    },
    cardPlayers: {
        fontSize: 12,
        color: 'white',
        backgroundColor: 'rgba(0,0,0,0.3)',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 10,
    },
    cardOnline: {
        fontSize: 12,
        color: 'white',
        backgroundColor: 'rgba(0,0,0,0.3)',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 10,
        marginLeft: 5,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 10,
        backgroundColor: '#1A1A1A',
        borderRadius: 30,
        marginHorizontal: 20,
        marginBottom: 20,
    },
    footerButton: {
        padding: 10,
    },
    activeFooterButton: {
        backgroundColor: '#FFC107',
        borderRadius: 20,
    },
    footerButtonText: {
        fontSize: 16,
        color: 'white',
        fontWeight: 'bold',
    },
});

export default GameHub;
