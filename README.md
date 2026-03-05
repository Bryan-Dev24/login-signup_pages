# Login / Signup Pages (React Native + Expo)

Projeto de estudo com duas telas de autenticação (`Entrar` e `Cadastrar`) usando **React Native**, **Expo** e **Expo Router**.

## Sobre o projeto

Este app demonstra:

- Navegação entre telas com `expo-router`
- Formulário de login com validação simples (campos obrigatórios)
- Interface de cadastro com campos de nome, email e senha
- Componentes reutilizaveis (`Button` e `Input`)
- Layout responsivo com `KeyboardAvoidingView` e `ScrollView`

## Tecnologias

- `expo` `~55.0.4`
- `react` `19.2.0`
- `react-native` `0.83.2`
- `expo-router` `~55.0.3`
- `typescript` `~5.9.2`

## Estrutura do projeto

```text
src/
  app/
    _layout.tsx      # Configuracao de navegacao (Stack sem header)
    index.tsx        # Tela de login
    signup.tsx       # Tela de cadastro
  components/
    Button.tsx       # Botao reutilizavel
    Input.tsx        # Input reutilizavel
  assets/
    img1.png         # Ilustracao da tela de login
    img2.png         # Ilustracao da tela de cadastro
assets/
  images/            # Icones e splash usados pelo Expo
```

## Como executar

### Pre-requisitos

- Node.js (LTS recomendado)
- npm
- Expo Go no celular (opcional) ou emulador Android/iOS

### Instalação

```bash
npm install
```

### Rodando o app

```bash
npm run start
```

Com o Metro aberto, voce pode:

- Pressionar `a` para Android
- Pressionar `i` para iOS (macOS)
- Pressionar `w` para Web

Ou usar scripts diretos:

```bash
npm run android
npm run ios
npm run web
```

## Rotas

- `/` -> tela de login (`src/app/index.tsx`)
- `/signup` -> tela de cadastro (`src/app/signup.tsx`)

## Funcionalidades atuais

- Login com estado local para `email` e `password`
- Alerta caso os campos de login estejam vazios
- Alerta de boas-vindas ao enviar login preenchido
- Links entre login e cadastro

## Melhorias sugeridas

- Adicionar validacao de email/senha no cadastro
- Integrar com backend/autenticação real
- Exibir mensagens de erro por campo
- Adicionar testes de componentes e telas

## Licença

Projeto para fins educacionais.
