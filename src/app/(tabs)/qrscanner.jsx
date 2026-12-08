import { Pressable, Text, View, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Clipboard from "expo-clipboard";
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useState, useEffect } from 'react';

export default function Qrscanner() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [result, setResult] = useState([]);
  const [recentRes, setRecentRes] = useState();

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const storedHistory = await AsyncStorage.getItem('history');
        if (storedHistory) {
          setResult(JSON.parse(storedHistory));
        }
      } catch (e) {
        console.error('Failed to load history', e);
      }
    };
    loadHistory();
  }, []);

  const handleQrScanner = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        alert('Camera permission is required!');
        return;
      }
    }
    setScanned(false);
  };

  const handleBarcodeScanned = async ({ data }) => {
    setScanned(true);
    const updatedHistory = [data, ...result]
    setResult(updatedHistory);
    setRecentRes(data);

    await AsyncStorage.setItem('history', JSON.stringify(updatedHistory));
  };

  const handleCopytext = async () => {
    await Clipboard.setStringAsync(recentRes);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>QR Scanner Screen</Text>

      {permission?.granted ? (
        <CameraView
          style={styles.camera}
          facing="back"
          barcodeScannerSettings={{
            barcodeTypes: ['qr'],
          }}
          onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        />
      ) : (
        <Text>Permission required to use this feature</Text>
      )}

      <Pressable style={styles.button} onPress={handleQrScanner}>
        <Text style={styles.buttonText}>
          {scanned ? 'Scan Again' : 'Scan'}
        </Text>
      </Pressable>

      {recentRes &&
        <View>
          <Text>Result: {recentRes}</Text>
          <Pressable style={[styles.button, { backgroundColor: "red" }]} onPress={handleCopytext}>
            <Text style={[styles.buttonText, { color: "white" }]} >Copy Text</Text>
          </Pressable>
        </View>
      }
    </View>
  );
}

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
