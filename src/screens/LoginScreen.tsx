import { StyleSheet, Text, View, ImageBackground } from 'react-native'
import React from 'react'
import ButtonDefault from '../components/buttons/ButtonDefault'
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StackList } from '../navigation/AppNavigator';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../theme/colors';

type LoginProp = NativeStackNavigationProp<StackList, 'Login'>

const LoginScreen = () => {
    const navigation = useNavigation<LoginProp>();
  return (
    <View style={styles.container}>
       <ImageBackground style={styles.image} source={require('../../assets/mini.jpg')}>
        <LinearGradient
          colors={['transparent', colors.primary]}
          style={styles.gradient}
        />
        <View style={styles.containerItem}>
          <Text style={styles.title}>Bienvenido</Text>
          <View style={styles.containerButton}>
            <ButtonDefault title="Entrar" onPress={() => navigation.navigate('Home')} />
          </View>
        </View>
      </ImageBackground>
    </View>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'transparent',
    },
    containerItem: {
      flex: 1,
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginTop: '50%',
    },
    gradient: {
      position: 'absolute', 
      left: 0,
      right: 0,
      bottom: 0,
      height: '75%', 
    },
    image: {
      flex: 1,
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    title: {
      textAlign: 'center',
      fontSize: 60,
      color: colors.white,
      fontWeight: 'bold',
    },
    containerButton: {
      flexDirection: 'column', 
      justifyContent: 'flex-end', 
      marginTop: 20, 
      padding: 10,
      width: '80%',
      backgroundColor: 'transparent',
      flex: 0.6
    }
  });