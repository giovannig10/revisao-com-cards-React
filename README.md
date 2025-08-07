# 🚀 React Native Components Study Guide

<div align="center">
  
  ![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
  ![Expo](https://img.shields.io/badge/expo-1C1E24?style=for-the-badge&logo=expo&logoColor=#D04A37)
  ![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
  
  **Um guia visual interativo com 17 componentes essenciais do React Native + Expo**
  
  *Desenvolvido para estudos em Programação para Dispositivos Móveis*

</div>

---

## 📖 **Sobre o Projeto**

Este projeto é um **guia de estudo visual e interativo** que demonstra 17 componentes fundamentais do React Native com Expo. Cada componente é apresentado em cards individuais com exemplos práticos funcionais, facilitando o aprendizado e servindo como referência rápida para desenvolvimento mobile.

### 🎯 **Objetivo Acadêmico**
- **Disciplina:** Programação para Dispositivos Móveis
- **Finalidade:** Atividade de revisão de conceitos
- **Método:** Aprendizado visual através de exemplos práticos
- **Público:** Estudantes de desenvolvimento mobile

---

## ✨ **Características**

- 📱 **17 Componentes Essenciais** demonstrados com exemplos funcionais
- 🎨 **Interface Visual Limpa** com cards organizados e estilizados
- ⚡ **Interatividade Completa** - todos os componentes são funcionais
- 📚 **Códigos de Exemplo** reais extraídos da implementação
- 🌐 **Multi-plataforma** - funciona em Web, iOS e Android
- 🎯 **Foco Educacional** - ideal para aprendizado e referência

---

## 📋 **Componentes Demonstrados**

### 🔤 **Componentes Básicos**
1. **📄 Text Component** - Exibição de textos estilizados
2. **📦 View Component** - Containers com layout e styling
3. **✋ TouchableOpacity** - Botões tocáveis com feedback visual

### 🧠 **Hooks e Estado**
4. **🧠 useState Hook** - Gerenciamento de estado com múltiplas ações
5. **🔘 TextInput** - Entrada de texto com feedback em tempo real
6. **✅ Switch** - Componente de alternância com status dinâmico

### 🔄 **Feedback Visual**
7. **🔄 ActivityIndicator** - Indicadores de carregamento animados
8. **🚨 Alert** - Alertas nativos do sistema
9. **🎭 Modal** - Sobreposições de conteúdo

### 🖼️ **Mídia e Dados**
10. **🖼️ Image (Expo)** - Exibição otimizada de imagens
11. **📊 FlatList** - Listas performáticas de dados

### 🎨 **Styling e Layout**
12. **🎨 StyleSheet** - Sistema de estilos otimizado
13. **📐 Flexbox Layout** - Layout flexível e responsivo
14. **🎨 Bordas e Sombras** - Efeitos visuais avançados

### 🌟 **Componentes Personalizados**
15. **🌟 ThemedText** - Texto adaptável a temas
16. **👋 HelloWave** - Componente com animação personalizada
17. **🌈 Cores e Temas** - Demonstração de paletas de cores

---

## 🛠️ **Tecnologias Utilizadas**

| Tecnologia | Versão | Finalidade |
|-----------|---------|------------|
| **React Native** | 0.79.5 | Framework mobile multiplataforma |
| **Expo** | ~53.0.20 | Plataforma de desenvolvimento |
| **TypeScript** | ~5.8.3 | Tipagem estática |
| **Expo Router** | ~5.1.4 | Navegação baseada em arquivos |
| **Expo Image** | ~2.4.0 | Componente otimizado de imagens |
| **React Navigation** | ^7.1.6 | Sistema de navegação |

### 📦 **Dependências Principais**
```json
{
  "@expo/vector-icons": "^14.1.0",
  "@react-navigation/bottom-tabs": "^7.3.10", 
  "@react-navigation/native": "^7.1.6",
  "expo-image": "~2.4.0",
  "expo-router": "~5.1.4",
  "react": "19.0.0",
  "react-native": "0.79.5"
}
```

---

## ⚡ **Quick Start**

### 📋 **Pré-requisitos**
- Node.js 18+ 
- npm ou yarn
- Expo CLI (opcional, mas recomendado)

### 🚀 **Instalação e Execução**

1. **Clone o repositório**
   ```bash
   git clone https://github.com/giovannig10/revisao-com-cards-React.git
   cd revisao-com-cards-React
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento**
   ```bash
   npx expo start
   ```

4. **Visualize o app**
   - 🌐 **Web:** Pressione `w` no terminal
   - 📱 **Mobile:** Use o app Expo Go para escanear o QR Code
   - 🤖 **Android Emulator:** Pressione `a` no terminal
   - 🍎 **iOS Simulator:** Pressione `i` no terminal (macOS apenas)

---

## 📱 **Screenshots**

<div align="center">

### 🏠 **Tela Principal**
*Interface com todos os 17 cards de componentes organizados*

### 💫 **Exemplos Interativos**
*Cada componente é totalmente funcional e demonstra seu comportamento*

</div>

---

## 📁 **Estrutura do Projeto**

```
meu-app/
├── 📁 app/                    # Páginas e rotas (Expo Router)
│   ├── 📁 (tabs)/            # Navegação por abas
│   │   ├── index.tsx         # Página principal com cards
│   │   └── explore.tsx       # Página explorar
│   ├── _layout.tsx           # Layout raiz
│   └── +not-found.tsx        # Página 404
├── 📁 assets/                 # Recursos estáticos
│   ├── 📁 fonts/             # Fontes personalizadas
│   └── 📁 images/            # Imagens e ícones
├── 📁 components/             # Componentes reutilizáveis
│   ├── ThemedText.tsx        # Componente de texto temático
│   ├── ThemedView.tsx        # Container temático
│   ├── HelloWave.tsx         # Componente animado
│   └── ui/                   # Componentes de interface
├── 📁 constants/              # Constantes e configurações
├── 📁 hooks/                  # Hooks personalizados
├── 📄 CARDS_CORRETOS_FINAL.md # Guia completo dos components
├── 📄 package.json           # Dependências e scripts
└── 📄 README.md              # Documentação
```

---

## 🎓 **Como Usar para Estudos**

### 📚 **1. Exploração Visual**
- Navegue pelos cards na tela principal
- Interaja com cada componente para ver seu comportamento
- Observe os diferentes estilos e layouts

### 💻 **2. Análise de Código**
- Examine o arquivo `app/(tabs)/index.tsx` para ver implementações
- Consulte o arquivo `CARDS_CORRETOS_FINAL.md` para exemplos de código
- Compare diferentes abordagens de styling

### 🖼️ **3. Criação de Material de Estudo**
- Tire screenshots dos componentes funcionando
- Use as descrições do arquivo de cards para criar fichas
- Implemente variações dos componentes em projetos próprios

---

## 📖 **Guia de Componentes**

Consulte o arquivo **`CARDS_CORRETOS_FINAL.md`** para:
- ✅ Código completo de cada componente
- ✅ Descrições detalhadas de funcionalidades  
- ✅ Exemplos visuais esperados
- ✅ Dicas de implementação
- ✅ Organização por categorias

---

## 🛠️ **Scripts Disponíveis**

| Comando | Descrição |
|---------|-----------|
| `npm start` | Inicia o servidor Expo |
| `npm run android` | Executa no emulador Android |
| `npm run ios` | Executa no simulador iOS |
| `npm run web` | Executa no navegador |
| `npm run lint` | Executa verificação de código |
| `npm run reset-project` | Reseta para projeto em branco |

---

## 🎯 **Objetivos Pedagógicos Alcançados**

- ✅ **Compreensão Prática** de componentes React Native
- ✅ **Experiência Hands-on** com Expo e TypeScript
- ✅ **Conhecimento Visual** de diferentes padrões de UI
- ✅ **Entendimento de State Management** com hooks
- ✅ **Familiarização com Styling** usando StyleSheet
- ✅ **Conceitos de Layout** com Flexbox
- ✅ **Integração de Componentes** personalizados

---

## 🤝 **Contribuições**

Este é um projeto acadêmico, mas sugestões são bem-vindas:

1. Fork o projeto
2. Crie sua feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📄 **Licença**

Este projeto é destinado para fins educacionais como parte do curso de Programação para Dispositivos Móveis.

---

## 👨‍💻 **Autor**

Desenvolvido como atividade acadêmica para estudos de React Native + Expo

---

## 📚 **Recursos Adicionais**

- [Documentação React Native](https://reactnative.dev/docs/getting-started)
- [Documentação Expo](https://docs.expo.dev/)
- [Guia TypeScript](https://www.typescriptlang.org/docs/)
- [Expo Router Guide](https://docs.expo.dev/router/introduction/)

---

<div align="center">
  
  **⭐ Se este projeto foi útil para seus estudos, considere dar uma estrela!**
  
  *Desenvolvido com ❤️ para aprendizado em React Native*

</div>
