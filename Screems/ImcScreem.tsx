import { StyleSheet, View, Text, Image, TextInput, TouchableOpacity, Alert, ScrollView, Vibration} from 'react-native'
import { useState } from 'react'
import React from 'react'
export default function ImcScreem() {
    const [altura, setAltura] = useState(0)
    const [peso, setPeso] = useState(0)
    function calcularImc() {    
        let imc = peso / (altura * altura);

        if( imc < 18.5 )
        {
            Vibration.vibrate();
            Alert.alert(`Bajo peso su IMC: ${imc}`);
        }
        else if (imc > 24.9)
        {
            Vibration.vibrate();
            Alert.alert(`Sobrepeso su IMC: ${imc}`);
        }
        else
        {
            Vibration.vibrate();
            Alert.alert(`Peso normal su IMC: ${imc}`);
        }
    }
    return (
        <ScrollView
            contentContainerStyle={{
                flexGrow: 1,
                justifyContent: 'center',
                padding: 20,
            }}
            keyboardShouldPersistTaps="handled"
        >
        <View style={styles.container}>
            <Text>ImcScreem principal</Text>
            <Image 
                source = {require('../assets/images/balance.png')} 
                style={styles.img}
            />
            <TextInput style={styles.input} 
                placeholder='Digite sua altura em metros' 
                keyboardType='numeric'
                onChangeText={(texto)=> setAltura(+texto)}
            />

            <TextInput 
                style={styles.input} 
                placeholder='Digite seu peso em kg' 
                keyboardType='numeric' 
                onChange={ (texto) => setPeso(+texto) }
            />
          

            <TouchableOpacity style={styles.button} onPress={calcularImc}>
                <Text style={styles.buttonText}>Calcular</Text>
            </TouchableOpacity>
        </View>
         </ScrollView>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    width: 200,
    height: 200,
  },
  input:{
    width: '80%',   
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginTop: 10,
    paddingLeft: 10,
  },
    button: {
        marginTop: 20,
        backgroundColor: '#12720f',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4, // sombra Android
        shadowColor: '#000', // sombra iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },

});