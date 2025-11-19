import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { styles } from "./style";

export default function Login({ navigation }: any) {
  const fade = useRef(new Animated.Value(0)).current;
  const [remember, setRemember] = React.useState(false);


  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: "padding", android: undefined })}
      style={styles.wrapper}
    >
      <Animated.View style={[styles.container, { opacity: fade }]}>
        <Image
          source={require("../../../assets/images/logoNetflix.png")}
          style={styles.logo}
        />

        <Text style={styles.title}>Entrar</Text>

        <TextInput
          placeholder="Email ou número de celular"
          placeholderTextColor="#9a9a9a"
          style={styles.input}
        />

        <TextInput
          placeholder="Senha"
          placeholderTextColor="#9a9a9a"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.replace("Tabs")}
        >
          <Text style={styles.primaryButtonText}>Entrar</Text>
        </TouchableOpacity>

        <View style={styles.row}>
          <TouchableOpacity
            onPress={() => setRemember(!remember)}
            style={[styles.checkbox, remember && { backgroundColor: "#E50914" }]}
          />
          <Text style={styles.remember}>Lembre-se de mim</Text>
        </View>

        <TouchableOpacity>
          <Text style={styles.forgot}>Esqueceu a senha?</Text>
        </TouchableOpacity>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}
