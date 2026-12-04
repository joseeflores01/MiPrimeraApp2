import { View, Text, Button, Alert } from 'react-native';
export default function App() {
  return (
    <View>
      <Text>Mi Agenda</Text>
      <Text>Jose Flores</Text>
      <Button title="CLASES"
        onPress={() => Alert.alert('Clases de musica mañana')} />
      <Button title="ACTIVIDADES"
        onPress={() => Alert.alert('Deber de lengua', 'Refuerzo de Química hasta mañana')} />
      <Button title="RECORDATORIOS"
        onPress={() => Alert.alert('Insumo 2 de progra', 'Hablar con el profe de club')} />
    </View>
  );
}