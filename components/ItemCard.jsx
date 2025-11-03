import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

// item prop में image path एक URL string होनी चाहिए
export default function ItemCard({ item, addToCart, onPressDetails }) {
  // Mobile में whileHover/whileTap की जगह onPressDetails का उपयोग करें
  return (
    <TouchableOpacity 
      style={styles.cardContainer}
      onPress={() => onPressDetails(item)} 
      activeOpacity={0.8} // Press effect
    >
      {/* Image */}
      <Image 
        source={{ uri: item.imageUrl || 'https://via.placeholder.com/150' }} // Web URL or placeholder
        style={styles.image}
        resizeMode="cover"
      />
      
      {/* Details */}
      <View style={styles.detailsContainer}>
        <Text style={styles.nameText} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.descText} numberOfLines={2}>{item.description}</Text>
        <Text style={styles.priceText}>₹ {item.price}</Text>
      </View>
      
      {/* Add to Cart Button */}
      <TouchableOpacity 
        onPress={() => addToCart(item)} 
        style={styles.addButton}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>Add to Cart</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    // Tailwind: p-4 border rounded-lg bg-white flex flex-col items-center
    width: '45%', // दो कार्ड एक row में फिट करने के लिए
    margin: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB', // light gray border
    borderRadius: 10,
    backgroundColor: 'white',
    alignItems: 'center',
    shadowColor: '#000', // Web के Box Shadow को mobile shadow में बदलें
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3, // Android shadow
  },
  image: {
    // w-full h-32 object-cover rounded-md mb-2
    width: '100%',
    height: 120, // h-32 approx
    borderRadius: 6,
    marginBottom: 8,
  },
  detailsContainer: {
    alignItems: 'center',
    width: '100%',
  },
  nameText: {
    // font-bold text-lg
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 2,
  },
  descText: {
    // text-gray-600 text-sm
    color: '#4B5563',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 5,
    height: 30, // Consistent height
  },
  priceText: {
    // mt-1 font-semibold
    marginTop: 5,
    fontWeight: '600',
    fontSize: 15,
    color: '#1F2937',
  },
  addButton: {
    // mt-2 bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600
    marginTop: 10,
    backgroundColor: '#10B981', // Green-500
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 6,
    width: '90%',
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});