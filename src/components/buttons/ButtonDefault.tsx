import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import colors from '../../theme/colors';

interface ButtonDefaultProps {
    title: string;
    onPress: () => void;
}

const ButtonDefault = ({ title, onPress }: ButtonDefaultProps) => {
  return (
    
    <TouchableOpacity onPress={onPress} style={styles.button}>
        <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
   
  )
}

export default ButtonDefault

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.blue,
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
    },
    text: {
        color: colors.white,
        fontSize: 16,
        fontWeight: 'bold',
    }
})