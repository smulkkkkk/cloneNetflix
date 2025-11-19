import React from "react";
import { View, Text, ScrollView, Image } from "react-native";

export default function Carrossel({ title, data }: any) {
  return (
    <View style={{ marginTop: 20 }}>
      <Text
        style={{
          color: "white",
          fontSize: 22,
          fontWeight: "bold",
          marginLeft: 10,
          marginBottom: 10,
        }}
      >
        {title}
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {data.map((url: string, index: number) => (
          <Image
            key={index}
            source={{ uri: url }}
            style={{
              width: 120,
              height: 180,
              borderRadius: 6,
              marginRight: 10,
              marginLeft: index === 0 ? 10 : 0,
            }}
          />
        ))}
      </ScrollView>
    </View>
  );
}
