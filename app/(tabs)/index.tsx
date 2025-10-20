import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useMemo, useState } from "react";
import { Button, StyleSheet, Text, View, ViewStyle } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Modal } from "react-native-reanimated-modal";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const baseStyles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    padding: 20,
    margin: 30,
    borderRadius: 15,
    gap: 10,
    textAlign: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: 700,
    textAlign: "center",
  },
  description: { textAlign: "center", fontWeight: 400, lineHeight: 20 },
  buttonGroup: {
    gap: 10,
    marginTop: 5,
  },
});
const HomeScreen = () => {
  const [visible, setVisible] = useState(false);

  const insets = useSafeAreaInsets();

  const containerStyles = useMemo<ViewStyle[]>(
    () => [
      baseStyles.container,
      styles.container,
      {
        paddingBottom: insets.bottom > 30 ? insets.bottom : 30,
      },
    ],
    [insets.bottom]
  );

  return (
    <GestureHandlerRootView>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Button title="Show Modal" onPress={() => setVisible(true)} />

        <Modal
          visible={visible}
          swipe={{ directions: ["down"], threshold: 150 }}
          style={styles.root}
          animation={{ type: "slide", duration: 300 }}
          onBackdropPress={() => {
            setVisible(false);
          }}
        >
          <StatusBar style="light" animated />

          <View style={containerStyles}>
            <View style={styles.content}>
              <Text style={styles.emoji}>👋</Text>
              <Text style={baseStyles.title}>Bottom Half Example</Text>
              <Text style={baseStyles.description}>
                This modal appears at the bottom half of the screen. It is
                designed to be used for quick actions or additional information
                without taking up the entire screen.
              </Text>
            </View>
            <Button
              title="Close"
              onPress={() => {
                setVisible(false);
                router.push("/popover");
              }}
            />
          </View>
        </Modal>
      </View>
    </GestureHandlerRootView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  root: { justifyContent: "flex-end" },
  grabWrapper: {
    paddingTop: 50,
    paddingBottom: 8,
    alignItems: "center",
    opacity: 0.5,
  },
  grap: {
    backgroundColor: "white",
    height: 6,
    width: 40,
    borderRadius: 3,
  },
  container: {
    justifyContent: "center",
    padding: 30,
    margin: 0,
    borderRadius: 24,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  content: { marginVertical: 20, gap: 10 },
  emoji: { textAlign: "center", fontSize: 48, marginBottom: 10 },
});
