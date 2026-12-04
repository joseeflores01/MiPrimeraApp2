import { View, Text, Button, Alert } from 'react-native';
export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Tecnico Salesiano</Text>
      <Text>Menú principal</Text>
      <Button title="Oferta académica"
        onPress={() => Alert.alert('Oferta Académica', 'A $400')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Horarios', 'De lunes a viernes, 06:00 AM - 19:00 PM')} />
      <Button title="Contactos"
        onPress={() => Alert.alert('Contactos', '0987654321')} />
    </View>
  );
}