import { Stack } from "expo-router";
import React from "react";

export default function RootLayout() {
  return (
    <Stack >
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="order" options={{ title: "Orders" }} />
    </Stack>
  );
}
