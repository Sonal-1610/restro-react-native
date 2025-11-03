import React from "react";
// React Native components का इस्तेमाल करें
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

// Local assets को ऐसे import करें (याद रखें, ये फाइलें आपके src/assets में होनी चाहिए)
import dish1 from "../assets/dish1.jpeg";
import dish2 from "../assets/dish2.jpeg";
import dish3 from "../assets/dish3.jpeg";

const dishes = [
  { name: "Paneer Butter Masala", desc: "Rich creamy tomato gravy with soft paneer cubes.", image: dish1, price: '₹350' },
  { name: "Veg Biryani", desc: "Aromatic rice cooked with vegetables and spices.", image: dish2, price: '₹280' },
  { name: "Butter Naan", desc: "Soft buttery naan perfect with any curry.", image: dish3, price: '₹60' },
];

const FeaturedDishes = ({ onAddToCart }) => { // onAddToCart prop जोड़ें
  return (
    // Web के <div> को <View> से बदलें। 
    // Scrollable content के लिए <ScrollView> का इस्तेमाल करें।
    <View style={styles.sectionContainer}>
      <Text style={styles.heading}>
        🍽️ Featured Dishes
      </Text>

      {/* Horizontal container - Web में flexWrap: 'wrap' था। मोबाइल के लिए, हम शायद इसे ScrollView के साथ horizontal रखेंगे। */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.dishesContainer}
      >
        {dishes.map((dish, index) => (
          <View
            key={index}
            style={styles.dishCard}
          >
            {/* Image component में local image को require(dish.image) से load करें */}
            <Image
              source={dish.image} // Local require() या static URL
              style={styles.dishImage}
            />
            <View style={styles.dishDetails}>
              <Text style={styles.dishName}>{dish.name}</Text>
              <Text style={styles.dishPrice}>{dish.price}</Text>
              <Text style={styles.dishDesc}>{dish.desc}</Text>
              
              {/* Web के <button> की जगह <TouchableOpacity> */}
              <TouchableOpacity
                style={styles.addToCartButton}
                onPress={() => onAddToCart(dish)} // Cart logic यहाँ आएगा
              >
                <Text style={styles.addToCartButtonText}>
                  Add to Cart
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionContainer: {
    backgroundColor: '#f9fafb',
    paddingVertical: 20, // Web के 50px को 20pt में बदलें
  },
  heading: {
    fontSize: 28, // Web के 32px को 28pt में बदलें
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  dishesContainer: {
    // Web के gap: '30px' को margin से मैनेज करें
    paddingHorizontal: 15,
  },
  dishCard: {
    width: 280, // Mobile width को फिक्स रखें
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 16,
    shadowColor: '#000', // Box shadow के लिए
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3, // Android shadow
    marginRight: 15, // Horizontal gap
    overflow: 'hidden',
  },
  dishImage: {
    width: '100%',
    height: 180, // Fixed height
    resizeMode: 'cover', // objectFit: 'cover'
  },
  dishDetails: {
    padding: 15,
    alignItems: 'center', // Center text
  },
  dishName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 5,
  },
  dishPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f59e0b', // Highlight price
    marginBottom: 5,
  },
  dishDesc: {
    color: '#6b7280',
    fontSize: 14,
    marginTop: 3,
    textAlign: 'center',
    height: 35, // Fix height for consistent card size
  },
  addToCartButton: {
    marginTop: 12,
    backgroundColor: '#FFD700', // Gold color
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: '80%',
    alignItems: 'center',
  },
  addToCartButtonText: {
    color: '#000',
    fontWeight: '600',
    fontSize: 15,
  },
});

export default FeaturedDishes;