import { useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  const [name, setName] = useState('');
  const [count, setCount] = useState(1);

  return (
    <View style={styles.container}>

      {/* PROFILE IMAGE */}
      <Image
        source={{
          uri: 'https://i.pinimg.com/736x/d1/4a/7b/d14a7b68af4ef316349d31b3955bb055.jpg',
        }}
        style={styles.profileImage}
      />

      {/* TITLE */}
      <Text style={styles.title}>Profile Card</Text>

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

      {/* COUNTER */}
      <Text style={styles.counter}>
        {name || 'Guest'}, you tapped {count} times!
      </Text>

      {/* BUTTONS */}
      <View style={styles.buttonBox}>

        <TouchableOpacity
          onPress={() => setCount(count + 1)}
          style={styles.smallButton}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setCount(count - 1)}
          style={styles.smallButton}
        >
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setCount(0)}
          style={styles.resetButton}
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
    backgroundColor: '#ededed',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#999',
    padding: 12,
    marginBottom: 15,
  },

  greeting: {
    fontSize: 24,
    marginBottom: 10,
  },

  counter: {
    fontSize: 18,
    marginBottom: 20,
  },

  buttonBox: {
    width: '75%',
    backgroundColor: '#f73131',
    borderRadius: 5,
    paddingVertical: 20,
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
    fontSize: 20,
    fontWeight: 'bold',
  },
});