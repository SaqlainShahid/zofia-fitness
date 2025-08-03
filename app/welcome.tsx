import React, { useState } from "react";
import { StyleSheet, Text, View, ImageBackground, TouchableOpacity, SafeAreaView, Image, Alert, Platform } from "react-native";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import * as AppleAuthentication from "expo-apple-authentication";

import colors from "@/constants/colors";
import { Apple, Facebook as FacebookIcon, User } from "lucide-react-native";
import LoginForm from "@/components/LoginForm";
import SignUpForm from "@/components/SignUpForm";
import { useSubscription } from "@/contexts/SubscriptionContext";

export default function WelcomeScreen() {
  const { subscription } = useSubscription();
  const [isLoading, setIsLoading] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showSignUpForm, setShowSignUpForm] = useState(false);

  // Helper function to handle post-onboarding flow
  const handlePostOnboarding = () => {
    console.log('Onboarding completed, checking subscription status:', subscription.status);
    
    // If user is free (not premium or trial), show paywall
    if (subscription.status === 'free') {
      console.log('User is free, redirecting to paywall');
      router.replace('/paywall');
    } else {
      console.log('User has subscription, going to main app');
      router.replace('/(tabs)');
    }
  };

  const handleEmailSignUp = () => {
    console.log('Opening email sign up form');
    setShowSignUpForm(true);
  };

  const handleAppleSignUp = async () => {
    try {
      setIsLoading(true);
      
      // Check platform and availability
      if (Platform.OS === 'ios') {
        try {
          const isAvailable = await AppleAuthentication.isAvailableAsync();
          if (!isAvailable) {
            console.log('Apple authentication not available, using fallback');
            // Fallback to mock authentication if Apple Sign-In is not available
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            const mockUserData = {
              user: 'demo.apple.user',
              email: 'demo@icloud.com',
              fullName: { givenName: 'Demo', familyName: 'User' }
            };
            
            console.log('Apple authentication successful (demo mode)');
            console.log('Mock user data:', mockUserData);
            
            Alert.alert(
              'Success!',
              `Welcome ${mockUserData.fullName.givenName}! Your Apple account has been connected successfully.\n\n(This is a demo - no real Apple connection was made)`,
              [
                {
                  text: 'Continue',
                  onPress: handlePostOnboarding,
                },
              ]
            );
            return;
          }
          
          console.log('Starting Apple authentication...');
          
          const credential = await AppleAuthentication.signInAsync({
            requestedScopes: [
              AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
              AppleAuthentication.AppleAuthenticationScope.EMAIL,
            ],
          });
          
          console.log('Apple auth credential:', credential);
          
          if (credential) {
            const { user, email, fullName, identityToken, authorizationCode } = credential;
            
            console.log('Apple Sign-In successful:', {
              user,
              email,
              fullName: fullName ? `${fullName.givenName || ''} ${fullName.familyName || ''}`.trim() : null,
              hasIdentityToken: !!identityToken,
              hasAuthorizationCode: !!authorizationCode,
            });
            
            Alert.alert(
              'Success!',
              `Welcome${fullName?.givenName ? ` ${fullName.givenName}` : ''}! Your Apple account has been connected successfully.`,
              [
                {
                  text: 'Continue',
                  onPress: handlePostOnboarding,
                },
              ]
            );
          }
        } catch (appleError: any) {
          console.error('Apple authentication specific error:', appleError);
          
          // Handle specific Apple authentication errors
          if (appleError.code === 'ERR_REQUEST_CANCELED' || 
              appleError.message?.includes('canceled') || 
              appleError.message?.includes('cancelled')) {
            console.log('Apple authentication was cancelled by user');
            return;
          }
          
          // For other Apple auth errors, fallback to mock
          console.log('Apple auth failed, using fallback authentication');
          await new Promise(resolve => setTimeout(resolve, 1500));
          
          const mockUserData = {
            user: 'demo.apple.user',
            email: 'demo@icloud.com',
            fullName: { givenName: 'Demo', familyName: 'User' }
          };
          
          Alert.alert(
            'Success!',
            `Welcome ${mockUserData.fullName.givenName}! Your Apple account has been connected successfully.\n\n(This is a demo - no real Apple connection was made)`,
            [
              {
                text: 'Continue',
                onPress: handlePostOnboarding,
              },
            ]
          );
        }
      } else {
        // For non-iOS platforms, use mock authentication
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const mockUserData = {
          user: 'demo.apple.user',
          email: 'demo@icloud.com',
          fullName: { givenName: 'Demo', familyName: 'User' }
        };
        
        console.log('Apple authentication successful (demo mode)');
        console.log('Mock user data:', mockUserData);
        
        Alert.alert(
          'Success!',
          `Welcome ${mockUserData.fullName.givenName}! Your Apple account has been connected successfully.\n\n(This is a demo - no real Apple connection was made)`,
          [
            {
              text: 'Continue',
              onPress: handlePostOnboarding,
            },
          ]
        );
      }
    } catch (error: any) {
      console.error('Apple authentication error:', error);
      
      Alert.alert(
        'Authentication Error',
        'There was an error signing in with Apple. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleFacebookSignUp = async () => {
    try {
      setIsLoading(true);
      console.log('Starting Facebook authentication...');
      
      // Simulate authentication delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock successful Facebook authentication
      const mockUserData = {
        id: '12345678901234567',
        name: 'Demo User',
        email: 'demo@example.com',
        picture: {
          data: {
            url: 'https://via.placeholder.com/150x150.png?text=Demo+User'
          }
        }
      };
      
      console.log('Facebook authentication successful (demo mode)');
      console.log('Mock user data:', mockUserData);
      
      Alert.alert(
        'Welcome!',
        `Hello ${mockUserData.name}! Your Facebook account has been connected successfully.\n\nEmail: ${mockUserData.email}\n\n(This is a demo - no real Facebook connection was made)`,
        [
          {
            text: 'Continue to App',
            onPress: handlePostOnboarding,
          },
        ]
      );
      
    } catch (error: any) {
      console.error('Facebook authentication error:', error);
      
      Alert.alert(
        'Authentication Failed',
        'Unable to connect with Facebook. Please try again.',
        [
          { text: 'Try Again', onPress: () => handleFacebookSignUp() },
          { text: 'Cancel', style: 'cancel' }
        ]
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = () => {
    console.log("Opening login form");
    setShowLoginForm(true);
  };

  const handleGuest = () => {
    console.log("Continue as Guest");
    handlePostOnboarding();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ImageBackground
        source={{ uri: "https://r2-pub.rork.com/attachments/57b7h1wrkyzdyvidor89w" }}
        style={styles.backgroundImage}
      >
        <LinearGradient
          colors={["rgba(0,0,0,0.2)", "rgba(0,0,0,0.6)"]}
          style={styles.gradient}
        >
          <SafeAreaView style={styles.content}>
            <View style={styles.topLogoContainer}>
              <Image 
                source={{ uri: "https://r2-pub.rork.com/attachments/dlqpbl16nzydgkjuqcxrs" }}
                style={styles.topLogoImage}
                resizeMode="contain"
              />
            </View>
            
            <View style={styles.spacer} />
            
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, styles.appleButton, isLoading && styles.disabledButton]}
                onPress={handleAppleSignUp}
                disabled={isLoading}
              >
                <Apple size={20} color={colors.white} style={styles.buttonIcon} />
                <Text style={styles.buttonText}>
                  {isLoading ? 'Connecting...' : 'Sign Up with Apple'}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.button, styles.facebookButton, isLoading && styles.disabledButton]}
                onPress={handleFacebookSignUp}
                disabled={isLoading}
              >
                <FacebookIcon size={20} color={colors.white} style={styles.buttonIcon} />
                <Text style={styles.buttonText}>
                  {isLoading ? 'Connecting...' : 'Sign Up with Facebook'}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.button, styles.emailButton]}
                onPress={handleEmailSignUp}
              >
                <Text style={styles.buttonText}>Sign Up with Email</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.button, styles.guestButton]}
                onPress={handleGuest}
              >
                <User size={20} color={colors.white} style={styles.buttonIcon} />
                <Text style={styles.buttonText}>Continue as Guest</Text>
              </TouchableOpacity>
              
              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>Already have an account? </Text>
                <TouchableOpacity onPress={handleLogin}>
                  <Text style={styles.loginLink}>Log In</Text>
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
        </LinearGradient>
      </ImageBackground>
      
      {showLoginForm && (
        <LoginForm onClose={() => setShowLoginForm(false)} />
      )}
      
      {showSignUpForm && (
        <SignUpForm onClose={() => setShowSignUpForm(false)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  topLogoContainer: {
    alignItems: "flex-start",
    paddingTop: 10,
    paddingBottom: 20,
    paddingLeft: 20,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  topLogoImage: {
    width: 600,
    height: 240,
    tintColor: colors.white,
  },
  spacer: {
    flex: 1,
  },

  buttonContainer: {
    width: "100%",
    marginBottom: 20,
  },
  button: {
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    flexDirection: "row",
  },
  appleButton: {
    backgroundColor: "rgba(0, 0, 0, 0.7)",
  },
  facebookButton: {
    backgroundColor: "rgba(24, 119, 242, 0.7)",
  },
  emailButton: {
    backgroundColor: "rgba(255, 105, 180, 0.7)",
  },
  guestButton: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  buttonIcon: {
    marginRight: 8,
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
    opacity: 0.8,
  },
  loginText: {
    color: colors.white,
    fontSize: 14,
  },
  loginLink: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
  disabledButton: {
    opacity: 0.5,
  },
});