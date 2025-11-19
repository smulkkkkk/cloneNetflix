import React from "react";
import { View, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/AppNavigation"; 

type Props = NativeStackScreenProps<RootStackParamList, "Player">;

export default function Player({ navigation, route }: Props) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ color: "#fff" }}>Player funcionando!</Text>
    </View>
  );
}
