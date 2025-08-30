import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView, Image } from 'react-native';
import myLogo from '../assets/my_logo.png';

const HomeScreen = ({ navigation }) => {
  const handleLogout = () => {
    navigation.navigate('Login');
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollView}>
      <View style={styles.container}>
        <Text style={styles.title}>Welcome to Theeanna Esports!</Text>
        <Image
          source={myLogo}
          style={styles.logo}
        />
        <Text style={styles.message}>Theeanna Esp | HomeScreen</Text>
        <Button title="Go Back to Login" onPress={handleLogout} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  message: {
    fontSize: 18,
    marginBottom: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
});

export default HomeScreen;