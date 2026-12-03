import { View, Text, TextInput, Pressable, Alert, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

const SignUp = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('')


  const handleSignUp = async () => {
    try {

      if (email.trim().length > 0 && password.trim().length > 0 && name.trim().length > 0) {
        await AsyncStorage.setItem("name", name.trim());
        await AsyncStorage.setItem("email", email.trim());
        await AsyncStorage.setItem("password", password.trim());
        router.replace("/(tabs)/home");
        setEmail("");
        setPassword("");
      } else {
        Alert.alert("Error", "Enter your email and password.");
      }
    } catch (err) {
      Alert.alert("ERROR", "Internal server error!!!")
    }
  }

  const handleLogin = async () => {
    router.replace('/login')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign-Up page</Text>

      <TextInput
        placeholder='Enter your name'
        placeholderTextColor='#888'
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder='Enter your email'
        placeholderTextColor='#888'
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder='Enter your Password'
        placeholderTextColor='#888'
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <Pressable onPress={handleSignUp} style={styles.button}>
        <Text style={styles.buttonText}>Register</Text>
      </Pressable>

      <Pressable onPress={handleLogin} style={styles.button}>
        <Text style={styles.buttonText}>Already registered? Login</Text>
      </Pressable>

    </View>
  )
}

export default SignUp

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
    padding: 20,
  },
  title: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textTransform: "capitalize",
  },
  input: {
    width: "100%",
    backgroundColor: "#1e1e1e",
    color: "#ffffff",
    borderWidth: 1,
    borderColor: "#333333",
    borderRadius: 8,
    padding: 14,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    width: "100%",
    backgroundColor: "#3b82f6",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  registerButton: {
    marginTop: 20,
  },
  registerText: {
    color: "#9ca3af",
    fontSize: 14,
  },
});