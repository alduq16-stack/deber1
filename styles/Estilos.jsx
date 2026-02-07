import { StyleSheet} from 'react-native'
export const estilosGlobales = StyleSheet.create({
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
        backgroundColor: '#1a9b16',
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
        marginTop: 20
    },
    titulo:{
        fontWeight: 'bold',
        fontSize: 30,

    },
    inputdos:{
        backgroundColor: '#1ee939'
        
    },
    lista:{
        backgroundColor: '#a18cd1',
        mergin: 5,
        height: 60,
        borderRadius: 20,
        padding:10
    }

})