import React from 'react';
// Web के a/Link की जगह TouchableOpacity
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// lucide-react की जगह react-native-vector-icons का उपयोग करें
import { MaterialCommunityIcons, AntDesign } from '@expo/vector-icons'; 

// Note: Vector icons का उपयोग करने के लिए आपको उन्हें इंस्टॉल करना होगा:
// npx expo install @expo/vector-icons

const HomeNavbar = ({ onCartPress, onProfilePress }) => (
  <View style={styles.navContainer}>
    
    {/* Left Side - Logo and Text */}
    <View style={styles.logoContainer}>
      <View style={styles.iconBackground}>
        {/* Utensils Icon */}
        <MaterialCommunityIcons name="silverware-fork-knife" size={24} color="black" />
      </View>

      <Text style={styles.logoText}>
        Scan n Dine
      </Text>
    </View>

    {/* Right Side - Actions (Cart and Profile) */}
    <View style={styles.actionsContainer}>
      
      {/* Cart Icon - Link/Menu की जगह Cart और Login/Profile */}
      <TouchableOpacity onPress={onCartPress} style={styles.actionButton}>
        <AntDesign name="shoppingcart" size={26} color="gold" />
      </TouchableOpacity>
      
      {/* Profile/Login Icon */}
      <TouchableOpacity onPress={onProfilePress} style={styles.actionButton}>
        <AntDesign name="user" size={24} color="white" />
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  navContainer: {
    // position: "sticky", top: 0, zIndex: 50, backgroundColor: "black"
    backgroundColor: 'black',
    paddingHorizontal: 15,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // boxShadow: "0 2px 10px rgba(255, 215, 0, 0.4)"
    shadowColor: 'gold',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8, // Android shadow
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBackground: {
    // Background and icon styles
    backgroundColor: 'gold',
    borderRadius: 21, // 50%
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: 42,
    height: 42,
  },
  logoText: {
    // fontWeight: "bold", fontSize: "28px", color: "gold"
    fontWeight: 'bold',
    fontSize: 22, // Mobile के लिए 28px बड़ा हो सकता है
    color: 'gold',
    letterSpacing: 0.5,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 20,
    alignItems: 'center',
  },
  actionButton: {
    padding: 5,
  },
});

export default HomeNavbar;