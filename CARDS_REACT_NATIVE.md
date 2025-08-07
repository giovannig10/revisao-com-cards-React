# 🚀 Cards de Componentes React Native + Expo
**Guia de Estudo - Programação para Dispositivos Móveis**
*CORRIGIDO - Baseado EXATAMENTE nos 17 cards da home*

---

## Card 1: 📄 Text Component
**Descrição:** Componente básico para exibir textos na tela do app.

**Exemplo de código:**
```jsx
<Text style={{ fontSize: 20, color: 'blue', marginTop: 10 }}>
  Olá, mundo!
</Text>
<Text style={{ fontSize: 16, color: 'green', fontWeight: 'bold' }}>
  Texto em verde e negrito
</Text>
```

**Visual esperado:** Texto "Olá, mundo!" em azul (20px) + texto "Texto em verde e negrito" verde

---

## Card 2: 📦 View Component
**Descrição:** Container básico que agrupa outros componentes, similar a uma div no HTML.

**Exemplo de código:**
```jsx
<View style={{ backgroundColor: 'lightblue', padding: 20, borderRadius: 8, marginTop: 10 }}>
  <Text>Conteúdo dentro da View</Text>
  <Text>Com fundo azul claro</Text>
</View>
```

**Visual esperado:** Caixa azul claro arredondada com padding contendo "Conteúdo dentro da View" e "Com fundo azul claro"

---

## Card 3: ✋ TouchableOpacity
**Descrição:** Componente tocável que reduz a opacidade quando pressionado.

**Exemplo de código:**
```jsx
<TouchableOpacity 
  style={styles.button}
  onPress={() => setContador(contador + 1)}
>
  <Text style={styles.buttonText}>Clique aqui! Contador: {contador}</Text>
</TouchableOpacity>
```

**Visual esperado:** Botão azul arredondado com texto "Clique aqui! Contador: X" (X muda dinamicamente)

---

## Card 4: 🧠 useState Hook
**Descrição:** Hook para gerenciar estado em componentes funcionais com múltiplas ações.

**Exemplo de código:**
```jsx
const [contador, setContador] = useState(0);

<TouchableOpacity onPress={() => setContador(contador + 1)}>
  <Text>+</Text>
</TouchableOpacity>
<Text>Contador: {contador}</Text>
<TouchableOpacity onPress={() => setContador(contador - 1)}>
  <Text>-</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => setContador(0)}>
  <Text>🔄 Reset</Text>
</TouchableOpacity>
```

**Visual esperado:** 3 botões horizontais: "+" azul, "Contador: X" no meio, "-" vermelho, e "🔄 Reset" laranja abaixo

---

## Card 5: 🔘 TextInput
**Descrição:** Componente para entrada de texto do usuário com feedback em tempo real.

**Exemplo de código:**
```jsx
const [texto, setTexto] = useState('');

<TextInput
  value={texto}
  onChangeText={setTexto}
  placeholder="Digite algo aqui..."
  style={styles.textInput}
/>
<Text style={{ marginTop: 10, fontStyle: 'italic' }}>
  Você digitou: {texto}
</Text>
```

**Visual esperado:** Campo de entrada com borda + texto em itálico "Você digitou: (texto digitado)"

---

## Card 6: ✅ Switch
**Descrição:** Componente de alternância (liga/desliga) com status dinâmico.

**Exemplo de código:**
```jsx
const [switchAtivado, setSwitchAtivado] = useState(false);

<Switch
  value={switchAtivado}
  onValueChange={setSwitchAtivado}
/>
<Text style={{ marginLeft: 15, fontSize: 16 }}>
  Status: {switchAtivado ? 'Ativado ✅' : 'Desativado ❌'}
</Text>
```

**Visual esperado:** Switch (interruptor) + texto "Status: Ativado ✅" ou "Status: Desativado ❌"

---

## Card 7: 🔄 ActivityIndicator
**Descrição:** Indicador de carregamento/loading animado com botão de ativação.

**Exemplo de código:**
```jsx
const [carregando, setCarregando] = useState(false);

<TouchableOpacity onPress={simularCarregamento}>
  <Text>Simular Carregamento</Text>
</TouchableOpacity>
{carregando && (
  <View style={{ alignItems: 'center', marginTop: 15 }}>
    <ActivityIndicator size="large" color="blue" />
    <Text style={{ marginTop: 10 }}>Carregando...</Text>
  </View>
)}
```

**Visual esperado:** Botão "Simular Carregamento" + círculo azul girando + texto "Carregando..." (quando ativo)

---

## Card 8: 🚨 Alert
**Descrição:** API para mostrar alertas nativos do sistema com botão laranja.

