import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Camera, Upload, Utensils } from "lucide-react-native";
import colors from "@/constants/colors";
import { trpc } from "@/lib/trpc";

interface FoodAnalysis {
  foods?: {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    confidence: number;
  }[];
  totalCalories?: number;
  totalProtein?: number;
  totalCarbs?: number;
  totalFat?: number;
  message?: string;
}

export default function FoodScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<FoodAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeFoodMutation = trpc.food.analyze.useMutation({
    onSuccess: (data: FoodAnalysis) => {
      setAnalysis(data);
      setIsAnalyzing(false);
    },
    onError: (error: { message?: string }) => {
      Alert.alert("Error", error.message || "Failed to analyze food");
      setIsAnalyzing(false);
    },
  });

  const pickImageFromLibrary = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "Please grant camera roll permissions to use this feature.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setSelectedImage(result.assets[0].uri);
      setAnalysis(null);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "Please grant camera permissions to use this feature.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setSelectedImage(result.assets[0].uri);
      setAnalysis(null);
    }
  };

  const analyzeFood = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    try {
      // For demo purposes, using a sample food image URL
      // In production, you would upload the local image to a server first
      const demoImageUrl = "https://upload.wikimedia.org/wikipedia/commons/b/bd/Breakfast_foods.jpg";
      
      await analyzeFoodMutation.mutateAsync({
        imageUrl: demoImageUrl,
        lang: "en",
      });
    } catch (error) {
      console.error("Analysis failed:", error);
    }
  };

  const resetAnalysis = () => {
    setSelectedImage(null);
    setAnalysis(null);
    setIsAnalyzing(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Utensils size={32} color={colors.primary} />
        <Text style={styles.title}>Food Analysis</Text>
        <Text style={styles.subtitle}>Take a photo or upload an image to analyze your meal</Text>
      </View>

      {!selectedImage ? (
        <View style={styles.actionContainer}>
          <TouchableOpacity style={styles.actionButton} onPress={takePhoto}>
            <Camera size={24} color={colors.white} />
            <Text style={styles.actionButtonText}>Take Photo</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={pickImageFromLibrary}>
            <Upload size={24} color={colors.white} />
            <Text style={styles.actionButtonText}>Upload Image</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.imageContainer}>
          <Image source={{ uri: selectedImage }} style={styles.selectedImage} />
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.secondaryButton} onPress={resetAnalysis}>
              <Text style={styles.secondaryButtonText}>Choose Different Image</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.primaryButton, isAnalyzing && styles.disabledButton]} 
              onPress={analyzeFood}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <ActivityIndicator size="small" color={colors.white} />
              ) : (
                <Text style={styles.primaryButtonText}>Analyze Food</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      )}

      {analysis && (
        <View style={styles.analysisContainer}>
          <Text style={styles.analysisTitle}>Analysis Results</Text>
          
          {analysis.message && (
            <Text style={styles.analysisMessage}>{analysis.message}</Text>
          )}
          
          {analysis.totalCalories && (
            <View style={styles.totalNutrition}>
              <Text style={styles.totalTitle}>Total Nutrition</Text>
              <View style={styles.nutritionGrid}>
                <View style={styles.nutritionItem}>
                  <Text style={styles.nutritionValue}>{Math.round(analysis.totalCalories)}</Text>
                  <Text style={styles.nutritionLabel}>Calories</Text>
                </View>
                <View style={styles.nutritionItem}>
                  <Text style={styles.nutritionValue}>{Math.round(analysis.totalProtein || 0)}g</Text>
                  <Text style={styles.nutritionLabel}>Protein</Text>
                </View>
                <View style={styles.nutritionItem}>
                  <Text style={styles.nutritionValue}>{Math.round(analysis.totalCarbs || 0)}g</Text>
                  <Text style={styles.nutritionLabel}>Carbs</Text>
                </View>
                <View style={styles.nutritionItem}>
                  <Text style={styles.nutritionValue}>{Math.round(analysis.totalFat || 0)}g</Text>
                  <Text style={styles.nutritionLabel}>Fat</Text>
                </View>
              </View>
            </View>
          )}
          
          {analysis.foods && analysis.foods.length > 0 && (
            <View style={styles.foodsList}>
              <Text style={styles.foodsTitle}>Detected Foods</Text>
              {analysis.foods.map((food, index) => (
                <View key={index} style={styles.foodItem}>
                  <Text style={styles.foodName}>{food.name}</Text>
                  <View style={styles.foodNutrition}>
                    <Text style={styles.foodNutritionText}>
                      {Math.round(food.calories)} cal • {Math.round(food.protein)}g protein
                    </Text>
                    <Text style={styles.confidenceText}>
                      {Math.round(food.confidence * 100)}% confidence
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fce7f3",
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold" as const,
    marginTop: 10,
    marginBottom: 8,
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textLight,
    textAlign: "center",
    lineHeight: 22,
  },
  actionContainer: {
    gap: 16,
    marginBottom: 30,
  },
  actionButton: {
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  actionButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600" as const,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  selectedImage: {
    width: "100%",
    height: 250,
    borderRadius: 12,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  primaryButton: {
    backgroundColor: colors.primary,
    flex: 1,
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600" as const,
  },
  secondaryButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.primary,
    flex: 1,
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "600" as const,
  },
  disabledButton: {
    opacity: 0.6,
  },
  analysisContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
  },
  analysisTitle: {
    fontSize: 22,
    fontWeight: "bold" as const,
    color: colors.text,
    marginBottom: 16,
    textAlign: "center",
  },
  analysisMessage: {
    fontSize: 16,
    color: colors.textLight,
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 22,
  },
  totalNutrition: {
    marginBottom: 24,
  },
  totalTitle: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: colors.text,
    marginBottom: 12,
  },
  nutritionGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  nutritionItem: {
    alignItems: "center",
    flex: 1,
  },
  nutritionValue: {
    fontSize: 20,
    fontWeight: "bold" as const,
    color: colors.primary,
    marginBottom: 4,
  },
  nutritionLabel: {
    fontSize: 12,
    color: colors.textLight,
    textTransform: "uppercase" as const,
  },
  foodsList: {
    marginTop: 20,
  },
  foodsTitle: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: colors.text,
    marginBottom: 12,
  },
  foodItem: {
    backgroundColor: "#f8fafc",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  foodName: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: colors.text,
    marginBottom: 6,
    textTransform: "capitalize" as const,
  },
  foodNutrition: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  foodNutritionText: {
    fontSize: 14,
    color: colors.textLight,
  },
  confidenceText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: "500" as const,
  },
});