import React from "react";
import { ScrollView } from "react-native";
import { styles } from "./style";
import HeroBanner from "./HeroBanner";
import Carrossel from "./Carrossel";
import api from "../../services/Api";

export default function Home() {
  return (
    <ScrollView style={styles.container}>
      <HeroBanner />

      <Carrossel title="Continuar assistindo" data={api.continuar} />
      <Carrossel title="Populares" data={api.populares} />
      <Carrossel title="Séries" data={api.series} />
      <Carrossel title="Animes" data={api.animes} />
    </ScrollView>
  );
}
