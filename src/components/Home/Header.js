import React from 'react';
import { View, Text, Pressable } from 'react-native';
import styles from '../../Style/Home/GlobleHome';

export default function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View>
          {/* <Text style={styles.welcomeText}>Welcome Back! 👋</Text> */}
          <Text style={styles.userName}>Arab Clash</Text>
        </View>

        <Pressable style={styles.addFriendButton}>
          <Text style={styles.addFriendIcon}>👥</Text>
          <Text style={styles.addFriendText}>Add Friend</Text>
        </Pressable>
      </View>
    </View>
  );
}
