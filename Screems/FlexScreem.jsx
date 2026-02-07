import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'

export default function FlexScreem() {
  return (
   /*  */
    <View style={styles.container}>
        
        <View style = {styles.vistauno}>
            <Text>Parte uno</Text>
        </View>
        <View style = {styles.vistados}>  
            <Text>Parte dos</Text>
            <View style={{flex:1, backgroundColor:'#4e994c'}} >2.1</View>
            <View style={{flex:1, backgroundColor:'#8788d8'}} >2.2</View>
        </View>
    </View>

   
    
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        //backgroundColor: '#fff',
        //alignItems: 'center',
        //justifyContent: 'center',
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
    vistauno:{
        flex: 1,
        backgroundColor: '#f15a5a', 
        //alignItems: 'center',
        //justifyContent: 'center',
    },
    vistados:{
        flex: 3,
        backgroundColor: '#6347ca',
    }
})