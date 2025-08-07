# 🚀 Cards de Componentes React Native + Expo
**Guia de Estudo - Programação para Dispositivos Móveis**
*Baseado nos exemplos visuais reais da aplicação*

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

**Visual esperado:** Campo de texto com borda + texto que mostra o que foi digitado

---

## Card 6: ✅ Switch
**Descrição:** Componente de alternância (liga/desliga) como um interruptor.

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

**Visual esperado:** Switch + texto que muda entre "Ativado ✅" e "Desativado ❌"

---

## Card 7: 🔄 ActivityIndicator
**Descrição:** Indicador de carregamento/loading animado com botão de ativação.

**Exemplo de código:**
```jsx
const [carregando, setCarregando] = useState(false);

const simularCarregamento = () => {
  setCarregando(true);
  setTimeout(() => setCarregando(false), 2000);
};

<TouchableOpacity onPress={simularCarregamento}>
  <Text>Simular Carregamento</Text>
</TouchableOpacity>
{carregando && (
  <ActivityIndicator size="large" color="blue" />
)}
```

**Visual esperado:** Botão que ativa loading circular azul animado por 2 segundos

---

## Card 8: 🚨 Alert
**Descrição:** API para mostrar alertas nativos do sistema.

**Exemplo de código:**
```jsx
const mostrarAlert = () => {
  Alert.alert(
    'Título do Alert',
    'Esta é uma mensagem de exemplo do Alert!',
    [{ text: 'OK', onPress: () => console.log('OK pressionado') }]
  );
};

<TouchableOpacity onPress={mostrarAlert}>
  <Text>Mostrar Alert</Text>
</TouchableOpacity>
```

**Visual esperado:** Botão laranja que abre pop-up nativo com título e mensagem

---

## Card 9: 🎭 Modal
**Descrição:** Componente que apresenta conteúdo sobre a tela atual.

**Exemplo de código:**
```jsx
const [modalVisivel, setModalVisivel] = useState(false);

<TouchableOpacity onPress={() => setModalVisivel(true)}>
  <Text>Abrir Modal</Text>
</TouchableOpacity>

<Modal visible={modalVisivel} animationType="slide" transparent={true}>
  <View style={styles.modalContainer}>
    <View style={styles.modalContent}>
      <Text>Modal Exemplo</Text>
      <TouchableOpacity onPress={() => setModalVisivel(false)}>
        <Text>Fechar Modal</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>
```

**Visual esperado:** Botão roxo que abre modal centralizado com fundo transparente

---

## Card 10: 🖼️ Image (Expo)
**Descrição:** Componente otimizado para exibir imagens locais e remotas.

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

**Visual esperado:** Imagem 100x100 do logo React + texto descritivo centralizado

---

## Card 11: 📊 FlatList
**Descrição:** Componente otimizado para renderizar listas de dados.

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
      <Text>👤 {item.nome}</Text>
    </View>
  )}
  scrollEnabled={false}
/>
```

**Visual esperado:** Lista de 3 itens com fundo cinza claro e ícone de pessoa

---

## Card 12: 🎨 StyleSheet
**Descrição:** API para criar estilos otimizados para componentes React Native.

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

**Visual esperado:** Caixa escura com texto branco centralizado demonstrando estilos

---

## Card 13: 📐 Flexbox Layout
**Descrição:** Sistema de layout para organizar componentes na tela.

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

// Estilo:
flexExample: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 10,
}
```

**Visual esperado:** Três caixas coloridas (roxo, verde, rosa) distribuídas horizontalmente

---

## Card 14: 🌟 ThemedText
**Descrição:** Componente personalizado que adapta texto ao tema da aplicação.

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

**Visual esperado:** Textos de diferentes tamanhos que se adaptam ao tema claro/escuro

---

## Card 15: 👋 HelloWave (Componente Animado)
**Descrição:** Componente personalizado com animação de onda.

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

**Visual esperado:** Emoji de mão que balança com animação + texto descritivo

---

## Card 16: 🌈 Cores e Temas
**Descrição:** Demonstração de diferentes cores em componentes.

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

**Visual esperado:** Quatro caixas coloridas (vermelha, azul, verde, amarela) com labels

---

## Card 17: 🎨 Bordas e Sombras
**Descrição:** Exemplo de estilos avançados com bordas e sombras.

**Exemplo de código:**
```jsx
<View style={styles.borderExample}>
  <Text style={{ textAlign: 'center' }}>
    Elemento com bordas arredondadas e sombra
  </Text>
</View>

// Estilo:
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
}
```

**Visual esperado:** Caixa branca com borda roxa, cantos arredondados e sombra colorida

---

## 💡 Dicas Extras para os Cards no Canva:

### 🎨 **Categorias por Cores:**
- 🟦 **Azul:** Componentes UI (Text, View, TouchableOpacity)
- 🟢 **Verde:** Hooks (useState, useEffect)
- 🟡 **Amarelo:** Entrada de dados (TextInput, Switch)
- 🟣 **Roxo:** Feedback visual (ActivityIndicator, Alert, Modal)
- 🟠 **Laranja:** Listas e Layout (FlatList, Flexbox)
- ⚪ **Branco:** Styling (StyleSheet, Bordas)

### 📱 **Layout Sugerido para cada Card:**
1. **Header:** Emoji + Nome do componente
2. **Descrição:** 1-2 linhas explicativas
3. **Código:** Caixa com fundo escuro e texto claro
4. **Visual:** Screenshot ou mockup
5. **Categoria:** Label lateral colorida

### 🖼️ **Como tirar os Screenshots:**
1. Execute `npm start` no terminal
2. Acesse no navegador para versão web
3. Tire screenshots individuais de cada card
4. Crop as imagens para mostrar apenas o componente

Boa sorte com sua atividade! 🚀
