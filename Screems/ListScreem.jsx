import { FlatList, StatusBar, StyleSheet, Text, View, TouchableOpacity  } from 'react-native'
import React from 'react'
import { estilosGlobales } from '../styles/Estilos'

export default function ListScreem() {
    let videojuegos = [
    "The Legend of Zelda: Breath of the Wild",
    "God of War",
    "Minecraft",
    "Grand Theft Auto V",
    "Red Dead Redemption 2",
    "The Witcher 3",
    "Fortnite",
    "Call of Duty: Modern Warfare",
    "FIFA 23",
    "Among Us",
    "Super Mario Odyssey",
    "Elden Ring",
    "Resident Evil 4",
    "Halo Infinite",
    "Assassin's Creed Valhalla",
    "League of Legends",
    "Valorant",
    "Apex Legends",
    "Overwatch 2",
    "Cyberpunk 2077",
    "Dark Souls III",
    "Horizon Zero Dawn",
    "Final Fantasy VII Remake",
    "Pokémon Scarlet",
    "Pokémon Violet",
    "Metal Gear Solid V",
    "Skyrim",
    "Fall Guys",
    "Rocket League",
    "Mortal Kombat 11"
    ];
    return (
        <View style={estilosGlobales.container}>
            <Text>Lista Screem</Text>
            <FlatList 
                data={videojuegos}
                renderItem={ ( {item} )=>
                    <TouchableOpacity style={estilosGlobales.button} >
                        <Text style={estilosGlobales.buttonText}>{item}</Text>
                    </TouchableOpacity>
                    
                }
            />
        </View>
    )
}

const styles = StyleSheet.create({})