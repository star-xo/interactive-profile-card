import { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [name, setName] = useState('');
  const [count, setCount] = useState(1);

  return (
    <View style={styles.container}>

      {/* PROFILE IMAGE */}
      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853',
        }}
        style={styles.profileImage}
      />

      {/* INPUT */}
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      {/* GREETING */}
      <Text style={styles.greeting}>
        Hello, {name || 'Guest'}!
      </Text>

      {/* COUNTER MESSAGE */}
      <Text style={styles.counterText}>
        {name || 'Guest'}, you tapped {count} times!
      </Text>

      {/* BUTTONS */}
      <View style={styles.buttonContainer}>

        {/* PLUS BUTTON */}
        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>

        {/* MINUS BUTTON */}
        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => setCount(count - 1)}
        >
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>

        {/* RESET BUTTON */}
        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => setCount(0)}
        >
          <Text style={styles.buttonText}>RESET</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ececec',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },

  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#999',
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 15,
  },

  greeting: {
    fontSize: 28,
    marginBottom: 10,
  },

  counterText: {
    fontSize: 22,
    marginBottom: 20,
  },

  buttonContainer: {
    width: '80%',
    backgroundColor: '#2196F3',
    paddingVertical: 20,
    borderRadius: 5,
    alignItems: 'center',
  },

  smallButton: {
    marginBottom: 15,
  },

  resetButton: {
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
});