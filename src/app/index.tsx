import { useState } from "react";
import {
  Platform,
  Image,
  ScrollView,
  StyleSheet,
  View,
  Text,
  KeyboardAvoidingView,
  Alert,
} from "react-native";
import { Link } from "expo-router";

import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

export default function Index() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    function handleSignIn() {
        if(!email.trim() || !password.trim()) {
        Alert.alert("Entrar", "Digite email e senha para entrar!");
        } else{
        Alert.alert("Bem-vindo!", `Login com email: ${email}!`)}
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.select({ ios: "padding", android: "height" })}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <Image
            source={require("@/assets/img1.png")}
            style={styles.illustration}
          />
          <Text style={styles.title}>Entrar</Text>
          <Text style={styles.subtitle}>
            Acesse sua conta com email e senha.
          </Text>
          <View style={styles.form}>
            <Input placeholder="Email" keyboardType="email-address" onChangeText={setEmail}/>
            <Input placeholder="Senha" secureTextEntry onChangeText={setPassword}/>
            <Button label="Entrar" onPress={handleSignIn} />
          </View>

          <Text style={styles.footerText}>
            Não tem uma conta?{" "}
            <Link href="/signup" style={styles.footerLink}>
              Cadastre-se Aqui
            </Link>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDFDFD",
    padding: 32,
  },
  illustration: {
    width: "100%",
    height: 330,
    resizeMode: "contain",
    marginTop: 62,
  },
  title: {
    fontSize: 32,
    fontWeight: 900,
  },
  subtitle: {
    fontSize: 16,
  },
  form: {
    marginTop: 24,
    gap: 12,
  },
  footerText: {
    textAlign: "center",
    marginTop: 24,
    color: "#585860",
  },
  footerLink: {
    color: "#032AD7",
    fontWeight: 700,
  },
});
