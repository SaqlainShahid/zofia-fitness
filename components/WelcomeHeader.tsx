import React from "react";
import { StyleSheet, Text, View, ImageBackground } from "react-native";
import colors from "@/constants/colors";

interface WelcomeHeaderProps {
  testID?: string;
}

const WelcomeHeader: React.FC<WelcomeHeaderProps> = ({ testID }) => {
  return (
    <View style={styles.container} testID={testID}>
      <ImageBackground
        source={{ uri: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop" }}
        style={styles.imageBackground}
      >
        <View style={styles.overlay}>
          <Text style={styles.title}>Welcome to Sweat!</Text>
          <Text style={styles.subtitle}>
            With support from millions, tap into our motivation and find your strength.
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 200,
    marginBottom: 24,
    borderRadius: 12,
    overflow: "hidden",
  },
  imageBackground: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.4)",
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  title: {
    color: colors.white,
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    color: colors.white,
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
  },
});

export default WelcomeHeader;