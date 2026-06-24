// src/screens/WhatIfScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider'; // Si da error por falta de librería, instalamos abajo
import { calculateWhatIf } from '../utils/financeMath';
import { saveData, loadData } from '../utils/storage';

export default function WhatIfScreen() {
  const [debt, setDebt] = useState('1000'); // Deuda inicial ($1,000)
  const [interest, setInterest] = useState('45'); // Tasa anual promedio (45%)
  const [extra, setExtra] = useState(0); // Abono extra controlado por el slider
  const [loading, setLoading] = useState(true); // <-- Estado de carga protector
  
  // 1. CARGAR DATOS DE FORMA SEGURA AL ARRANCAR
  useEffect(() => {
    const initializeData = async () => {
      try {
        const savedDebt = await loadData('user_debt');
        const savedInterest = await loadData('user_interest');
        const savedExtra = await loadData('user_extra');

        // Si hay datos guardados, ponemos esos. Si no, ponemos el valor inicial por defecto.
        setDebt(savedDebt !== null ? savedDebt.toString() : '1000');
        setInterest(savedInterest !== null ? savedInterest.toString() : '45');
        setExtra(savedExtra !== null ? parseFloat(savedExtra) : 0);
      } catch (error) {
        console.error("Error al inicializar la memoria:", error);
      } finally {
        setLoading(false);
      }
    };
    initializeData();
  }, []);

  // Dentro de WhatIfScreen.js
const handleSave = async () => {
  try {
    await saveData('user_debt', debt);
    await saveData('user_interest', interest);
    await saveData('user_extra', extra);
    alert('¡Datos guardados con éxito en la memoria!');
  } catch (error) {
    console.error("Error al presionar el botón de guardar:", error);
  }
};

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#deff9a" />
        <Text style={{ color: '#cbd5e1', marginTop: 10 }}>Cargando datos desde el disco...</Text>
      </View>
    );
  }
  
  const numericDebt = parseFloat(debt) || 0;
  const numericInterest = parseFloat(interest) || 0;

  // Escenario A: Solo el mínimo
  const scenarioA = calculateWhatIf(numericDebt, numericInterest, 5, 0);
  
  // Escenario B: Mínimo + Slider de Abono Extra
  const scenarioB = calculateWhatIf(numericDebt, numericInterest, 5, extra);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Laboratorio <Text style={styles.highlight}>What-If</Text></Text>
      
      {/* 1. INPUT DE DEUDA */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>¿Cuánto debes en la Tarjeta?</Text>
        <TextInput 
          style={styles.input} 
          keyboardType="numeric" 
          value={debt} 
          onChangeText={setDebt} 
        />
      </View>

      {/* 2. INPUT DE INTERÉS */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Tasa de Interés Anual (%)</Text>
        <TextInput 
          style={styles.input} 
          keyboardType="numeric" 
          value={interest} 
          onChangeText={setInterest}
        />
      </View>

      {/* 3. SLIDER DE ABONO EXTRA */}
      <View style={styles.sliderGroup}>
        <Text style={styles.label}>Abono Extra Mensual: <Text style={styles.highlight}>${Math.round(extra)}</Text></Text>
        <Slider
          style={{ width: '100%', height: 40 }}
          minimumValue={0}
          maximumValue={500}
          minimumTrackTintColor="#deff9a"
          maximumTrackTintColor="#334155"
          thumbTintColor="#deff9a"
          value={extra}
          onValueChange={setExtra}
        />
      </View>

      {/* ======================================================== */}
      {/* 4. POSICIÓN IDEAL: BOTÓN DE GUARDADO ALTA RESPUESTA */}
      {/* ======================================================== */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>💾 Fijar Datos en Memoria</Text>
      </TouchableOpacity>
      {/* ======================================================== */}

      {/* 5. RESULTADOS DE LOS ESCENARIOS */}
      <Text style={styles.sectionTitle}>Impacto en tus Deudas:</Text>

      {/* Tarjeta Escenario A: Alerta */}
      <View style={[styles.card, styles.cardDanger]}>
        <Text style={styles.cardTitle}>⚠️ Escenario A: Solo Pago Mínimo</Text>
        <Text style={styles.cardText}>Tardarás <Text style={styles.bold}>{scenarioA.months} meses</Text> en pagar.</Text>
        <Text style={styles.cardText}>Regalarás en intereses: <Text style={styles.bold}>${scenarioA.totalInterestPaid}</Text></Text>
      </View>

      {/* Tarjeta Escenario B: Optimizado */}
      <View style={[styles.card, styles.cardSuccess]}>
        <Text style={styles.cardTitle}>🚀 Escenario B: Con Abono Extra</Text>
        <Text style={styles.cardText}>Tardarás <Text style={styles.bold}>{scenarioB.months} meses</Text> en pagar.</Text>
        <Text style={styles.cardText}>Intereses totales: <Text style={styles.bold}>${scenarioB.totalInterestPaid}</Text></Text>
        <Text style={styles.savingText}>
          ¡Te ahorras {scenarioA.months - scenarioB.months} meses de esclavitud bancaria!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  saveButton: {
    backgroundColor: '#deff9a',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 15,
  },
  saveButtonText: {
    color: '#0a0a0a',
    fontSize: 16,
    fontWeight: '700',
  },
  container: { flex: 1, backgroundColor: '#0a0a0a', padding: 20, paddingTop: 50 },
  title: { color: '#f5f5f5', fontSize: 28, fontWeight: '700', marginBottom: 20 },
  highlight: { color: '#deff9a' },
  sectionTitle: { color: '#f5f5f5', fontSize: 20, fontWeight: '500', marginVertical: 15 },
  inputGroup: { marginBottom: 15 },
  sliderGroup: { marginVertical: 20 },
  label: { color: '#cbd5e1', fontSize: 16, marginBottom: 5 },
  input: { backgroundColor: '#1a1a1a', color: '#fff', padding: 12, borderRadius: 8, fontSize: 16, borderSquare: 1, borderColor: '#334155' },
  card: { padding: 20, borderRadius: 12, marginBottom: 15 },
  cardDanger: { backgroundColor: '#2d1414', borderLeftWidth: 5, borderLeftColor: '#ff4d4d' },
  cardSuccess: { backgroundColor: '#142d19', borderLeftWidth: 5, borderLeftColor: '#deff9a' },
  cardTitle: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 5 },
  cardText: { color: '#cbd5e1', fontSize: 15 },
  bold: { fontWeight: '700', color: '#fff' },
  savingText: { color: '#deff9a', marginTop: 10, fontWeight: '500' }
});