import { StyleSheet, Text, View, ActivityIndicator, FlatList } from 'react-native'
import React from 'react'
import SearchBar from '../components/inputs/SearchBar'
import { SafeAreaView } from 'react-native-safe-area-context'
import colors from '../theme/colors'
import PokemonCard from '../components/cards/PokemonCard'
import { LinearGradient } from 'expo-linear-gradient'
import { useDebounceSearch } from '../hooks/useDebounceSearch'
import { useNavigation } from '@react-navigation/native'
import { usePokemon } from '../hooks/usePokemon'


const HomeScreen = () => {
    const [search, setSearch] = React.useState<string>('');
    const debouncedSearch = useDebounceSearch(search);
    const navigation = useNavigation<any>();
    const {data, fetchNextPage, hasNextPage, isFetchingNextPage, refetch, status} = usePokemon();

    const pokemon = data?.pages.flatMap(page => page.results) || [];

    const filteredPokemon = debouncedSearch ? pokemon.filter((p: any) => 
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())) : pokemon;

    if(status === 'pending') {
        return (
            <SafeAreaView style={styles.container}>
                <ActivityIndicator size="large" />
            </SafeAreaView>
        )
    }
    if(status === 'error') {
        return (
            <SafeAreaView style={styles.containerError}>
                <Text style={styles.errorText}>Error al cargar</Text>
            </SafeAreaView>
        )
    }
  return (
    <SafeAreaView style={styles.container}>
        <LinearGradient
                  colors={['transparent', colors.primary]}
                  style={styles.gradient}
                />
        <SearchBar value={search} onChangeText={setSearch} />
      
      <FlatList
        data={filteredPokemon}
        renderItem={({ item }) => (
          <PokemonCard
            name={item.name.toUpperCase()}
            onPress={() => navigation.navigate('Pokemon', { name: item.name })}
            sprite={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${item.url.split('/')[6]}.png`}
          />
        )}
        keyExtractor={item => item.name}
        onEndReached={() => hasNextPage && fetchNextPage()}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => (
          <ActivityIndicator
            size="small"
            color={colors.primary}
            animating={isFetchingNextPage}
          />
        )}
      />

    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        padding: 15,
    },
    containerError: {
        flex: 1,
        backgroundColor: colors.white,
        padding: 15,
        justifyContent: 'center',
    },
    gradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '75%',
      },
      errorText: {
        fontSize: 28,
        textAlign: 'center',
        marginTop: 50,
        color: colors.red,
      },
})