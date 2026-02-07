import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ImcScreem from './Screems/ImcScreem';
import TemperaturaScreem from './Screems/TemperaturaScreem';

import FlexScreem from './Screems/FlexScreem';
import CalcularScreem from './Screems/CalcularScreem';
import ListScreem from './Screems/ListScreem';

export default function App() {
  return (
    <ListScreem /> 
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
