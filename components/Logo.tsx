import React from "react";
import { StyleSheet, View, Image } from "react-native";

interface LogoProps {
  size?: "small" | "medium" | "large";
  testID?: string;
}

const Logo: React.FC<LogoProps> = ({ 
  size = "medium", 
  testID 
}) => {
  const logoSize = size === "small" ? 80 : size === "medium" ? 120 : 160;
  
  return (
    <View style={styles.container} testID={testID}>
      <Image 
        source={{ uri: "https://r2-pub.rork.com/attachments/izbpv8z05kjoge8vntl30" }}
        style={[styles.logo, { width: logoSize, height: logoSize * 0.6 }]}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    // Dynamic sizing handled in component
  },
});

export default Logo;