import { useState } from 'react';
import { StyleSheet, Text, View, Image, TextInput } from 'react-native';

export default function HomeScreen() {
  const [name, setName] = useState('');

  return (
    <View style={styles.container}>

      <Image
        source={{
          uri: 'https://i.pinimg.com/736x/d1/4a/7b/d14a7b68af4ef316349d31b3955bb055.jpg',
        }}
        style={styles.image}
      />

      <Text style={styles.title}>My Profile Card</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.text}>
        Hello, {name || 'Guest'}!
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    width: '80%',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
    textAlign: 'center',
  },
  text: {
    fontSize: 18,
    marginTop: 10,
  },
});