**Exemplo de código:**
```jsx
const mostrarAlert = () => {
  Alert.alert(
    'Título do Alert',
    'Esta é uma mensagem de exemplo do Alert!',
    [{ text: 'OK', onPress: () => console.log('OK pressionado') }]
  );
};

<TouchableOpacity 
  style={[styles.button, { backgroundColor: '#ff9f43' }]}
  onPress={mostrarAlert}
>
  <Text style={styles.buttonText}>Mostrar Alert</Text>
</TouchableOpacity>
```

**Visual esperado:** Botão laranja "Mostrar Alert" que abre pop-up nativo

---

## Card 9: 🎭 Modal
**Descrição:** Componente que apresenta conteúdo sobre a tela atual com botão roxo.

**Exemplo de código:**
```jsx
const [modalVisivel, setModalVisivel] = useState(false);

<TouchableOpacity 
  style={[styles.button, { backgroundColor: '#6c5ce7' }]}
  onPress={() => setModalVisivel(true)}
>
  <Text style={styles.buttonText}>Abrir Modal</Text>
</TouchableOpacity>

<Modal visible={modalVisivel} animationType="slide" transparent={true}>
  <View style={styles.modalContainer}>
    <Text>Modal Exemplo</Text>
    <Text>Este é um exemplo de Modal!</Text>
    <TouchableOpacity onPress={() => setModalVisivel(false)}>
      <Text>Fechar Modal</Text>
    </TouchableOpacity>
  </View>
</Modal>
```

**Visual esperado:** Botão roxo "Abrir Modal" que abre modal centralizado com fundo escuro transparente

---

## Card 10: 🖼️ Image (Expo)
**Descrição:** Componente otimizado para exibir imagens - mostra logo do React.

**Exemplo de código:**
```jsx
import { Image } from 'expo-image';

<Image
  source={require('@/assets/images/react-logo.png')}
  style={{ width: 100, height: 100, alignSelf: 'center', marginTop: 10 }}
/>
<Text style={{ textAlign: 'center', marginTop: 10, fontStyle: 'italic' }}>
  Logo do React Native
</Text>
```

**Visual esperado:** Logo do React 100x100 pixels centralizado + texto "Logo do React Native" em itálico

---

## Card 11: 📊 FlatList
**Descrição:** Componente otimizado para renderizar listas de dados com 3 pessoas.

**Exemplo de código:**
```jsx
const dados = [
  { id: '1', nome: 'João Silva' },
  { id: '2', nome: 'Maria Santos' },
  { id: '3', nome: 'Pedro Costa' }
];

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
```

**Visual esperado:** Lista de 3 itens com fundo cinza claro: "👤 João Silva", "👤 Maria Santos", "👤 Pedro Costa"

---

## Card 12: 🎨 StyleSheet
**Descrição:** API para criar estilos otimizados - mostra caixa preta com texto branco.

**Exemplo de código:**
```jsx
const styles = StyleSheet.create({
  styleSheetExample: {
    backgroundColor: '#2d3436',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  }
});

<View style={styles.styleSheetExample}>
  <Text style={{ color: 'white', fontWeight: 'bold' }}>
    Estilo criado com StyleSheet.create()
  </Text>
</View>
```

