import { StyleSheet, Text, View, Alert, Vibration, TextInput, TouchableOpacity } from 'react-native'
import { useState } from 'react'
import React from 'react'

export default function TemperaturaScreem() {
    const[celsius, setCelsius] = useState('');
    function calcularImc()
    {
        let f = (parseFloat(celsius) * 9/5) + 32;
        Vibration.vibrate([1000,1000,1000]);
        Alert.alert(`${celsius} C° son ${f.toFixed(2)} F°`);
    }
    function calcularFarenheit()
    {
        let c = (parseFloat(celsius) - 32) * 5/9;   
        Vibration.vibrate([1000,1000,1000]);
        Alert.alert(`${celsius} F° son ${c.toFixed(2)} C°`);
    }
    return (
        <View style={styles.container}>
            <Text>Temperatura C° a F°</Text>
            <TextInput 
                style={styles.input} 
                placeholder='Digite a temperatura em C°' 
                keyboardType='numeric'
                onChangeText={(text) => setCelsius(text)}
            />
            <TouchableOpacity style={styles.button} onPress={calcularImc}>
                <Text style={styles.buttonText}>Calcular</Text>
            </TouchableOpacity>

            <Text>Temperatura F° a C°</Text>
            <TextInput 
                style={styles.input} 
                placeholder='Digite a temperatura em F°' 
                keyboardType='numeric'
                onChangeText={(text) => setCelsius(text)}
            />
            <TouchableOpacity style={styles.button} onPress={calcularFarenheit}>
                <Text style={styles.buttonText}>Calcular</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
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
        elevation: 4, 
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        marginBottom: 20,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
})