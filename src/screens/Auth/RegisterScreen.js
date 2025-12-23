import React, { useState, useEffect, useRef } from 'react';
import { 
  View, Text, TextInput, Pressable, StyleSheet, Animated,
  ScrollView, KeyboardAvoidingView, Platform, Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants/theme';

export default function RegisterScreen() {
  const navigation = useNavigation();

  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const trophyRotate = useRef(new Animated.Value(0)).current;
  const [buttonScale] = useState(new Animated.Value(1));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 50, friction: 7, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.timing(trophyRotate, { toValue: 1, duration: 3000, useNativeDriver: true })
    ).start();
  }, []);

  const spin = trophyRotate.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  const handlePressIn = () => Animated.spring(buttonScale, { toValue: 0.95, useNativeDriver: true }).start();
  const handlePressOut = () => Animated.spring(buttonScale, { toValue: 1, useNativeDriver: true }).start();

 const handleRegister = async () => {
  if (!email || !password || !confirmPassword) {
    Alert.alert('Error', 'Please fill all fields');
    return;
  }

  if (password !== confirmPassword) {
    Alert.alert('Error', 'Passwords do not match');
    return;
  }

   try {
    const response = await fetch('http://192.168.100.201:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      const userId = data.userId; // الحصول على الـ ID من الرد
console.log('Registered User ID:', userId);
      // إرسال الـ userId إلى HomeScreen عبر AppNavigator
      navigation.replace('AppNavigator', {
  screen: 'Home',        // 👈 مهم جدًا
  params: { userId },   // 👈 هنا فقط يوصل
});

    } else {
      Alert.alert('Error', data.error || 'Something went wrong');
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

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          {/* Header */}
          <View style={styles.header}>
            <Animated.Text style={[styles.trophyIcon, { transform: [{ rotate: spin }] }]}>🏆</Animated.Text>
            <Text style={styles.title}>Join the Challenge</Text>
            <Text style={styles.subtitle}>Create your champion account</Text>
            <View style={styles.divider} />
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>📧 Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="your@email.com"
                placeholderTextColor="#a78bfa"
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>🔒 Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor="#a78bfa"
                secureTextEntry
                style={styles.input}
              />
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>🔐 Confirm Password</Text>
              <TextInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="••••••••"
                placeholderTextColor="#a78bfa"
                secureTextEntry
                style={styles.input}
              />
            </View>
          </View>

          {/* Register Button */}
          <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
            <Pressable
              style={styles.button}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              onPress={handleRegister}
            >
              <Text style={styles.buttonText}>🚀 START YOUR JOURNEY</Text>
            </Pressable>
          </Animated.View>

          {/* Login Link */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Already a champion? </Text>
            <Pressable onPress={() => navigation.navigate('Login')}>
              <Text style={styles.link}>Login</Text>
            </Pressable>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a0b2e' },
  backgroundPattern: { position: 'absolute', width: '100%', height: '100%' },
  circle: { position: 'absolute', borderRadius: 1000, opacity: 0.1 },
  circle1: { width: 300, height: 300, backgroundColor: '#7c3aed', top: -100, right: -100 },
  circle2: { width: 200, height: 200, backgroundColor: '#ec4899', bottom: 100, left: -50 },
  circle3: { width: 150, height: 150, backgroundColor: '#fbbf24', top: '40%', right: -30 },
  scrollContent: { flexGrow: 1, paddingVertical: 60 },
  content: { flex: 1, padding: 24 },
  header: { alignItems: 'center', marginBottom: 35 },
  trophyIcon: { fontSize: 60, marginBottom: 15 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#ffffff', marginBottom: 5, textShadowColor: 'rgba(236, 72, 153, 0.5)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 10 },
  subtitle: { fontSize: 15, color: '#a78bfa', marginBottom: 15, fontWeight: '500' },
  divider: { width: 60, height: 4, backgroundColor: '#fbbf24', borderRadius: 2, marginTop: 10 },
  formContainer: { marginBottom: 20 },
  inputWrapper: { marginBottom: 18 },
  inputLabel: { color: '#e9d5ff', fontSize: 14, fontWeight: '600', marginBottom: 8, marginLeft: 5 },
  input: { backgroundColor: 'rgba(236, 72, 153, 0.15)', borderWidth: 2, borderColor: 'rgba(236, 72, 153, 0.3)', color: '#ffffff', borderRadius: 15, padding: 16, fontSize: 16 },
  button: { backgroundColor: '#ec4899', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 10, shadowColor: '#ec4899', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 15, elevation: 10 },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 25, alignItems: 'center', marginBottom: 20 },
  footerText: { color: '#a78bfa', fontSize: 14 },
  link: { color: '#fbbf24', fontSize: 14, fontWeight: 'bold' },
});