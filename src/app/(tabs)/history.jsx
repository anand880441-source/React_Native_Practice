import { Pressable, StyleSheet, Text, View } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react'

const history = () => {

    const [history, setHistory] = useState();

    const handleGetHistory = async() => {
        const res =  await AsyncStorage.getItem("history")
        setHistory(res);
    }

    console.log(history);
    
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>QR History</Text>
      <Pressable style={styles.button} onPress={handleGetHistory}>
            <Text style={styles.buttonText}>Get Result</Text>
      </Pressable>
      {history && <Text>{history}</Text>}
    </View>
  )
}

export default history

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
  camera: {
    width: 300,
    height: 300,
    borderRadius: 12,
    overflow: 'hidden',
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
