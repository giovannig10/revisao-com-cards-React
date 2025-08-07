import { HelloWave } from '@/components/HelloWave';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Image } from 'expo-image';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function HomeScreen() {
  // Estados para demonstração dos hooks
  const [contador, setContador] = useState(0);
  const [texto, setTexto] = useState('');
  const [switchAtivado, setSwitchAtivado] = useState(false);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [carregando, setCarregando] = useState(false);

  // Dados para FlatList
  const dados = [
    { id: '1', nome: 'João Silva' },
    { id: '2', nome: 'Maria Santos' },
    { id: '3', nome: 'Pedro Costa' }
  ];

  const simularCarregamento = () => {
    setCarregando(true);
    setTimeout(() => setCarregando(false), 2000);
  };

  const mostrarAlert = () => {
    Alert.alert(
      'Título do Alert',
      'Esta é uma mensagem de exemplo do Alert!',
      [{ text: 'OK', onPress: () => console.log('OK pressionado') }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header com título */}
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.mainTitle}>
          🚀 Cards React Native + Expo
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Exemplos visuais para os cards de estudo
        </ThemedText>
      </ThemedView>

      {/* Card 1: Text Component */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📄 Text Component</Text>
        <Text style={{ fontSize: 20, color: 'blue', marginTop: 10 }}>
          Olá, mundo!
        </Text>
        <Text style={{ fontSize: 16, color: 'green', fontWeight: 'bold' }}>
          Texto em verde e negrito
        </Text>
      </View>

      {/* Card 2: View Component */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📦 View Component</Text>
        <View style={{ backgroundColor: 'lightblue', padding: 20, borderRadius: 8, marginTop: 10 }}>
          <Text>Conteúdo dentro da View</Text>
          <Text>Com fundo azul claro</Text>
        </View>
      </View>

      {/* Card 3: TouchableOpacity */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>✋ TouchableOpacity</Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => setContador(contador + 1)}
        >
          <Text style={styles.buttonText}>Clique aqui! Contador: {contador}</Text>
        </TouchableOpacity>
      </View>

      {/* Card 4: useState Hook */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🧠 useState Hook</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
          <TouchableOpacity 
            style={[styles.button, { marginRight: 10 }]}
            onPress={() => setContador(contador + 1)}
          >
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
          <Text style={{ fontSize: 18, marginHorizontal: 20 }}>
            Contador: {contador}
          </Text>
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: '#ff6b6b' }]}
            onPress={() => setContador(contador - 1)}
          >
            <Text style={styles.buttonText}>-</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#ff9500', marginTop: 10 }]}
          onPress={() => setContador(0)}
        >
          <Text style={styles.buttonText}>🔄 Reset</Text>
        </TouchableOpacity>
      </View>

      {/* Card 5: TextInput */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🔘 TextInput</Text>
        <TextInput
          value={texto}
          onChangeText={setTexto}
          placeholder="Digite algo aqui..."
          style={styles.textInput}
        />
        <Text style={{ marginTop: 10, fontStyle: 'italic' }}>
          Você digitou: {texto}
        </Text>
      </View>

      {/* Card 6: Switch */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>✅ Switch</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
          <Switch
            value={switchAtivado}
            onValueChange={setSwitchAtivado}
          />
          <Text style={{ marginLeft: 15, fontSize: 16 }}>
            Status: {switchAtivado ? 'Ativado ✅' : 'Desativado ❌'}
          </Text>
        </View>
      </View>

      {/* Card 7: ActivityIndicator */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🔄 ActivityIndicator</Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={simularCarregamento}
        >
          <Text style={styles.buttonText}>Simular Carregamento</Text>
        </TouchableOpacity>
        {carregando && (
          <View style={{ alignItems: 'center', marginTop: 15 }}>
            <ActivityIndicator size="large" color="blue" />
            <Text style={{ marginTop: 10 }}>Carregando...</Text>
          </View>
        )}
      </View>

      {/* Card 8: Alert */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🚨 Alert</Text>
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#ff9f43' }]}
          onPress={mostrarAlert}
        >
          <Text style={styles.buttonText}>Mostrar Alert</Text>
        </TouchableOpacity>
      </View>

      {/* Card 9: Modal */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎭 Modal</Text>
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#6c5ce7' }]}
          onPress={() => setModalVisivel(true)}
        >
          <Text style={styles.buttonText}>Abrir Modal</Text>
        </TouchableOpacity>
        
        <Modal
          visible={modalVisivel}
          animationType="slide"
          transparent={true}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Modal Exemplo</Text>
              <Text style={{ textAlign: 'center', marginBottom: 20 }}>
                Este é um exemplo de Modal!
              </Text>
              <TouchableOpacity 
                style={[styles.button, { backgroundColor: '#e17055' }]}
                onPress={() => setModalVisivel(false)}
              >
                <Text style={styles.buttonText}>Fechar Modal</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>

      {/* Card 10: Image */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🖼️ Image (Expo)</Text>
        <Image
          source={require('@/assets/images/react-logo.png')}
          style={{ width: 100, height: 100, alignSelf: 'center', marginTop: 10 }}
        />
        <Text style={{ textAlign: 'center', marginTop: 10, fontStyle: 'italic' }}>
          Logo do React Native
        </Text>
      </View>

      {/* Card 11: FlatList */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📊 FlatList</Text>
        <FlatList
          data={dados}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <Text style={{ fontSize: 16 }}>👤 {item.nome}</Text>
            </View>
          )}
          scrollEnabled={false}
        />
      </View>

      {/* Card 12: StyleSheet */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎨 StyleSheet</Text>
        <View style={styles.styleSheetExample}>
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            Estilo criado com StyleSheet.create()
          </Text>
        </View>
      </View>

      {/* Card 13: Flexbox Layout */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📐 Flexbox Layout</Text>
        <View style={styles.flexExample}>
          <View style={styles.flexItem}>
            <Text style={{ color: 'white' }}>Item 1</Text>
          </View>
          <View style={[styles.flexItem, { backgroundColor: '#00b894' }]}>
            <Text style={{ color: 'white' }}>Item 2</Text>
          </View>
          <View style={[styles.flexItem, { backgroundColor: '#e84393' }]}>
            <Text style={{ color: 'white' }}>Item 3</Text>
          </View>
        </View>
      </View>

      {/* Card 14: ThemedText (Componente Personalizado) */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🌟 ThemedText</Text>
        <ThemedText type="title" style={{ textAlign: 'center' }}>
          Título Temático
        </ThemedText>
        <ThemedText type="subtitle" style={{ textAlign: 'center' }}>
          Subtítulo Temático
        </ThemedText>
        <ThemedText type="link" style={{ textAlign: 'center' }}>
          Link Temático
        </ThemedText>
      </View>

      {/* Card 15: HelloWave (Componente Animado) */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>👋 Componente Animado</Text>
        <View style={{ alignItems: 'center', marginTop: 10 }}>
          <HelloWave />
          <Text style={{ marginTop: 10, fontStyle: 'italic' }}>
            Componente com animação
          </Text>
        </View>
      </View>

      {/* Card 16: Cores e Temas */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🌈 Cores e Temas</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 }}>
          <View style={[styles.colorBox, { backgroundColor: '#ff7675' }]}>
            <Text style={{ color: 'white', fontSize: 12 }}>Red</Text>
          </View>
          <View style={[styles.colorBox, { backgroundColor: '#74b9ff' }]}>
            <Text style={{ color: 'white', fontSize: 12 }}>Blue</Text>
          </View>
          <View style={[styles.colorBox, { backgroundColor: '#00b894' }]}>
            <Text style={{ color: 'white', fontSize: 12 }}>Green</Text>
          </View>
          <View style={[styles.colorBox, { backgroundColor: '#fdcb6e' }]}>
            <Text style={{ color: 'black', fontSize: 12 }}>Yellow</Text>
          </View>
        </View>
      </View>

      {/* Card 17: Bordas e Sombras */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎨 Bordas e Sombras</Text>
        <View style={styles.borderExample}>
          <Text style={{ textAlign: 'center' }}>
            Elemento com bordas arredondadas e sombra
          </Text>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    backgroundColor: '#6c5ce7',
    alignItems: 'center',
  },
  mainTitle: {
    color: 'white',
    textAlign: 'center',
  },
  subtitle: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    marginTop: 5,
  },
  card: {
    backgroundColor: 'white',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 5,
  },
  button: {
    backgroundColor: '#0984e3',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  listItem: {
    backgroundColor: '#f1f2f6',
    padding: 12,
    marginVertical: 4,
    borderRadius: 6,
  },
  styleSheetExample: {
    backgroundColor: '#2d3436',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  flexExample: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  flexItem: {
    backgroundColor: '#6c5ce7',
    padding: 15,
    borderRadius: 6,
    flex: 1,
    marginHorizontal: 2,
    alignItems: 'center',
  },
  colorBox: {
    width: 60,
    height: 40,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  borderExample: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#6c5ce7',
    marginTop: 10,
    elevation: 5,
    shadowColor: '#6c5ce7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
