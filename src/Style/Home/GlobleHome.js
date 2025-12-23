import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // Header
  header: {
    padding: 20,
    paddingTop: 60,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeText: { fontSize: 14, color: '#a78bfa' },
  userName: { fontSize: 24, fontWeight: 'bold', color: '#ffffff', marginTop: 4 },
  addFriendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(124,58,237,0.2)',
    borderWidth: 2,
    borderColor: '#7c3aed',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  addFriendIcon: { fontSize: 18, marginRight: 6 },
  addFriendText: { color: '#ffffff', fontWeight: '600', fontSize: 14 },

  // Hero / Stats
  statsContainer: { flexDirection: 'row', marginBottom: 20 },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 15,
    marginRight: 12,
  },
  statIcon: { fontSize: 28, marginRight: 10 },
  statLabel: { fontSize: 12, color: 'rgba(255,255,255,0.8)' },
  statValue: { fontSize: 20, fontWeight: 'bold', color: '#ffffff' },

  xpContainer: {
    backgroundColor: 'rgba(139,92,246,0.15)',
    borderWidth: 2,
    borderColor: 'rgba(139,92,246,0.3)',
    borderRadius: 15,
    padding: 16,
  },
  xpHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  xpText: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
  xpNumbers: { color: '#a78bfa', fontSize: 14, fontWeight: '600' },
  xpBarBackground: {
    height: 10,
    backgroundColor: 'rgba(139,92,246,0.2)',
    borderRadius: 5,
    overflow: 'hidden',
  },
  xpBarFill: { height: '100%', backgroundColor: '#7c3aed', borderRadius: 5 },

  // Challenges
  challengesSection: { padding: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#ffffff' },
  seeAllText: { color: '#7c3aed', fontSize: 14, fontWeight: '600' },
  challengeCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(139,92,246,0.1)',
    borderWidth: 2,
    borderColor: 'rgba(139,92,246,0.3)',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
  },
  challengeLeft: { flexDirection: 'row', flex: 1 },
  challengeIcon: { width: 50, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  challengeEmoji: { fontSize: 24 },
  challengeInfo: { flex: 1 },
  challengeTitle: { fontSize: 16, fontWeight: 'bold', color: '#ffffff' },
  challengeDescription: { fontSize: 13, color: '#a78bfa' },
  challengeFooter: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  difficultyBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginRight: 10 },
  difficultyText: { fontSize: 11, fontWeight: '600' },
  rewardText: { fontSize: 12, color: '#fbbf24', fontWeight: '600' },
  playButton: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#7c3aed', justifyContent: 'center', alignItems: 'center' },
  playButtonText: { color: '#ffffff', fontSize: 16 },

  // Quick Stats
  quickStats: { flexDirection: 'row', padding: 20 },
  quickStatCard: {
    flex: 1,
    backgroundColor: 'rgba(139,92,246,0.1)',
    borderWidth: 2,
    borderColor: 'rgba(139,92,246,0.3)',
    borderRadius: 15,
    padding: 16,
    alignItems: 'center',
    marginRight: 12,
  },
  quickStatIcon: { fontSize: 32, marginBottom: 8 },
  quickStatValue: { fontSize: 20, fontWeight: 'bold', color: '#ffffff', marginBottom: 4 },
  quickStatLabel: { fontSize: 12, color: '#a78bfa' },
});

export default styles;
