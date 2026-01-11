import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator, Keyboard, TouchableWithoutFeedback, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Search, Flame } from 'lucide-react-native';
import { analyzeFood } from './src/services/GroqService';
import NutritionalCard from './src/components/NutritionalCard';
import { getDailyStats, addCalories } from './src/services/CaloriesService';
import { BlurView } from 'expo-blur';

export default function App() {
  const [food, setFood] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [totalCalories, setTotalCalories] = useState(0);

  useEffect(() => {
    loadDailyCalories();
  }, []);

  const loadDailyCalories = async () => {
    const total = await getDailyStats();
    setTotalCalories(total);
  };

  const handleSearch = async () => {
    if (!food.trim()) return;

    setLoading(true);
    setError(null);
    setData(null);
    Keyboard.dismiss();

    try {
      const result = await analyzeFood(food);
      setData(result);

      // Adiciona as calorias ao total diário
      if (result && result.calorias && !isNaN(result.calorias)) {
        const newTotal = await addCalories(result.calorias);
        setTotalCalories(newTotal);
      }
    } catch (err) {
      console.error("Erro na análise:", err);
      setError("Não consegui analisar este alimento. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <LinearGradient
        colors={['#1a1a2e', '#16213e', '#0f3460']}
        style={styles.container}
      >
        <StatusBar style="light" />

        <View style={styles.content}>
          <Text style={[styles.headerTitle, { fontWeight: 'bold' }]}>AppDieta</Text>
          <Text style={styles.subtitle}>Tabela Alimentar</Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Ex: Uma maçã média"
              placeholderTextColor="#666"
              value={food}
              onChangeText={setFood}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
            />
            <TouchableOpacity
              style={styles.searchButton}
              onPress={handleSearch}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Search color="#fff" size={24} />
              )}
            </TouchableOpacity>
          </View>

          {error && (
            <Text style={styles.errorText}>{error}</Text>
          )}

          {data && <NutritionalCard data={data} />}

        </View>

        {/* Footer com Total de Calorias */}
        <BlurView intensity={30} tint="dark" style={styles.footerContainer}>
          <View style={styles.footerContent}>
            <Text style={styles.footerLabel}>Total calorias consumidas dia:</Text>
            <View style={styles.footerValueContainer}>
              <Flame color="#FF6B6B" size={24} fill="#FF6B6B" />
              <Text style={styles.footerValue}>{totalCalories} kcal</Text>
            </View>
          </View>
        </BlurView>

      </LinearGradient>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 20,
    alignItems: 'center',
    paddingBottom: 150, // Added padding to avoid content behind footer
  },
  headerTitle: {
    fontSize: 40,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#a0a0a0',
    marginBottom: 40,
    marginRight: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 5,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
  input: {
    flex: 1,
    height: 50,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#333',
  },
  searchButton: {
    width: 50,
    height: 50,
    backgroundColor: '#e94560',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#ff6b6b',
    marginTop: 10,
    fontSize: 14,
  },
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
    borderTopWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  footerContent: {
    padding: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  footerLabel: {
    color: '#a0a0a0',
    fontSize: 14,
    marginBottom: 5,
  },
  footerValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  footerValue: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  }
});
