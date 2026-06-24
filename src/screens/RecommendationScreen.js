// src/screens/RecommendationScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, FlatList } from 'react-native';
import { AVAILABLE_CARDS, calculateMatchPercentage } from '../utils/cardsData';

export default function RecommendationScreen() {
  const [income, setIncome] = useState('2000');
  const [score, setScore] = useState('680');

  const numIncome = parseFloat(income) || 0;
  const numScore = parseInt(score) || 0;

  // Procesamos la lista de tarjetas inyectándoles el cálculo de compatibilidad en tiempo real
  const recommendedCards = AVAILABLE_CARDS.map(card => {
    const match = calculateMatchPercentage(numIncome, numScore, card);
    return { ...card, match };
  }).sort((a, b) => b.match - a.match); // Ordenar de mayor a menor compatibilidad

  const renderCardItem = ({ item }) => (
    <View style={styles.cardContainer}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.bankText}>{item.bank}</Text>
          <Text style={styles.cardName}>{item.name}</Text>
        </View>
        {/* Indicador de Match circular simplificado */}
        <View style={[styles.matchBadge, { borderColor: item.color }]}>
          <Text style={[styles.matchText, { color: item.color }]}>{item.match}%</Text>
          <Text style={styles.matchSub}>Match</Text>
        </View>
      </View>

      <Text style={styles.categoryTag}>{item.category}</Text>

      {/* Chips de Beneficios */}
      <View style={styles.perksContainer}>
        {item.perks.map((perk, index) => (
          <View key={index} style={styles.chip}>
            <Text style={styles.chipText}>✨ {perk}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Matchmaking <Text style={styles.highlight}>Financiero</Text></Text>
      
      {/* Inputs del Perfil del Usuario */}
      <View style={styles.profileBox}>
        <View style={{ flex: 1, marginRight: 10 }}>
          <Text style={styles.label}>Mis Ingresos ($)</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={income} onChangeText={setIncome} />
        </View>
        <View style={{ width: 120 }}>
          <Text style={styles.label}>Score Crédito</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={score} onChangeText={setScore} placeholder="300-850" />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Tarjetas ideales para ti:</Text>

      <FlatList
        data={recommendedCards}
        keyExtractor={(item) => item.id}
        renderItem={renderCardItem}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a', padding: 20, paddingTop: 50 },
  title: { color: '#f5f5f5', fontSize: 28, fontWeight: '700', marginBottom: 20 },
  highlight: { color: '#deff9a' },
  profileBox: { flexDirection: 'row', backgroundColor: '#1a1a1a', padding: 15, borderRadius: 12, marginBottom: 20 },
  label: { color: '#94a3b8', fontSize: 13, marginBottom: 5 },
  input: { backgroundColor: '#0a0a0a', color: '#fff', padding: 10, borderRadius: 8, fontSize: 16, borderWidth: 1, borderColor: '#334155' },
  sectionTitle: { color: '#f5f5f5', fontSize: 18, fontWeight: '500', marginBottom: 15 },
  cardContainer: { backgroundColor: '#1a1a1a', borderRadius: 16, padding: 20, marginBottom: 15, borderWidth: 1, borderColor: '#232936' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bankText: { color: '#64748b', fontSize: 12, textTransform: 'uppercase', fontWeight: 'bold' },
  cardName: { color: '#fff', fontSize: 18, fontWeight: '700', marginTop: 2 },
  matchBadge: { width: 60, height: 60, borderRadius: 30, borderWidth: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0a0a0a' },
  matchText: { fontSize: 16, fontWeight: 'bold' },
  matchSub: { color: '#64748b', fontSize: 9, textTransform: 'uppercase' },
  categoryTag: { color: '#64748b', fontSize: 12, marginTop: 5, fontStyle: 'italic' },
  perksContainer: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 15, gap: 8 },
  chip: { backgroundColor: '#232936', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  chipText: { color: '#cbd5e1', fontSize: 13 }
});