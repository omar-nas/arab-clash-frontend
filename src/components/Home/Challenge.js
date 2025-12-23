import React from 'react';
import { View, Text, Pressable } from 'react-native';
import styles from '../../Style/Home/GlobleHome';

export default function Challenge({ challenge }) {
  return (
    <Pressable key={challenge.id} style={styles.challengeCard}>
      <View style={styles.challengeLeft}>
        <View style={[styles.challengeIcon, { backgroundColor: challenge.color + '20' }]}>
          <Text style={styles.challengeEmoji}>{challenge.icon}</Text>
        </View>

        <View style={styles.challengeInfo}>
          <Text style={styles.challengeTitle}>{challenge.title}</Text>
          <Text style={styles.challengeDescription}>{challenge.description}</Text>

          <View style={styles.challengeFooter}>
            <View style={[styles.difficultyBadge, { backgroundColor: challenge.color + '30' }]}>
              <Text style={[styles.difficultyText, { color: challenge.color }]}>{challenge.difficulty}</Text>
            </View>
            <Text style={styles.rewardText}>🎁 {challenge.reward}</Text>
          </View>
        </View>
      </View>

      <View style={styles.playButton}>
        <Text style={styles.playButtonText}>▶</Text>
      </View>
    </Pressable>
  );
}
