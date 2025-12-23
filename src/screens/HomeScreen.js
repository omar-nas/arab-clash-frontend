import React, { useState, useEffect } from 'react';
import { View, ScrollView } from 'react-native';
import UserInfoModal from '../components/UserInfoModal';
import Header from '../components/Home/Header';
import Hero from '../components/Home/Hero';
import Challenge from '../components/Home/Challenge';
import styles from '../Style/Home/GlobleHome';

export default function HomeScreen({ route }) {
  const userId = route?.params?.userId;
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (userId) setShowModal(true);
  }, [userId]);

  const [coins] = useState(1250);
  const [gems] = useState(45);
  const [level] = useState(12);
  const [xp] = useState(750);
  const [maxXp] = useState(1000);

  const challenges = [
    { id: 1, title: 'Football Quiz Master', description: 'Answer 10 questions correctly', reward: '50 coins', icon: '❓', difficulty: 'Easy', color: '#10b981' },
    { id: 2, title: 'Champions League Trivia', description: 'Test your UCL knowledge', reward: '100 coins + 5 gems', icon: '🏆', difficulty: 'Medium', color: '#f59e0b' },
    { id: 3, title: 'World Cup Challenge', description: 'Ultimate football test', reward: '200 coins + 15 gems', icon: '🌍', difficulty: 'Hard', color: '#ef4444' },
  ];

  return (
    <View style={styles.container}>
      <UserInfoModal visible={showModal} userId={userId} onClose={() => setShowModal(false)} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header />
        <Hero level={level} coins={coins} gems={gems} xp={xp} maxXp={maxXp} />
        <View style={styles.challengesSection}>
          {challenges.map(ch => <Challenge key={ch.id} challenge={ch} />)}
        </View>
      </ScrollView>
    </View>
  );
}
