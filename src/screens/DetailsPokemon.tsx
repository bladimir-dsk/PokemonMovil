import { Image, StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRoute } from '@react-navigation/native'
import { useDetailsPokemon } from '../hooks/useDetailsPokemon'
import colors from '../theme/colors'
import { LinearGradient } from 'expo-linear-gradient'

const typeColors: { [key: string]: string } = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};

const DetailsPokemon = () => {
  const { params } = useRoute<any>();
  const { name } = params;
  const { data, isLoading, error } = useDetailsPokemon(name);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loadingText}>Cargando...</Text>
      </SafeAreaView>
    );
  }

  if (error || !data) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Error al cargar el Pokémon</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
      {data.types.map((t: any) => (
         <LinearGradient
         key={t.type.name}
                  colors={['transparent', typeColors[t.type.name]]}
                  style={styles.gradient}
                />
        ))}
        <View style={styles.header}>
          <Text style={styles.pokemonName}>{data.name.toUpperCase()}</Text>
        </View>

        <Image
          source={{ uri: data.sprites.other['official-artwork'].front_default || data.sprites.front_default }}
          style={styles.image}
        />

        <View style={styles.section}>
          <Text style={styles.subtitle}>Tipos</Text>
          <View style={styles.typesContainer}>
            {data.types.map((t: any) => (
              <View
                key={t.type.name}
                style={[
                  styles.typeTag,
                  { backgroundColor: typeColors[t.type.name] || colors.primary }
                ]}
              >
                <Text style={styles.typeText}>{t.type.name}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.subtitle}>Información</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Altura:</Text>
            <Text style={styles.infoValue}>{(data.height / 10).toFixed(1)} m</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Peso:</Text>
            <Text style={styles.infoValue}>{(data.weight / 10).toFixed(1)} kg</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.subtitle}>Estadísticas</Text>
          {data.stats.map((s: any) => {
            const statNames: { [key: string]: string } = {
              hp: 'PS',
              attack: 'Ataque',
              defense: 'Defensa',
              'special-attack': 'Ataque Especial',
              'special-defense': 'Defensa Especial',
              speed: 'Velocidad'
            };
            
            return (
              <View key={s.stat.name} style={styles.statRow}>
                <Text style={styles.statLabel}>
                  {statNames[s.stat.name] || s.stat.name}:
                </Text>
                <Text style={styles.statValue}>{s.base_stat}</Text>
              </View>
            );
          })}
        </View>

        {data.abilities && data.abilities.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.subtitle}>Habilidades</Text>
            {data.abilities.map((a: any) => (
              <Text key={a.ability.name} style={styles.abilityText}>
                • {a.ability.name.replace('-', ' ')}
                {a.is_hidden && ' (Oculta)'}
              </Text>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetailsPokemon;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  gradient: {
    position: 'absolute', 
    left: 0,
    right: 0,
    bottom: 0,
    height: '75%', 
  },
  loadingText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
    color: '#666',
  },
  errorText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
    color: colors.red,
  },
  header: {
    backgroundColor: colors.white,
    padding: 20,
    alignItems: 'center',
   
  },
  pokemonName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.black,
    textTransform: 'capitalize',
  },
  image: {
    width: 250,
    height: 250,
    alignSelf: 'center',
    marginVertical: 20,
  },
  section: {
    backgroundColor: colors.white,
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 15,
    borderRadius: 10,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  typesContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  typeTag: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 15,
  },
  typeText: {
    color: colors.white,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statLabel: {
    fontSize: 15,
    color: '#666',
  },
  statValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  abilityText: {
    fontSize: 15,
    color: '#666',
    paddingVertical: 4,
    textTransform: 'capitalize',
  },
});