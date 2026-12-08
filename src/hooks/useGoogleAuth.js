import { useState } from "react";
import {
  GoogleSignin,
  isSuccessResponse,
  isErrorWithCode,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import "@/services/googleAuth";

export function useGoogleAuth() {
  const [user, setUser] = useState();
  const [loading, setLoading] = useState(false);

  const signInWithGoogle = async () => {
    try {
      setLoading(true);

      await GoogleSignin.hasPlayServices();

      const response = await GoogleSignin.signIn();

      if (isSuccessResponse(response)) {
        setUser(response.data.user);

        console.log("Google User:", response.data.user);
        console.log("ID Token:", response.data.idToken);
        return response.data.user;
      }

      return null;
    } catch (error) {
      if (isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log("User cancelled login");
        return null;
      }

      console.error("Google Sign-In Error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    await GoogleSignin.signOut();
    setUser(null);
  };

  return {
    user,
    loading,
    signInWithGoogle,
    signOut,
  };
}
