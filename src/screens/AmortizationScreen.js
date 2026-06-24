// src/screens/AmortizationScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { calculateLoanScenarios } from '../utils/financeMath';

export default function AmortizationScreen() {
  const [amount, setAmount] = useState('10000'); // Monto del préstamo
  const [rate, setRate] = useState('12'); // Tasa anual (ej: 12%)
  const [term, setTerm] = useState('48'); // Plazo en meses (4 años)
  const [extra, setExtra] = useState('2000'); // Abono extra único a capital
  
  const [activeTab, setActiveTab] = useState('time'); // 'time' o 'fee'

  const numAmount = parseFloat(amount) || 0;
  const numRate = parseFloat(rate) || 0;
  const numTerm = parseInt(term) || 0;
  const numExtra = parseFloat(extra) || 0;

  const data = calculateLoanScenarios(numAmount, numRate, numTerm, numExtra);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>La Torre del <Text style={styles.highlight}>Capital</Text></Text>
      
      {/* Inputs base */}
      <View style={styles.rowInputs}>
        <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
          <Text style={styles.label}>Monto Préstamo</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={amount} onChangeText={setAmount} />
        </View>
        <View style={[styles.inputGroup, { width: 100 }]}>
          <Text style={styles.label}>Plazo (Meses)</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={term} onChangeText={setTerm} />
        </View>
      </View>

      <View style={styles.rowInputs}>
        <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
          <Text style={styles.label}>Inyección Extra a Capital</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={extra} onChangeText={setExtra} style={[styles.input, styles.inputHighlight]} />
        </View>
        <View style={[styles.inputGroup, { width: 100 }]}>
          <Text style={styles.label}>Tasa Anual %</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={rate} onChangeText={setRate} />
        </View>
      </View>

      <Text style={styles.infoText}>Cuota mensual original: <Text style={{color: '#fff', fontWeight: 'bold'}}>${data.originalFee}</Text></Text>

      {/* Selector de Estrategia (Segmented Tabs al estilo Google Stitch) */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'time' && styles.activeTab]} 
          onPress={() => setActiveTab('time')}
        >
          <Text style={[styles.tabText, activeTab === 'time' && styles.activeTabText]}>⏱️ Reducir Tiempo</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'fee' && styles.activeTab]} 
          onPress={() => setActiveTab('fee')}
        >
          <Text style={[styles.tabText, activeTab === 'fee' && styles.activeTabText]}>📉 Reducir Cuota</Text>
        </TouchableOpacity>
      </View>

      {/* RENDER DINÁMICO SEGÚN LA ESTRATEGIA SELECCIONADA */}
      {activeTab === 'time' ? (
        <View style={[styles.card, styles.cardTime]}>
          <Text style={styles.cardTitle}>Impacto: Estrategia de Tiempo</Text>
          <Text style={styles.bigNumber}>-{data.reducedTime.monthsSaved} <Text style={{fontSize: 20}}>Meses</Text></Text>
          <Text style={styles.cardText}>Tu préstamo terminará en <Text style={styles.bold}>{data.reducedTime.newMonths} meses</Text> en vez de {numTerm}.</Text>
          <View style={styles.divider} />
          <Text style={styles.savingsText}>Ahorro total en intereses: ${data.reducedTime.savings}</Text>
        </View>
      ) : (
        <View style={[styles.card, styles.cardFee]}>
          <Text style={styles.cardTitle}>Impacto: Estrategia de Alivio</Text>
          <Text style={styles.bigNumber}>${data.reducedFee.newFee} <Text style={{fontSize: 20}}>/ mes</Text></Text>
          <Text style={styles.cardText}>Tu cuota mensual baja de <Text style={styles.bold}>${data.originalFee}</Text> a <Text style={styles.bold}>${data.reducedFee.newFee}</Text>.</Text>
          <View style={styles.divider} />
          <Text style={styles.savingsText}>Ahorro total en intereses: ${data.reducedFee.savings}</Text>
        </View>
      )}

      <Text style={{color: '#64748b', fontSize: 13, textAlign: 'center', marginTop: 10, marginBottom: 30}}>
        * Los cálculos asumen que el abono se aplica directamente al saldo insoluto de capital.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a', padding: 20, paddingTop: 50 },
  title: { color: '#f5f5f5', fontSize: 28, fontWeight: '700', marginBottom: 20 },
  highlight: { color: '#deff9a' },
  rowInputs: { flexDirection: 'row', justifyContent: 'between' },
  inputGroup: { marginBottom: 15 },
  label: { color: '#cbd5e1', fontSize: 14, marginBottom: 5 },
  input: { backgroundColor: '#1a1a1a', color: '#fff', padding: 12, borderRadius: 8, fontSize: 16, borderWidth: 1, borderColor: '#334155' },
  inputHighlight: { borderColor: '#deff9a', fontWeight: 'bold' },
  infoText: { color: '#94a3b8', fontSize: 15, marginVertical: 10 },
  tabContainer: { flexDirection: 'row', backgroundColor: '#1a1a1a', borderRadius: 8, padding: 4, marginVertical: 15 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 6 },
  activeTab: { backgroundColor: '#334155' },
  tabText: { color: '#94a3b8', fontWeight: '500' },
  activeTabText: { color: '#deff9a', fontWeight: 'bold' },
  card: { padding: 24, borderRadius: 16, marginTop: 10 },
  cardTime: { backgroundColor: '#13232a', borderWidth: 1, borderColor: '#0ea5e9' },
  cardFee: { backgroundColor: '#142d19', borderWidth: 1, borderColor: '#deff9a' },
  cardTitle: { color: '#94a3b8', fontSize: 14, textTransform: 'uppercase', tracking: 1, marginBottom: 10 },
  bigNumber: { color: '#fff', fontSize: 44, fontWeight: '700', marginVertical: 5 },
  cardText: { color: '#cbd5e1', fontSize: 16, marginTop: 5 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginVertical: 15 },
  savingsText: { color: '#deff9a', fontSize: 18, fontWeight: '700' },
  bold: { color: '#fff', fontWeight: 'bold' }
});