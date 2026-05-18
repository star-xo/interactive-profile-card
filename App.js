import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      
      <Image
        source={{
          uri: 'https://i.pinimg.com/736x/d1/4a/7b/d14a7b68af4ef316349d31b3955bb055.jpg',
        }}
        style={styles.image}
      />

      <Text style={styles.name}>Mary Louise</Text>

      <Text style={styles.course}>Multimedia Arts</Text>

      <Text style={styles.bio}>
        Hi! I'm a Multimedia Arts student learning mobile app development using React Native and Expo.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  image: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#ddd',
  },

  name: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 6,
    color: '#222',
  },

  course: {
    fontSize: 16,
    color: '#666',
    marginBottom: 14,
  },

  bio: {
    fontSize: 14,
    textAlign: 'center',
    color: '#444',
    lineHeight: 20,
    paddingHorizontal: 10,
  },
});