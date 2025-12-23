// frontend/src/screens/StoreScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  Modal,
  Animated,
} from 'react-native';
import { COLORS } from '../constants/theme';

export default function StoreScreen() {
  const [selectedCategory, setSelectedCategory] = useState('coins');
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [userCoins, setUserCoins] = useState(1250);
  const [userGems, setUserGems] = useState(45);

  const categories = [
    { id: 'coins', name: 'Coins', icon: '🪙' },
    { id: 'gems', name: 'Gems', icon: '💎' },
    { id: 'power', name: 'Power-ups', icon: '⚡' },
    { id: 'themes', name: 'Themes', icon: '🎨' },
  ];

  const storeItems = {
    coins: [
      { id: 1, name: '500 Coins', amount: 500, price: '$0.99', icon: '🪙', color: '#f59e0b' },
      { id: 2, name: '1,200 Coins', amount: 1200, price: '$1.99', icon: '🪙', badge: 'Popular', color: '#f59e0b' },
      { id: 3, name: '3,000 Coins', amount: 3000, price: '$4.99', icon: '🪙', color: '#f59e0b' },
      { id: 4, name: '7,500 Coins', amount: 7500, price: '$9.99', icon: '🪙', badge: 'Best Value', color: '#f59e0b' },
      { id: 5, name: '15,000 Coins', amount: 15000, price: '$19.99', icon: '🪙', color: '#f59e0b' },
      { id: 6, name: '50,000 Coins', amount: 50000, price: '$49.99', icon: '🪙', badge: 'VIP', color: '#f59e0b' },
    ],
    gems: [
      { id: 7, name: '10 Gems', amount: 10, price: '$2.99', icon: '💎', color: '#ec4899' },
      { id: 8, name: '25 Gems', amount: 25, price: '$4.99', icon: '💎', badge: 'Popular', color: '#ec4899' },
      { id: 9, name: '60 Gems', amount: 60, price: '$9.99', icon: '💎', color: '#ec4899' },
      { id: 10, name: '150 Gems', amount: 150, price: '$19.99', icon: '💎', badge: 'Best Value', color: '#ec4899' },
      { id: 11, name: '400 Gems', amount: 400, price: '$49.99', icon: '💎', color: '#ec4899' },
    ],
    power: [
      { id: 12, name: 'Double XP', description: '2x XP for 1 hour', price: '50', currency: 'gems', icon: '⚡', color: '#8b5cf6' },
      { id: 13, name: 'Time Freeze', description: 'Extra 30 seconds', price: '30', currency: 'gems', icon: '⏰', color: '#3b82f6' },
      { id: 14, name: 'Skip Question', description: 'Skip 1 hard question', price: '20', currency: 'gems', icon: '⏭️', color: '#10b981' },
      { id: 15, name: '50/50 Hint', description: 'Remove 2 wrong answers', price: '15', currency: 'gems', icon: '💡', color: '#f59e0b' },
      { id: 16, name: 'Shield', description: 'Protect your streak', price: '100', currency: 'gems', icon: '🛡️', color: '#ef4444' },
    ],
    themes: [
      { id: 17, name: 'Dark Mode', description: 'Classic dark theme', price: '100', currency: 'coins', icon: '🌙', color: '#1e293b', owned: true },
      { id: 18, name: 'Ocean Blue', description: 'Cool blue vibes', price: '500', currency: 'coins', icon: '🌊', color: '#0ea5e9' },
      { id: 19, name: 'Sunset Orange', description: 'Warm sunset colors', price: '500', currency: 'coins', icon: '🌅', color: '#f97316' },
      { id: 20, name: 'Forest Green', description: 'Nature inspired', price: '750', currency: 'coins', icon: '🌲', color: '#059669' },
      { id: 21, name: 'Royal Purple', description: 'Premium look', price: '1000', currency: 'coins', icon: '👑', color: '#9333ea' },
      { id: 22, name: 'Gold Edition', description: 'Luxury gold theme', price: '150', currency: 'gems', icon: '✨', color: '#fbbf24', badge: 'Premium' },
    ],
  };

  const handlePurchase = (item) => {
    setSelectedItem(item);
    setShowPurchaseModal(true);
  };

  const confirmPurchase = () => {
    // هنا يتم التعامل مع عملية الشراء
    console.log('Purchasing:', selectedItem);
    setShowPurchaseModal(false);
    // يمكنك إضافة API call هنا
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🛒 Store</Text>
        <View style={styles.balanceContainer}>
          <View style={styles.balanceCard}>
            <Text style={styles.balanceIcon}>🪙</Text>
            <Text style={styles.balanceAmount}>{userCoins}</Text>
          </View>
          <View style={styles.balanceCard}>
            <Text style={styles.balanceIcon}>💎</Text>
            <Text style={styles.balanceAmount}>{userGems}</Text>
          </View>
        </View>
      </View>

      {/* Categories */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScroll}
        contentContainerStyle={styles.categoriesContainer}
      >
        {categories.map((category) => (
          <Pressable
            key={category.id}
            style={[
              styles.categoryCard,
              selectedCategory === category.id && styles.categoryCardActive,
            ]}
            onPress={() => setSelectedCategory(category.id)}
          >
            <Text style={styles.categoryIcon}>{category.icon}</Text>
            <Text
              style={[
                styles.categoryName,
                selectedCategory === category.id && styles.categoryNameActive,
              ]}
            >
              {category.name}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Store Items */}
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.itemsContainer}
      >
        <View style={styles.itemsGrid}>
          {storeItems[selectedCategory]?.map((item) => (
            <Pressable
              key={item.id}
              style={styles.itemCard}
              onPress={() => handlePurchase(item)}
            >
              {item.badge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              )}
              
              <View style={[styles.itemIconContainer, { backgroundColor: item.color + '20' }]}>
                <Text style={styles.itemIcon}>{item.icon}</Text>
              </View>
              
              <Text style={styles.itemName}>{item.name}</Text>
              
              {item.description && (
                <Text style={styles.itemDescription}>{item.description}</Text>
              )}
              
              {item.amount && (
                <Text style={styles.itemAmount}>
                  {item.amount.toLocaleString()}
                </Text>
              )}
              
              <View style={styles.priceContainer}>
                {item.currency ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={styles.currencyIcon}>
                        {item.currency === 'gems' ? '💎' : '🪙'}
                    </Text>
                    <Text style={styles.itemPrice}>{item.price}</Text>
                    </View>
                ) : (
                    <Text style={styles.itemPrice}>{item.price}</Text>
                )}
                </View>

              
              {item.owned ? (
                <View style={styles.ownedButton}>
                  <Text style={styles.ownedButtonText}>✓ Owned</Text>
                </View>
              ) : (
                <View style={[styles.buyButton, { backgroundColor: item.color }]}>
                  <Text style={styles.buyButtonText}>Buy Now</Text>
                </View>
              )}
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {/* Purchase Modal */}
      <Modal
        visible={showPurchaseModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowPurchaseModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalIcon}>{selectedItem?.icon}</Text>
            <Text style={styles.modalTitle}>Confirm Purchase</Text>
            <Text style={styles.modalText}>
              Do you want to buy {selectedItem?.name}?
            </Text>
           <Text style={styles.modalPrice}>
            {selectedItem?.currency
                ? `${selectedItem.currency === 'gems' ? '💎' : '🪙'} ${selectedItem.price}`
                : selectedItem?.price}
            </Text>

            
            <View style={styles.modalButtons}>
              <Pressable
                style={styles.modalButtonCancel}
                onPress={() => setShowPurchaseModal(false)}
              >
                <Text style={styles.modalButtonCancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={styles.modalButtonConfirm}
                onPress={confirmPurchase}
              >
                <Text style={styles.modalButtonConfirmText}>Confirm</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  balanceContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  balanceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    borderWidth: 2,
    borderColor: 'rgba(139, 92, 246, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 6,
  },
  balanceIcon: {
    fontSize: 18,
  },
  balanceAmount: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  categoriesScroll: {
    maxHeight: 100,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    gap: 12,
    paddingVertical: 10,
  },
  categoryCard: {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(139, 92, 246, 0.3)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    gap: 6,
  },
  categoryCardActive: {
    backgroundColor: 'rgba(124, 58, 237, 0.3)',
    borderColor: '#7c3aed',
  },
  categoryIcon: {
    fontSize: 24,
  },
  categoryName: {
    color: '#a78bfa',
    fontSize: 13,
    fontWeight: '600',
  },
  categoryNameActive: {
    color: '#ffffff',
  },
  itemsContainer: {
    padding: 20,
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  itemCard: {
    width: '47%',
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(139, 92, 246, 0.3)',
    borderRadius: 15,
    padding: 16,
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#ef4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    zIndex: 1,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  itemIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemIcon: {
    fontSize: 32,
  },
  itemName: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  itemDescription: {
    color: '#a78bfa',
    fontSize: 11,
    textAlign: 'center',
    marginBottom: 8,
  },
  itemAmount: {
    color: '#fbbf24',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 12,
  },
  currencyIcon: {
    fontSize: 16,
  },
  itemPrice: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buyButton: {
    width: '100%',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  buyButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  ownedButton: {
    width: '100%',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderWidth: 2,
    borderColor: '#10b981',
  },
  ownedButtonText: {
    color: '#10b981',
    fontSize: 14,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
  },
  modalIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    color: '#a78bfa',
    textAlign: 'center',
    marginBottom: 15,
  },
  modalPrice: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fbbf24',
    marginBottom: 25,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 15,
    width: '100%',
  },
  modalButtonCancel: {
    flex: 1,
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderWidth: 2,
    borderColor: '#ef4444',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalButtonCancelText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalButtonConfirm: {
    flex: 1,
    backgroundColor: '#7c3aed',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalButtonConfirmText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});