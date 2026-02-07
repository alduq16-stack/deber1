import { StyleSheet, Text, View, TextInput, Image, TouchableOpacity, Alert, ScrollView, Vibration } from 'react-native'
import { useState } from 'react'
import React from 'react'
//Crear un progrmaa que calcule el precio y descuento de un boleto de avion
// el programa necesita la edad del pasajero  y precio del boleto
// si ale edad> 65 el boleto ceusta la mitad
// si ale dad < 18 y el boleto cuesta mas de 100 dolares se aplica un descuento de 15%

export default function CalcularScreem() {
    const [edad, setEdad] = useState()
    const [precio, setPrecio] = useState(0)
    function calcularDescuento()
    {
        Vibration.vibrate([1000,4000,1000]);
        let precioFinal = precio
        if(edad > 65)
            precioFinal = precio * 0.5
        else if(edad < 18 && precio >100)
            precioFinal = precio - (precio*0.15)
        Alert.alert(`El precio final es de : ${precioFinal}`);
        limpiar()
    }
    function limpiar()
    {
        setEdad("")
        setPrecio("")
    }
    return (
        <ScrollView
            contentContainerStyle={{
                flexGrow: 1,
                justifyContent: 'center',
            }}
            keyboardShouldPersistTaps="handled"
        >
            <View style={styles.container}>
                <Text style={styles.titulo}>Calcular Descuento</Text>
                <Image 
                    source = {require('../assets/images/airplane.png')} 
                    style={styles.img}
                />
                <Text style={{fontSize:30}}>  {edad} </Text>
                <Text style={styles.texto}>Ingrese la edad del pasajero</Text>

                <TextInput style={styles.input} 
                        placeholder='Digite su edad' 
                        keyboardType='numeric'
                        value={edad}
                        onChangeText={(texto) => setEdad(texto) }
                />
                <Text style={styles.texto}> Ingrese el precio del boleto </Text>
                <TextInput style={ [styles.input, styles.inputdos] } 
                        placeholder='Digite el balor del boleto' 
                        keyboardType='numeric'
                        value={precio}
                        onChangeText={(texto) => setPrecio(+texto)}
                />
                <TouchableOpacity style={styles.button} onPress={calcularDescuento} >
                    <Text style={styles.buttonText}>Calcular</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ece0e0',
        alignItems: 'center',
        justifyContent: 'center',
    },
    input:{
        width: '80%',   
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginTop: 10,
        paddingLeft: 10,
        backgroundColor: '#1ee939'
    },
    img:{
        width: 150,
        height: 150,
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
    texto:{
        color: '#121e50',
        marginTop: 10
    },
    titulo:{
        fontWeight: 'bold',
        fontSize: 30,

    },
    inputdos:{
        backgroundColor: '#1ee939'
        
    }


})