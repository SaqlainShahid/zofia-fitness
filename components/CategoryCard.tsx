import React from "react";
import { StyleSheet, Text, TouchableOpacity, ImageBackground } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import colors from "@/constants/colors";

interface CategoryCardProps {
  title: string;
  image: string;
  onPress: () => void;
  opacity?: number;
  testID?: string;
  isFeatured?: boolean;
  isBootyLift?: boolean;
  isSmallCard?: boolean;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, image, onPress, opacity = 0.8, testID, isFeatured = false, isBootyLift = false, isSmallCard = false }) => {
  return (
    <TouchableOpacity 
      style={[
        styles.container, 
        isFeatured && styles.featuredContainer,
        isBootyLift && styles.bootyLiftContainer,
        isSmallCard && styles.smallCardContainer,
        { opacity }
      ]} 
      onPress={onPress}
      activeOpacity={0.9}
      testID={testID}
    >
      <ImageBackground
        source={{ uri: image }}
        style={[
          styles.imageBackground, 
          isFeatured && styles.featuredImageBackground,
          isBootyLift && styles.bootyLiftImageBackground,
          isSmallCard && styles.smallCardImageBackground
        ]}
        imageStyle={[
          styles.image, 
          isFeatured && styles.featuredImage,
          isBootyLift && styles.bootyLiftImage,
          isSmallCard && styles.smallCardImage
        ]}
      >
        <LinearGradient
          colors={
            isBootyLift 
              ? ["rgba(0,0,0,0.1)", "rgba(0,0,0,0.7)"]
              : isFeatured 
              ? ["rgba(255,105,180,0.2)", "rgba(0,0,0,0.7)"] 
              : ["rgba(0,0,0,0.1)", "rgba(0,0,0,0.6)"]
          }
          style={[
            styles.gradient, 
            isBootyLift && styles.bootyLiftGradient,
            isSmallCard && styles.smallCardGradient
          ]}
        >
          <Text style={[
            styles.title, 
            isFeatured && styles.featuredTitle,
            isBootyLift && styles.bootyLiftTitle,
            isSmallCard && styles.smallCardTitle
          ]}>{title}</Text>
          {isFeatured && (
            <Text style={styles.featuredBadge}>✨ FEATURED</Text>
          )}
          {isBootyLift && (
            <Text style={styles.bootyLiftBadge}>🍑 PREMIUM</Text>
          )}
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 120,
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  featuredContainer: {
    height: 140,
    borderWidth: 2,
    borderColor: colors.primary,
    elevation: 8,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    marginBottom: 16,
  },
  imageBackground: {
    width: "100%",
    height: "100%",
    justifyContent: "flex-end",
  },
  featuredImageBackground: {
    transform: [{ scale: 1.02 }],
  },
  image: {
    borderRadius: 12,
  },
  featuredImage: {
    borderRadius: 10,
  },
  gradient: {
    width: "100%",
    height: "100%",
    justifyContent: "flex-end",
    padding: 12,
  },
  title: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: "700",
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  featuredBadge: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "700",
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginTop: 4,
  },
  bootyLiftContainer: {
    height: 280,
    width: "100%",
    alignSelf: "flex-start",
    borderWidth: 2,
    borderColor: colors.primary,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: "transparent",
  },
  bootyLiftImageBackground: {
    transform: [{ scale: 1.05 }],
  },
  bootyLiftImage: {
    borderRadius: 13,
  },
  bootyLiftGradient: {
    justifyContent: "flex-end",
    alignItems: "flex-start",
    padding: 16,
  },
  bootyLiftTitle: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "left",
    textShadowColor: "rgba(0,0,0,0.9)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    marginBottom: 8,
  },
  bootyLiftBadge: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "800",
    backgroundColor: "rgba(255,255,255,0.95)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  smallCardContainer: {
    height: 280,
    width: "100%",
    borderRadius: 16,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  smallCardImageBackground: {
    justifyContent: "flex-end",
    transform: [{ scale: 1.02 }],
  },
  smallCardImage: {
    borderRadius: 14,
  },
  smallCardGradient: {
    padding: 16,
    justifyContent: "flex-end",
    alignItems: "flex-start",
  },
  smallCardTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "left",
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    lineHeight: 24,
  },
});

export default CategoryCard;