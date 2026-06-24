// src/screens/CalendarScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList } from 'react-native';
import { BILLS_DATA, evaluateRuleteoStatus } from '../utils/recurringData';
import { saveData, loadData } from '../utils/storage';

export default function CalendarScreen() {
  // Simulación del dinero que el usuario tiene actualmente en su cuenta de débito real
  const [debitCash, setDebitCash] = useState('100'); 

  // 1. Cargar el efectivo guardado
  useEffect(() => {
    const initializeCash = async () => {
      const savedCash = await loadData('user_debit_cash');
      if (savedCash !== null) setDebitCash(savedCash);
    };
    initializeCash();
  }, []);

  // 2. Guardar cada vez que cambie
  const handleCashChange = (text) => {
    setDebitCash(text);
    saveData('user_debit_cash', text);
  };

  const numDebitCash = parseFloat(debitCash) || 0;

  const renderBillItem = ({ item }) => {
    const evaluation = evaluateRuleteoStatus(item.amount, numDebitCash);

    return (
      <View style={styles.billCard}>
        {/* Línea de tiempo/Día de pago */}
        <View style={styles.dateBadge}>
          <Text style={styles.dateText}>Día</Text>
          <Text style={styles.dayNumber}>{item.dueDate}</Text>
        </View>

        <View style={styles.billDetails}>
          <Text style={styles.serviceName}>{item.service}</Text>
          <Text style={styles.categoryText}>{item.category} • Paga con: <Text style={styles.cardHighlight}>{item.suggestedCard}</Text></Text>
          
          {/* Mensaje inteligente de flujo de caja */}
          <Text style={[styles.statusMessage, { color: evaluation.color }]}>
            {evaluation.message}
          </Text>
        </View>

        <View style={styles.amountContainer}>
          <Text style={styles.amountText}>${item.amount}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Flujo y <Text style={styles.highlight}>Ruleteo Seguro</Text></Text>

      {/* Caja de Control de Liquidez */}
      <View style={styles.liquidityBox}>
        <Text style={styles.liquidityTitle}>💰 Mi Efectivo Real Disponible (Débito)</Text>
        <TextInput 
          style={styles.liquidityInput} 
          keyboardType="numeric" 
          value={debitCash} 
          onChangeText={setDebitCash} 
        />
        <Text style={styles.liquiditySub}>
          La app usa este monto para decirte si puedes o no apalancarte con tus tarjetas este mes.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Cronograma Mensual de Gastos:</Text>

      <FlatList
        data={BILLS_DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderBillItem}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a', padding: 20, paddingTop: 50 },
  title: { color: '#f5f5f5', fontSize: 28, fontWeight: '700', marginBottom: 20 },
  highlight: { color: '#deff9a' },
  liquidityBox: { backgroundColor: '#1a1a1a', padding: 18, borderRadius: 12, marginBottom: 25, borderWidth: 1, borderColor: '#334155' },
  liquidityTitle: { color: '#cbd5e1', fontSize: 14, fontWeight: '500', marginBottom: 8 },
  liquidityInput: { backgroundColor: '#0a0a0a', color: '#deff9a', padding: 12, borderRadius: 8, fontSize: 22, fontWeight: 'bold', borderWidth: 1, borderColor: '#475569' },
  liquiditySub: { color: '#64748b', fontSize: 11, marginTop: 8, lineHeight: 14 },
  sectionTitle: { color: '#f5f5f5', fontSize: 18, fontWeight: '500', marginBottom: 15 },
  billCard: { flexDirection: 'row', backgroundColor: '#1a1a1a', borderRadius: 14, padding: 15, marginBottom: 12, alignItems: 'center', borderWidth: 1, borderColor: '#232936' },
  dateBadge: { backgroundColor: '#232936', width: 50, height: 55, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  dateText: { color: '#64748b', fontSize: 10, textTransform: 'uppercase' },
  dayNumber: { color: '#fff', fontSize: 20, fontWeight: '700' },
  billDetails: { flex: 1, marginLeft: 15, marginRight: 10 },
  serviceName: { color: '#fff', fontSize: 16, fontWeight: '600' },
  categoryText: { color: '#64748b', fontSize: 12, marginTop: 2 },
  cardHighlight: { color: '#0ea5e9', fontWeight: '500' },
  statusMessage: { fontSize: 11, marginTop: 6, fontWeight: '500' },
  amountContainer: { justifyContent: 'center', alignItems: 'flex-end' },
  amountText: { color: '#fff', fontSize: 18, fontWeight: '700' }
});