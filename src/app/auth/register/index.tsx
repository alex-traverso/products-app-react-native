import { useAuthStore } from "@/presentation/auth/store/useAuthStore";
import ThemedButton from "@/presentation/theme/components/themed-button";
import ThemedLink from "@/presentation/theme/components/themed-link";
import { ThemedText } from "@/presentation/theme/components/themed-text";
import ThemedTextInput from "@/presentation/theme/components/themed-text-input";
import { useTheme } from "@/presentation/theme/hooks/use-theme";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  useWindowDimensions,
  View,
} from "react-native";

const RegisterScreen = () => {
  const { height } = useWindowDimensions();

  const { register } = useAuthStore();
  const backgroundColor = useTheme().background;

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [isPosting, setIsPosting] = useState(false);

  const onRegister = async () => {
    const { name, email, password } = form;

    console.log({ name, email, password });

    if (
      form.name.length === 0 ||
      form.email.length === 0 ||
      form.password.length === 0
    ) {
      return alert("Por favor complete todos los campos");
    }

    setIsPosting(true);
    const wasSuccessful = await register(name, email, password);
    setIsPosting(false);

    if (wasSuccessful) {
      router.replace("/");
      return;
    }

    Alert.alert("Error", "Usuario no registrado", [{ text: "OK" }]);
  };

  return (
    <>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView
          style={{ paddingHorizontal: 40, backgroundColor: backgroundColor }}
        >
          {/* Header */}
          <View
            style={{
              paddingTop: height * 0.35,
            }}
          >
            <ThemedText type="title">Crear cuenta</ThemedText>
            <ThemedText style={{ color: "grey" }}>
              Por favor crea una cuenta para continuar
            </ThemedText>
          </View>

          {/* Email y password */}
          <View style={{ marginTop: 20 }}>
            <ThemedTextInput
              placeholder="Nombre completo"
              keyboardType="default"
              autoCapitalize="words"
              icon="person-outline"
              value={form.name}
              onChangeText={(text) => setForm({ ...form, name: text })}
            />
            <ThemedTextInput
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
              icon="mail-outline"
              value={form.email}
              onChangeText={(text) => setForm({ ...form, email: text })}
            />
            <ThemedTextInput
              placeholder="Password"
              secureTextEntry
              autoCapitalize="none"
              icon="lock-closed-outline"
              value={form.password}
              onChangeText={(text) => setForm({ ...form, password: text })}
            />
          </View>

          <View style={{ marginTop: 10 }} />

          {/* Botón de inicio de sesión */}
          <ThemedButton icon="arrow-forward-outline" onPress={onRegister}>
            Crear cuenta
          </ThemedButton>

          <View style={{ marginTop: 50 }} />

          {/* Enlace a registro */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ThemedText>Ya tienes cuenta?</ThemedText>
            <ThemedLink href="/auth/login" style={{ marginHorizontal: 5 }}>
              Ingresar
            </ThemedLink>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
};

export default RegisterScreen;
