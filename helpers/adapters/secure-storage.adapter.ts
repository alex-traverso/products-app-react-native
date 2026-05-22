import * as SecureStore from "expo-secure-store";
import { Alert } from "react-native";

export class SecureStorageAdapter {
  static async setItem(key: string, value: string) {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      Alert.alert(
        "Error",
        "No se pudo guardar la información de forma segura. Por favor, inténtalo de nuevo.",
      );
      throw new Error(`Error setting item in secure storage: ${error}`);
    }
  }

  static async getItem(key: string) {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      Alert.alert(
        "Error",
        "No se pudo obtener la información de forma segura. Por favor, inténtalo de nuevo.",
      );
      throw new Error(`Error getting item from secure storage: ${error}`);
    }
  }

  static async deleteItem(key: string) {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      Alert.alert(
        "Error",
        "No se pudo eliminar la información de forma segura. Por favor, inténtalo de nuevo.",
      );
      throw new Error(`Error removing item from secure storage: ${error}`);
    }
  }
}
