import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Keyboard, Platform, Dimensions } from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);

  function normalizeText(s) {
    if (!s) return '';
    return s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  }

  function analyze(input) {
    const raw = input || '';
    const norm = normalizeText(raw);
    const letters = norm.replace(/[^a-z\s]/g, '');

    let vowelsCount = 0;
    let consonantsCount = 0;

    for (let ch of letters) {
      if (ch === ' ') continue;
      if ('aeiou'.includes(ch)) vowelsCount++;
      else consonantsCount++;
    }

    const words = raw
      .split(/\s+/)
      .map(w => w.trim())
      .filter(Boolean);

    const palindromes = [];

    for (let w of words) {
      const cleaned = normalizeText(w).replace(/[^a-z]/g, '');
      if (cleaned.length > 0) {
        const rev = cleaned.split('').reverse().join('');
        if (cleaned === rev && cleaned.length > 1) {
          palindromes.push(w);
        }
      }
    }

    setResult({ vowels: vowelsCount, consonants: consonantsCount, palindromes });
    Keyboard.dismiss();
  }

  function clearAll() {
    setText('');
    setResult(null);
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Palindrome Plus</Text>

        <Text style={styles.label}>Digite uma palavra ou frase:</Text>
        <TextInput
          style={styles.input}
          multiline
          placeholder="Ex.: arara, ovo, Olá Mundo!"
          placeholderTextColor="#7a7a7a"
          value={text}
          onChangeText={setText}
        />

        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => analyze(text)}>
            <Text style={styles.buttonText}>Analisar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.ghost]} onPress={clearAll}>
            <Text style={[styles.buttonText, styles.ghostText]}>Limpar</Text>
          </TouchableOpacity>
        </View>

        {result && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Resultados</Text>
            <Text style={styles.cardText}>Vogais: {result.vowels}</Text>
            <Text style={styles.cardText}>Consoantes: {result.consonants}</Text>

            <Text style={[styles.cardText, { marginTop: 12 }]}>Palíndromos encontrados:</Text>
            {result.palindromes.length === 0 ? (
              <Text style={styles.none}>Nenhum palíndromo encontrado.</Text>
            ) : (
              result.palindromes.map((p, i) => (
                <Text key={i} style={styles.palindrome}>• {p}</Text>
              ))
            )}
          </View>
        )}

        <Text style={styles.hint}>Dicas: acentos são ignorados na análise. Palíndromos com 1 letra não são considerados.</Text>
        <Text style={styles.footer}>Feito com ♥ para o miniprojeto (React Native / Expo Snack)</Text>
        <View style={{ height: Platform.OS === 'android' ? 40 : 20 }} />
      </ScrollView>
    </View>
  );
}

const { width } = Dimensions.get('window');

function responsiveFont(baseSize) {
  if (width < 360) return baseSize * 0.9;
  if (width < 400) return baseSize;
  if (width < 500) return baseSize * 1.1;
  return baseSize * 1.2;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1724',
  },
  scroll: {
    padding: 20,
    paddingTop: 48,
  },
  title: {
    fontSize: responsiveFont(26),
    fontWeight: '700',
    color: '#e6eef8',
    marginBottom: 12,
  },
  label: {
    color: '#cbd5e1',
    marginBottom: 6,
    fontSize: responsiveFont(16),
  },
  input: {
    minHeight: 80,
    maxHeight: 200,
    backgroundColor: '#0b1220',
    color: '#e6eef8',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#23314a',
    textAlignVertical: 'top',
    fontSize: responsiveFont(16),
  },
  row: {
    flexDirection: 'row',
    marginTop: 14,
    gap: 12,
  },
  button: {
    flex: 1,
    backgroundColor: '#1f6feb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#314659',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: responsiveFont(16),
  },
  ghostText: {
    color: '#9fb0c9',
  },
  card: {
    marginTop: 18,
    backgroundColor: '#081124',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f2a3a',
  },
  cardTitle: {
    color: '#dbeafe',
    fontWeight: '700',
    marginBottom: 8,
    fontSize: responsiveFont(18),
  },
  cardText: {
    color: '#cbd5e1',
    fontSize: responsiveFont(16),
  },
  none: {
    color: '#94a3b8',
    marginTop: 6,
    fontSize: responsiveFont(15),
  },
  palindrome: {
    color: '#a7f3d0',
    marginTop: 6,
    fontSize: responsiveFont(15),
  },
  hint: {
    color: '#8ea0b6',
    marginTop: 18,
    fontSize: responsiveFont(13),
  },
  footer: {
    color: '#5b728a',
    marginTop: 20,
    fontSize: responsiveFont(12),
  },
});
