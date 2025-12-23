import React, { useState, useEffect, useRef } from 'react';
import { 
  View, Text, TextInput, Pressable, StyleSheet, Animated,
  Dimensions, KeyboardAvoidingView, Platform, Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS } from '../../constants/theme';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const ballAnim = useRef(new Animated.Value(0)).current;
  const [buttonScale] = useState(new Animated.Value(1));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 50, friction: 7, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(ballAnim, { toValue: -20, duration: 500, useNativeDriver: true }),
        Animated.timing(ballAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const handlePressIn = () => Animated.spring(buttonScale, { toValue: 0.95, useNativeDriver: true }).start();
  const handlePressOut = () => Animated.spring(buttonScale, { toValue: 1, useNativeDriver: true }).start();

  // تسجيل الدخول
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    try {
      const response = await fetch('http://192.168.100.201:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Success', 'Logged in successfully!');
        navigation.replace('AppNavigator'); // توجه إلى الـ Tab Navigato
      } else {
        Alert.alert('Error', data.error || 'Invalid credentials');
      }
    } catch (err) {
      Alert.alert('Network Error', 'Cannot reach server. Check your IP and port.');
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.backgroundPattern}>
        <View style={[styles.circle, styles.circle1]} />
        <View style={[styles.circle, styles.circle2]} />
        <View style={[styles.circle, styles.circle3]} />
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }, { scale: scaleAnim }] }]}>
        {/* Header */}
        <View style={styles.header}>
          <Animated.View style={{ transform: [{ translateY: ballAnim }] }}>
            <Text style={styles.footballEmoji}>⚽</Text>
          </Animated.View>
          <Text style={styles.title}>Arab Clash</Text>
          <Text style={styles.subtitle}>Football Challenges</Text>
          <View style={styles.divider} />
        </View>

        {/* Form */}
        <View style={styles.formContainer}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            placeholderTextColor={COLORS.textLight}
            style={[styles.input, { borderColor: COLORS.secondary }]}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor={COLORS.textLight}
            style={[styles.input, { borderColor: COLORS.secondary }]}
            secureTextEntry
          />
        </View>

        {/* Login Button */}
        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          <Pressable
            style={[styles.button, { backgroundColor: COLORS.secondary }]}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={handleLogin}
          >
            <Text style={styles.buttonText}> LOGIN</Text>
          </Pressable>
        </Animated.View>

        {/* Register Link */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <Pressable onPress={() => navigation.navigate('Register')}>
            <Text style={styles.link}>Register Now</Text>
          </Pressable>
        </View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  backgroundPattern: { position: 'absolute', width: '100%', height: '100%' },
  circle: { position: 'absolute', borderRadius: 1000, opacity: 0.1 },
  circle1: { width: 300, height: 300, backgroundColor: '#7c3aed', top: -100, right: -100 },
  circle2: { width: 200, height: 200, backgroundColor: '#ec4899', bottom: -50, left: -50 },
  circle3: { width: 150, height: 150, backgroundColor: '#fbbf24', top: '50%', right: -30 },
  content: { flex: 1, padding: 24, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 40 },
  footballEmoji: { fontSize: 60, marginBottom: 15 },
  title: { fontSize: 38, fontWeight: 'bold', color: '#ffffff', marginBottom: 5, textShadowColor: 'rgba(124, 58, 237, 0.5)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 10 },
  subtitle: { fontSize: 16, color: '#a78bfa', marginBottom: 15, fontWeight: '500' },
  divider: { width: 60, height: 4, backgroundColor: '#fbbf24', borderRadius: 2, marginTop: 10 },
  formContainer: { marginBottom: 20, gap: 12 },
  input: { borderWidth: 2, borderRadius: 12, padding: 14, fontSize: 16, color: COLORS.text },
  button: { padding: 18, borderRadius: 12, alignItems: 'center', marginVertical: 10 },
  buttonText: { color: COLORS.text, fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 25, alignItems: 'center' },
  footerText: { color: COLORS.textLight },
  link: { color: COLORS.secondary, fontWeight: 'bold' },
});
