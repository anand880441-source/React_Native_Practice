import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import * as LocalAuthentication from 'expo-local-authentication';

const Home = () => {
  const [seeInformation, setSeeInformation] = useState(false);
  const [userDetails, setUserDetails] = useState(null);
  const [securityLevel, setSecurityLevel] = useState('');
  const [authType, setAuthType] = useState('');

  const handleConfidentialInformation = async () => {
    if (seeInformation) {
      setSeeInformation(false);
      return;
    }

    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      if (!hasHardware) {
        Alert.alert('Unavailable', 'Biometric hardware is not supported on this device.');
        return;
      }

      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      if (!isEnrolled) {
        Alert.alert('Not Enrolled', 'Please enroll a fingerprint or face lock in device settings.');
        return;
      }

      const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();

      if (supportedTypes.length > 0) {
        const typeNames = supportedTypes.map((type) => {
          if (type === LocalAuthentication.AuthenticationType.FINGERPRINT) {
            return 'Fingerprint';
          } else if (type === LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION) {
            return 'Face Recognition';
          } else if (type === LocalAuthentication.AuthenticationType.IRIS) {
            return 'Iris';
          } else {
            return 'Biometric';
          }
        });

        setAuthType(typeNames.join(', '));
      } else {
        setAuthType('Device Passcode');
      }

      const authLevel = await LocalAuthentication.getEnrolledLevelAsync();

      if (authLevel === LocalAuthentication.SecurityLevel.NONE) {
        setSecurityLevel('None (Unsecured)');
      } else if (authLevel === LocalAuthentication.SecurityLevel.SECRET) {
        setSecurityLevel('Basic (PIN / Pattern / Password)');
      } else if (authLevel === LocalAuthentication.SecurityLevel.BIOMETRIC_WEAK) {
        setSecurityLevel('Moderate (Standard Biometric)');
      } else if (authLevel === LocalAuthentication.SecurityLevel.BIOMETRIC_STRONG) {
        setSecurityLevel('High (Strong Biometric)');
      } else {
        setSecurityLevel('Unknown');
      }


      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to view confidential information',
        fallbackLabel: 'Use Passcode',
      });

      if (result.success) {
        setSeeInformation(true);
      } else {
        setSeeInformation(false);
        if (result.error !== 'user_cancel') {
          Alert.alert('Authentication Failed', 'Could not verify your identity.');
        }
      }
    } catch (error) {
      Alert.alert('Error', `Something went wrong: ${error.message}`);
    }
  };

  const handleClearAsyncStorage = async () => {
    try {
      await AsyncStorage.multiRemove(['email', 'password', 'name']);
      router.replace('/(auth)/login');
      Alert.alert('Success', 'Logged out successfully.');
    } catch (error) {
      Alert.alert('Error', 'Failed to clear user session.');
    }
  };

  useEffect(() => {
    const getUserDetails = async () => {
      try {
        const userData = await AsyncStorage.multiGet(['name', 'email', 'password']);
        const objData = Object.fromEntries(userData);

        if (objData.name || objData.email) {
          setUserDetails(objData);
        } else {
          Alert.alert('Error', 'Unable to fetch user details.');
        }
      } catch (error) {
        console.error('Failed to load user details:', error);
      }
    };

    getUserDetails();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Home</Text>

      {userDetails ? (
        <Text style={styles.welcomeText}>Welcome, {userDetails.name}!</Text>
      ) : (
        <Text>User not found</Text>
      )}

      <Pressable style={styles.button} onPress={handleClearAsyncStorage}>
        <Text style={styles.buttonText}>Log Out</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={handleConfidentialInformation}>
        <Text style={styles.buttonText}>{seeInformation ? 'Lock' : 'Unlock'}</Text>
      </Pressable>

      {!seeInformation ? (
        <Text style={styles.infoTitle}>Click Above Button "Unlock" to Authenticate and see Confidential Information</Text>
      ) : (
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Confidential Information:</Text>
          {userDetails && <Text>Email: {userDetails.email}</Text>}
          {userDetails && <Text>Password: {userDetails.password}</Text>}
          {authType !== '' && <Text>Supported Auth: {authType}</Text>}
          {securityLevel !== '' && <Text>Security Level: {securityLevel}</Text>}
        </View>
      )}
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
  welcomeText: {
    fontSize: 16,
    color: '#333333',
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
  infoBox: {
    marginTop: 10,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#F9F9F9',
    gap: 6,
  },
  infoTitle: {
    fontWeight: '600',
    marginBottom: 4,
  },
});
