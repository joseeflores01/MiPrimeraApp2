import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Presiona el botón para recibir un saludo</Text>
      <Button
        title="SALUDAR"
        onPress={() => Alert.alert('OLAOLA', 'Bienvenido a mi aplicación, PASAPASA')}
      />
    </View>
  );
}
