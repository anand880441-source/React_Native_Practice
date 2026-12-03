import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

const Home = () => {
  const handleClearAsyncStorage = async () => {
    try {
      // await AsyncStorage.multiRemove(['email', 'password']);
      router.replace('/(auth)/login');
      Alert.alert('Success', 'Removed!!');
    } catch (error) {
      Alert.alert('Error', 'Failed to remove items');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Home</Text>
      <Pressable style={styles.button} onPress={handleClearAsyncStorage}>
        <Text style={styles.buttonText}>Log Out</Text>
      </Pressable>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111111',
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#CCCCCC',
  },
  buttonText: {
    fontSize: 15,
    color: '#D32F2F',
    fontWeight: '500',
  },
});
