import React, { useRef, useEffect } from "react";
import { ImageBackground, Text, View, TouchableOpacity, Animated } from "react-native";
import styles from "./style";

export default function HeroBanner() {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={{ opacity: anim }}>
      <ImageBackground
        source={{
          uri: "https://i.redd.it/ctc98gifegyf1.jpeg",
        }}
        style={styles.banner}
        imageStyle={{
          resizeMode: "cover", 
        }}
      >
        <View style={styles.overlay} />

        <Text style={styles.title}>Stranger Things 5</Text>

        <View style={styles.buttons}>
          <TouchableOpacity style={styles.playButton}>
            <Text style={styles.playText}>Assistir</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoButton}>
            <Text style={styles.infoText}>Minha Lista</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </Animated.View>
  );
}
