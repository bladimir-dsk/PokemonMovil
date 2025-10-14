import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useFavoritesStore } from '../../store/useStoreFavorite';
import ButtonDefault from '../buttons/ButtonDefault';
import colors from '../../theme/colors';
interface PokemonCardProps {
    name: string;
    onPress: () => void;
    sprite: string;
}
const PokemonCard = ({ name, onPress, sprite }: PokemonCardProps) => {
    const { toggleFavorite, isFavorite } = useFavoritesStore();
    
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
    <Image source={{ uri: sprite }} style={styles.image} />
    <View style={styles.info}>
      <Text style={styles.name}>{name}</Text>
      <TouchableOpacity onPress={() => toggleFavorite(name)}>
        <Text style={styles.start}>
          {isFavorite(name) ? '⭐' : '☆'}
        </Text>
      </TouchableOpacity>
    </View>
  </TouchableOpacity>
  )
}

export default PokemonCard

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        backgroundColor: colors.secondary,
        borderRadius: 10,
        marginBottom: 10,
        elevation: 2,
        shadowColor: colors.primary,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    image: {
        width: 60,
        height: 60,
        marginRight: 10,
    },
    info: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        textTransform: 'capitalize',
    },
    start: {
        fontSize: 18,
        color: colors.primary,
        marginRight: 10,
    }
})