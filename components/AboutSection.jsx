import React from "react";
// React Native core components
import { View, Text, StyleSheet, Dimensions } from "react-native"; 
// framer-motion की जगह Animated components का इस्तेमाल
import Animated, { FadeInUp, FadeInDown, ZoomIn } from 'react-native-reanimated';

// Screen की चौड़ाई (width)
const { width } = Dimensions.get('window');

const AboutSection = () => (
  // <section> की जगह <View> का इस्तेमाल करें
  <View style={styles.sectionContainer}>
    
    {/* Background Glows (ये absolute positioned View होंगे) */}
    {/* Note: filter: blur CSS property React Native में सीधे सपोर्ट नहीं होता। 
       हम सिर्फ color और position का इस्तेमाल करेंगे। */}
    <View style={styles.glowTopLeft} />
    <View style={styles.glowBottomRight} />

    {/* Main Content */}
    <View style={styles.mainContent}>
      
      {/* Heading - motion.h2 की जगह Animated.Text */}
      <Animated.Text
        // initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }}
        entering={FadeInDown.delay(100).duration(800)}
        style={styles.heading}
      >
        About <Text style={styles.highlightText}>Scan n Dine</Text>
      </Animated.Text>

      {/* Description - motion.p की जगह Animated.Text */}
      <Animated.Text
        // initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        entering={FadeInDown.delay(300).duration(800)}
        style={styles.description}
      >
        <Text style={styles.strongText}>Scan n Dine</Text> revolutionizes your dining experience with seamless QR
        code ordering, quick service, and a modern ambience. Our mission is to make dining{" "}
        <Text style={styles.highlightStrong}>safe</Text>,{" "}
        <Text style={styles.highlightStrong}>fast</Text>, and{" "}
        <Text style={styles.highlightStrong}>enjoyable</Text> for everyone.
        Whether you’re a foodie, a family, or a busy professional — we make your
        mealtime smarter and smoother.
      </Animated.Text>

      {/* Highlight Tag - motion.div की जगह Animated.View */}
      <Animated.View
        // initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}
        entering={ZoomIn.delay(500).duration(600)}
        style={styles.highlightTag}
      >
        <Text style={styles.highlightTagText}>Est. 2025</Text>
      </Animated.View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  sectionContainer: {
    // position: "relative", padding: "100px 0", background: "#ffffff"
    position: "relative",
    paddingVertical: 50, // 100px 0 को 50pt में बदला
    backgroundColor: "#ffffff",
    overflow: "hidden", // overflow hidden ज़रूरी है
    alignItems: "center",
    justifyContent: "center",
    minHeight: 400, // मिनिमम हाइट सेट करें
  },
  
  // Background Glows
  glowTopLeft: {
    // position: "absolute", top: 0, left: 0, width: "300px", height: "300px"
    position: "absolute",
    top: 0,
    left: 0,
    width: 300,
    height: 300,
    backgroundColor: "rgba(255, 215, 0, 0.08)", // Light Yellow Glow
    borderRadius: 150, // 50%
  },
  glowBottomRight: {
    // position: "absolute", bottom: 0, right: 0, width: "350px", height: "350px"
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 350,
    height: 350,
    backgroundColor: "rgba(255, 99, 71, 0.08)", // Light Coral Glow
    borderRadius: 175, // 50%
  },

  // Main Content
  mainContent: {
    // maxWidth: "800px", margin: "0 auto", padding: "0 24px"
    width: width * 0.9, // Screen width का 90%
    maxWidth: 800,
    position: "relative",
    zIndex: 10,
    paddingHorizontal: 15,
    alignItems: 'center', // Text align center
  },
  heading: {
    // fontSize: "44px", fontWeight: 800, color: "#222", marginBottom: "20px"
    fontSize: 32, // Mobile के लिए 44px ज्यादा बड़ा होगा
    fontWeight: '800',
    color: "#222",
    marginBottom: 15,
    textAlign: 'center',
  },
  highlightText: {
    color: "#f59e0b",
  },
  description: {
    // color: "#333", fontSize: "18px", lineHeight: 1.8, marginBottom: "40px"
    color: "#333",
    fontSize: 16, // 18px से 16pt (Mobile)
    lineHeight: 24, // 1.8 line height को 24pt
    marginBottom: 30,
    textAlign: "center",
  },
  strongText: {
    fontWeight: 'bold',
  },
  highlightStrong: {
    color: "#f59e0b", 
    fontWeight: '600',
  },
  highlightTag: {
    // padding: "10px 32px", borderRadius: "9999px", background: "linear-gradient(...)"
    backgroundColor: '#fff8dc', // Fallback color for gradient
    borderWidth: 1,
    borderColor: "#facc15",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 25, // 9999px
    // boxShadow: "0 0 10px rgba(255,215,0,0.3)"
    shadowColor: 'rgba(255,215,0,0.5)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 5, // Android shadow
  },
  highlightTagText: {
    // color: "#92400e", fontWeight: "600", fontSize: "16px"
    color: "#92400e",
    fontWeight: '600',
    fontSize: 15,
  },
});

export default AboutSection;