**Visual esperado:** Caixa escura (#2d3436) com texto branco centralizado "Estilo criado com StyleSheet.create()"

---

## Card 13: 📐 Flexbox Layout
**Descrição:** Sistema de layout para organizar componentes - 3 caixas coloridas horizontais.

**Exemplo de código:**
```jsx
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

// flexDirection: 'row', justifyContent: 'space-between'
```

**Visual esperado:** 3 caixas horizontais: "Item 1" roxa, "Item 2" verde, "Item 3" rosa

---

## Card 14: 🌟 ThemedText
**Descrição:** ThemedText

**Exemplo de código:**
```jsx
import { ThemedText } from '@/components/ThemedText';

<ThemedText type="title" style={{ textAlign: 'center' }}>
  Título Temático
</ThemedText>
<ThemedText type="subtitle" style={{ textAlign: 'center' }}>
  Subtítulo Temático
</ThemedText>
<ThemedText type="link" style={{ textAlign: 'center' }}>
  Link Temático
</ThemedText>
```

**Visual esperado:** 3 textos centralizados de tamanhos diferentes: "Título Temático" (grande), "Subtítulo Temático" (médio), "Link Temático" (azul/link)

---

## Card 15: 👋 HelloWave (Componente Animado)
**Descrição:** Componente personalizado com animação de emoji que balança.

**Exemplo de código:**
```jsx
import { HelloWave } from '@/components/HelloWave';

<View style={{ alignItems: 'center', marginTop: 10 }}>
  <HelloWave />
  <Text style={{ marginTop: 10, fontStyle: 'italic' }}>
    Componente com animação
  </Text>
</View>
```

**Visual esperado:** Emoji de mão 👋 que balança com animação + texto "Componente com animação" em itálico

---

## Card 16: 🌈 Cores e Temas
**Descrição:** Demonstração de 4 caixas com cores diferentes.

**Exemplo de código:**
```jsx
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
```

**Visual esperado:** 4 caixas pequenas horizontais: "Red" vermelha, "Blue" azul, "Green" verde, "Yellow" amarela

---

## Card 17: 🎨 Bordas e Sombras
**Descrição:** Exemplo de estilos avançados - caixa branca com borda roxa e sombra.

**Exemplo de código:**
```jsx
<View style={styles.borderExample}>
  <Text style={{ textAlign: 'center' }}>
    Elemento com bordas arredondadas e sombra
  </Text>
</View>

// borderExample: {
//   backgroundColor: '#fff',
//   padding: 20,
//   borderRadius: 15,
//   borderWidth: 2,
//   borderColor: '#6c5ce7',
//   elevation: 5,
//   shadowColor: '#6c5ce7',
// }
```

**Visual esperado:** Caixa branca com borda roxa arredondada, sombra roxa e texto "Elemento com bordas arredondadas e sombra"

---

## 🎯 RESUMO - EXATAMENTE 17 CARDS DA HOME:
1. 📄 Text Component - 2 textos coloridos
2. 📦 View Component - caixa azul claro  
3. ✋ TouchableOpacity - botão azul com contador
4. 🧠 useState Hook - 3 botões (+, -, Reset)
5. 🔘 TextInput - campo + feedback
6. ✅ Switch - interruptor + status
7. 🔄 ActivityIndicator - botão + loading
8. 🚨 Alert - botão laranja + popup
9. 🎭 Modal - botão roxo + modal
10. 🖼️ Image - logo React 100x100
11. 📊 FlatList - 3 pessoas com ícones
12. 🎨 StyleSheet - caixa preta
13. 📐 Flexbox - 3 caixas coloridas
14. 🌟 ThemedText - 3 tipos de texto
15. 👋 HelloWave - emoji animado
16. 🌈 Cores - 4 caixas coloridas
17. 🎨 Bordas - caixa com borda roxa

**AGORA SIM ESTÁ 100% CORRETO! ✅**

---

## Card 1: 📄 Text Component
**Descrição:** Componente básico para exibir textos na tela do app.

**Exemplo de código:**
```jsx
<Text style={{ fontSize: 20, color: 'blue', marginTop: 10 }}>
  Olá, mundo!
</Text>
<Text style={{ fontSize: 16, color: 'green', fontWeight: 'bold' }}>
  Texto em verde e negrito
</Text>
```

**Visual esperado:** Texto "Olá, mundo!" em azul (20px) + texto verde negrito

---

## Card 2: 📦 View Component
**Descrição:** Container básico que agrupa outros componentes, similar a uma div no HTML.

**Exemplo de código:**
```jsx
<View style={{ backgroundColor: 'lightblue', padding: 20, borderRadius: 8, marginTop: 10 }}>
  <Text>Conteúdo dentro da View</Text>
  <Text>Com fundo azul claro</Text>
</View>
```

**Visual esperado:** Caixa azul claro arredondada com padding contendo dois textos

---

## Card 3: ✋ TouchableOpacity
**Descrição:** Componente tocável que reduz a opacidade quando pressionado.

**Exemplo de código:**
```jsx
<TouchableOpacity 
  style={styles.button}
  onPress={() => setContador(contador + 1)}
>
  <Text style={styles.buttonText}>Clique aqui! Contador: {contador}</Text>
</TouchableOpacity>
```

**Visual esperado:** Botão azul arredondado que mostra o contador dinamicamente

---

## Card 4: 🧠 useState Hook
**Descrição:** Hook para gerenciar estado em componentes funcionais com múltiplas ações.

**Exemplo de código:**
```jsx
const [contador, setContador] = useState(0);

// Botões de incrementar, decrementar e resetar
<TouchableOpacity onPress={() => setContador(contador + 1)}>
  <Text>+</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => setContador(contador - 1)}>
  <Text>-</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => setContador(0)}>
  <Text>🔄 Reset</Text>
</TouchableOpacity>
```

**Visual esperado:** Três botões (+ azul, - vermelho, Reset laranja) com contador no meio

---

## Card 5: 🔁 useEffect
**Descrição:** Hook para executar efeitos colaterais em componentes funcionais.

**Exemplo de código:**
```jsx
import { useEffect, useState } from 'react';

useEffect(() => {
  console.log('Componente foi montado');
  return () => console.log('Componente será desmontado');
}, []);
```

**Visual esperado:** Logs no console quando componente monta/desmonta

---

## Card 6: 🎨 StyleSheet
**Descrição:** API para criar estilos otimizados para componentes React Native.

**Exemplo de código:**
```jsx
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  }
});

<View style={styles.container}>
```

**Visual esperado:** View centralizada com fundo branco

---

## Card 7: 📱 expo-router (Navegação)
**Descrição:** Sistema de roteamento baseado em arquivos para aplicações Expo.

**Exemplo de código:**
```jsx
import { Link } from 'expo-router';

<Link href="/profile">
  <Text>Ir para Perfil</Text>
</Link>
```

**Visual esperado:** Link clicável que navega para tela de perfil

---

## Card 8: 🖼️ Image (expo-image)
**Descrição:** Componente otimizado para exibir imagens locais e remotas.

**Exemplo de código:**
```jsx
import { Image } from 'expo-image';

<Image
  source={{ uri: 'https://exemplo.com/imagem.jpg' }}
  style={{ width: 200, height: 200 }}
/>
```

**Visual esperado:** Imagem 200x200 pixels carregada da URL

---

## Card 9: 📋 ScrollView
**Descrição:** Container que permite rolagem quando o conteúdo ultrapassa o tamanho da tela.

**Exemplo de código:**
```jsx
<ScrollView style={{ flex: 1 }}>
  <Text>Muito conteúdo aqui...</Text>
  <Text>Pode rolar para baixo</Text>
  {/* Mais conteúdo */}
</ScrollView>
```

**Visual esperado:** Lista rolável de elementos

---

## Card 10: 🔘 TextInput
**Descrição:** Componente para entrada de texto do usuário.

**Exemplo de código:**
```jsx
const [texto, setTexto] = useState('');

<TextInput
  value={texto}
  onChangeText={setTexto}
  placeholder="Digite algo..."
  style={{ borderWidth: 1, padding: 10 }}
/>
```

**Visual esperado:** Campo de texto com borda e placeholder

---

## Card 11: 🎚️ Slider
**Descrição:** Controle deslizante para selecionar valores em um intervalo.

**Exemplo de código:**
```jsx
import Slider from '@react-native-community/slider';

<Slider
  minimumValue={0}
  maximumValue={100}
  value={50}
  onValueChange={(value) => console.log(value)}
/>
```

**Visual esperado:** Barra deslizante horizontal

---

## Card 12: ✅ Switch
**Descrição:** Componente de alternância (liga/desliga) como um interruptor.

**Exemplo de código:**
```jsx
const [ativado, setAtivado] = useState(false);

<Switch
  value={ativado}
  onValueChange={setAtivado}
/>
```

**Visual esperado:** Interruptor que pode ser ligado/desligado

---

## Card 13: 📊 FlatList
**Descrição:** Componente otimizado para renderizar listas de dados.

**Exemplo de código:**
```jsx
const dados = [{id: '1', nome: 'João'}, {id: '2', nome: 'Maria'}];

<FlatList
  data={dados}
  keyExtractor={(item) => item.id}
  renderItem={({item}) => <Text>{item.nome}</Text>}
/>
```

**Visual esperado:** Lista vertical com nomes

---

## Card 14: 🚨 Alert
**Descrição:** API para mostrar alertas nativos do sistema.

**Exemplo de código:**
```jsx
import { Alert } from 'react-native';

Alert.alert(
  'Título',
  'Mensagem do alerta',
  [{text: 'OK', onPress: () => console.log('OK')}]
);
```

**Visual esperado:** Pop-up nativo com título, mensagem e botão

---

## Card 15: 💾 AsyncStorage
**Descrição:** Sistema de armazenamento local persistente e assíncrono.

**Exemplo de código:**
```jsx
import AsyncStorage from '@react-native-async-storage/async-storage';

// Salvar
await AsyncStorage.setItem('chave', 'valor');

// Ler
const valor = await AsyncStorage.getItem('chave');
```

**Visual esperado:** Dados salvos localmente no dispositivo

---

## Card 16: 🎭 Modal
**Descrição:** Componente que apresenta conteúdo sobre a tela atual.

**Exemplo de código:**
```jsx
const [visivel, setVisivel] = useState(false);

<Modal visible={visivel} animationType="slide">
  <View style={{ flex: 1, justifyContent: 'center' }}>
    <Text>Conteúdo do Modal</Text>
    <Button title="Fechar" onPress={() => setVisivel(false)} />
  </View>
</Modal>
```

**Visual esperado:** Tela sobreposta que desliza de baixo para cima

---

## Card 17: 🔄 ActivityIndicator
**Descrição:** Indicador de carregamento/loading animado.

**Exemplo de código:**
```jsx
<ActivityIndicator 
  size="large" 
  color="blue" 
  animating={true}
/>
```

**Visual esperado:** Círculo girando indicando carregamento

---

## Card 18: 🌟 StatusBar
**Descrição:** Controla a aparência da barra de status do dispositivo.

**Exemplo de código:**
```jsx
import { StatusBar } from 'expo-status-bar';

<StatusBar 
  style="dark" 
  backgroundColor="#ffffff" 
/>
```

**Visual esperado:** Barra superior com ícones escuros em fundo branco

---

## Card 19: 🔧 useContext
**Descrição:** Hook para consumir dados de um Context React.

**Exemplo de código:**
```jsx
const MeuContext = createContext();

// Provider
<MeuContext.Provider value={dados}>
  <ComponenteFilho />
</MeuContext.Provider>

// Consumo
const dados = useContext(MeuContext);
```

**Visual esperado:** Compartilhamento de estado entre componentes

---

## Card 20: 🎨 useTheme (Temas)
**Descrição:** Hook personalizado para alternar entre temas claro/escuro.

**Exemplo de código:**
```jsx
const { theme, toggleTheme } = useTheme();

<View style={{ 
  backgroundColor: theme.background,
  flex: 1 
}}>
  <Text style={{ color: theme.text }}>
    Texto adaptável ao tema
  </Text>
</View>
```

**Visual esperado:** Interface que muda cores conforme tema selecionado

---

## Card 21: 📐 Flexbox Layout
**Descrição:** Sistema de layout para organizar componentes na tela.

**Exemplo de código:**
```jsx
<View style={{
  flex: 1,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center'
}}>
  <Text>Esquerda</Text>
  <Text>Direita</Text>
</View>
```

**Visual esperado:** Textos alinhados nas extremidades horizontalmente

---

## Card 22: 🔔 Expo Notifications
**Descrição:** Sistema para enviar e receber notificações push.

**Exemplo de código:**
```jsx
import * as Notifications from 'expo-notifications';

await Notifications.scheduleNotificationAsync({
  content: {
    title: 'Lembrete!',
    body: 'Você tem uma tarefa pendente',
  },
  trigger: { seconds: 2 },
});
```

**Visual esperado:** Notificação na tela do dispositivo

---

## Card 23: 📷 Expo Camera
**Descrição:** Acesso à câmera do dispositivo para capturar fotos e vídeos.

**Exemplo de código:**
```jsx
import { Camera, CameraType } from 'expo-camera';

<Camera 
  style={{ flex: 1 }}
  type={CameraType.back}
  ref={cameraRef}
/>
```

**Visual esperado:** Preview da câmera em tela cheia

---

## Card 24: 🎵 Expo AV (Audio/Video)
**Descrição:** Reprodução de áudio e vídeo no aplicativo.

**Exemplo de código:**
```jsx
import { Audio } from 'expo-av';

const { sound } = await Audio.Sound.createAsync(
  require('./assets/audio.mp3')
);
await sound.playAsync();
```

**Visual esperado:** Controles de reprodução de áudio

---

## Card 25: 📍 Expo Location
**Descrição:** Acesso à localização GPS do dispositivo.

**Exemplo de código:**
```jsx
import * as Location from 'expo-location';

const location = await Location.getCurrentPositionAsync({});
console.log(location.coords.latitude, location.coords.longitude);
```

**Visual esperado:** Coordenadas de latitude e longitude

---

## 💡 Dicas para os Cards no Canva:

1. **Use cores consistentes:** Escolha uma paleta de 3-4 cores
2. **Ícones:** Use emojis ou ícones do Canva para cada tipo de componente
3. **Layout padrão:** Mantenha a mesma estrutura em todos os cards
4. **Código:** Use fonte monoespaçada (como Courier) para o código
5. **Visual:** Crie mockups simples no Canva com retângulos e textos
6. **Categorias:** Use cores diferentes para UI, Hooks, APIs, etc.

## 🎨 Sugestões de Design:

- **Header:** Nome do componente + emoji + cor de categoria
- **Body:** Descrição + código em caixa destacada
- **Footer:** Mock visual ou screenshot
- **Lateral:** Categoria (UI, Hook, API, Layout, etc.)

Boa sorte com sua atividade! 🚀
