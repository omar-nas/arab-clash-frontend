import React from 'react';
import { View, Text } from 'react-native';
import styles from '../../Style/Home/GlobleHome';

export default function Hero({ level, coins, gems, xp, maxXp }) {
  return (
    <View>
      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: '#7c3aed' }]}>
          <Text style={styles.statIcon}>⭐</Text>
          <View>
            <Text style={styles.statLabel}>Level</Text>
            <Text style={styles.statValue}>{level}</Text>
          </View>
        </View>

        <View style={[styles.statCard, { backgroundColor: '#f59e0b' }]}>
          <Text style={styles.statIcon}>🪙</Text>
          <View>
            <Text style={styles.statLabel}>Coins</Text>
            <Text style={styles.statValue}>{coins}</Text>
          </View>
        </View>

        <View style={[styles.statCard, { backgroundColor: '#ec4899' }]}>
          <Text style={styles.statIcon}>💎</Text>
          <View>
            <Text style={styles.statLabel}>Gems</Text>
            <Text style={styles.statValue}>{gems}</Text>
          </View>
        </View>
      </View>

      {/* XP Bar */}
      <View style={styles.xpContainer}>
        <View style={styles.xpHeader}>
          <Text style={styles.xpText}>Level Progress</Text>
          <Text style={styles.xpNumbers}>{xp} / {maxXp} XP</Text>
        </View>
        <View style={styles.xpBarBackground}>
          <View style={[styles.xpBarFill, { width: `${(xp / maxXp) * 100}%` }]} />
        </View>
      </View>
    </View>
  );
}
