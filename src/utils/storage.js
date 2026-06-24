// src/utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Guarda datos en el disco duro del dispositivo
 */
export const saveData = async (key, value) => {
  try {
    // Nos aseguramos de convertir todo a String antes de guardarlo
    const stringValue = value !== null && value !== undefined ? value.toString() : '';
    await AsyncStorage.setItem(key, stringValue);
    console.log(`[Storage] Guardado con éxito: ${key} = ${stringValue}`);
  } catch (e) {
    console.error(`[Storage] Error al guardar ${key}:`, e);
  }
};

/**
 * Recupera datos desde el disco duro del dispositivo
 */
export const loadData = async (key) => {
  try {
    const value = await AsyncStorage.getItem(key);
    console.log(`[Storage] Leído desde el disco: ${key} = ${value}`);
    return value; // Retorna el string o null si no existe
  } catch (e) {
    console.error(`[Storage] Error al cargar ${key}:`, e);
    return null;
  }
};