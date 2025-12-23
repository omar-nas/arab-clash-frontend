// frontend/src/components/UserInfoModal.js
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  Pressable,
  Animated,
  ScrollView,
  Dimensions,
  TextInput,
  Alert,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const knowledgeLevels = [
  { id: 1, label: 'Beginner', emoji: '🌱', color: '#10b981' },
  { id: 2, label: 'Amateur', emoji: '⚽', color: '#3b82f6' },
  { id: 3, label: 'Professional', emoji: '🏆', color: '#f59e0b' },
  { id: 4, label: 'Expert', emoji: '👑', color: '#ef4444' },
];

export default function UserInfoModal({ visible, onClose, userId }) {
  const [name, setName] = useState('');
  const [gender, setGender] = useState(null);
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  /* ================= Animations ================= */
  useEffect(() => {
    if (!visible) return;

    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [visible]);

  /* ================= Fetch Countries ================= */
  useEffect(() => {
    if (!visible) return;

    fetch('http://192.168.100.201:5000/api/country/with-points')
      .then(res => res.json())
      .then(data => setCountries(data))
      .catch(() => Alert.alert('Error', 'Failed to load countries'));
  }, [visible]);

  /* ================= Submit ================= */
  const handleSubmit = async () => {
    if (!name || !gender || !selectedCountry || !selectedLevel) {
      Alert.alert('Error', 'Please complete all fields');
      return;
    }

    onClose(); // إغلاق المودال فوراً

    try {
      await fetch(
        `http://192.168.100.201:5000/api/auth/InfoUser/${userId}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: name,
            gender,
            countryId: selectedCountry.id,
            knowledgeLevel: selectedLevel,
          }),
        }
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <Animated.View
          style={[
            styles.modalContent,
            { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
          ]}
        >
          {/* Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalEmoji}>🎮</Text>
            <Text style={styles.modalTitle}>Complete Your Profile</Text>
            <Text style={styles.modalSubtitle}>
              Let’s customize your experience
            </Text>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Name */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📝 Username</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter your username"
              placeholderTextColor="#6b7280"
              style={styles.input}
              autoCapitalize="none"
            />

            </View>

            {/* Gender */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>👤 Gender</Text>
              <View style={styles.genderContainer}>
                {['male', 'female'].map(g => (
                  <Pressable
                    key={g}
                    style={[
                      styles.genderCard,
                      gender === g && styles.genderCardSelected,
                    ]}
                    onPress={() => setGender(g)}
                  >
                    <Text style={styles.genderEmoji}>
                      {g === 'male' ? '👨' : '👩'}
                    </Text>
                    <Text
                      style={[
                        styles.genderText,
                        gender === g && styles.genderTextSelected,
                      ]}
                    >
                      {g}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Countries */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🌍 Country</Text>
              <View style={styles.countryGrid}>
                {countries.map(country => (
                  <Pressable
                    key={country.id}
                    style={[
                      styles.countryCard,
                      selectedCountry?.id === country.id &&
                        styles.countryCardSelected,
                    ]}
                    onPress={() => setSelectedCountry(country)}
                  >
                    <Text style={styles.countryFlag}>{country.flag}</Text>
                    <Text
                      style={[
                        styles.countryName,
                        selectedCountry?.id === country.id &&
                          styles.countryNameSelected,
                      ]}
                    >
                      {country.name}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Knowledge */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>⚽ Football Knowledge</Text>
              {knowledgeLevels.map(level => (
                <Pressable
                  key={level.id}
                  style={[
                    styles.levelCard,
                    selectedLevel === level.id && {
                      backgroundColor: level.color + '20',
                      borderColor: level.color,
                    },
                  ]}
                  onPress={() => setSelectedLevel(level.id)}
                >
                  <Text style={styles.levelEmoji}>{level.emoji}</Text>
                  <Text
                    style={[
                      styles.levelText,
                      selectedLevel === level.id && { color: level.color },
                    ]}
                  >
                    {level.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>

          {/* Submit */}
          <Pressable
            style={[
              styles.submitButton,
              (!name || !gender || !selectedCountry || !selectedLevel) &&
                styles.submitButtonDisabled,
            ]}
            disabled={!name || !gender || !selectedCountry || !selectedLevel}
            onPress={handleSubmit}
          >
            <Text style={styles.submitButtonText}>🚀 Start Playing</Text>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}

/* ================= Styles (من UserInfoModal) ================= */
const styles = StyleSheet.create({
  input: {
  backgroundColor: 'rgba(139, 92, 246, 0.1)',
  borderWidth: 2,
  borderColor: 'rgba(139, 92, 246, 0.3)',
  borderRadius: 12,
  padding: 16,
  color: '#ffffff',
  fontSize: 16,
  fontWeight: '600',
},

  
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: width * 0.9,
    maxHeight: height * 0.85,
    backgroundColor: '#1a1a2e',
    borderRadius: 25,
    padding: 24,
  },
  modalHeader: { alignItems: 'center', marginBottom: 25 },
  modalEmoji: { fontSize: 50 },
  modalTitle: { fontSize: 26, color: '#fff', fontWeight: 'bold' },
  modalSubtitle: { color: '#a78bfa' },

  section: { marginBottom: 25 },
  sectionTitle: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 15,
  },

  genderContainer: { flexDirection: 'row', gap: 15 },
  genderCard: {
    flex: 1,
    backgroundColor: 'rgba(139,92,246,0.1)',
    borderWidth: 2,
    borderColor: 'rgba(139,92,246,0.3)',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
  },
  genderCardSelected: {
    backgroundColor: 'rgba(236,72,153,0.2)',
    borderColor: '#ec4899',
  },
  genderEmoji: { fontSize: 40 },
  genderText: { color: '#a78bfa', fontWeight: '600' },
  genderTextSelected: { color: '#fff' },

  countryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  countryCard: {
    width: (width * 0.9 - 68) / 3,
    backgroundColor: 'rgba(139,92,246,0.1)',
    borderWidth: 2,
    borderColor: 'rgba(139,92,246,0.3)',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  countryCardSelected: {
    backgroundColor: 'rgba(124,58,237,0.3)',
    borderColor: '#7c3aed',
  },
  countryFlag: { fontSize: 30 },
  countryName: { color: '#a78bfa', fontSize: 11, textAlign: 'center' },
  countryNameSelected: { color: '#fff', fontWeight: 'bold' },

  levelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(139,92,246,0.1)',
    borderWidth: 2,
    borderColor: 'rgba(139,92,246,0.3)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    gap: 15,
  },
  levelEmoji: { fontSize: 30 },
  levelText: { color: '#a78bfa', fontWeight: '600' },

  submitButton: {
    backgroundColor: '#7c3aed',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
  },
  submitButtonDisabled: { backgroundColor: '#4a4a5e' },
  submitButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
