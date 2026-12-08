import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
// import { useGoogleAuth } from "@/hooks/useGoogleAuth";


const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('')
  // const { signInWithGoogle } = useGoogleAuth();

  useEffect(() => {
    const autoLoginSession = async () => {
      const userEmail = await AsyncStorage.getItem("email")
      const userPassword = await AsyncStorage.getItem("password")

      if (userEmail && userPassword) {
        router.replace('/home')
      }
    }

    autoLoginSession()
  }, [])

  const handleLogin = async () => {
    try {

      const userEmail = await AsyncStorage.getItem("email")
      const userPassword = await AsyncStorage.getItem("password")

      if (userEmail == email && userPassword == password) {
        router.replace('/home')
        setEmail("")
        setPassword("")
      } else {
        Alert.alert("Error", "Invalid email or password!!")
      }

    } catch (err) {
      Alert.alert("ERROR", "Internal server error!!!")
    }
  }

  // const handleGoogleOAuth = async () => {
  //   try {
  //     const googleUser = await signInWithGoogle();
  //     if (googleUser) {
  //       router.replace('/home');
  //     }
  //   } catch (error) {
  //     Alert.alert("Error", "Google login failed");
  //   }
  // };

  const handleRegister = async () => {
    router.replace('/signup')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>login page</Text>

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

      <Pressable onPress={handleLogin} style={styles.button}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>

      <Pressable onPress={handleRegister} style={styles.button}>
        <Text style={styles.buttonText}>Create new Account</Text>
      </Pressable>

      <Text>Or continue with</Text>

{/* 
      <Pressable style={styles.button} onPress={handleGoogleOAuth}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image source={{ uri: 'https://www.shadcn.io/svg/flat-color-icons-google.svg' }} style={styles.googleIcon} contentFit="contain" />
          <Text style={styles.googleButtonText}>
            Continue with Google
          </Text>
        </View>
      </Pressable> */}
    </View>
  )
}

export default Login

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
  googleIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
    contentFit: 'contain',
  },
  googleButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});