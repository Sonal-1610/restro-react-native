// res5-mobile/app/menu.jsx (formerly Menu.jsx)

import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, Image } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router'; // 👈 Expo Router Imports
import Button from '../components/ui/Button'; 
import colors from '../constants/colors';

// DUMMY DATA
const menuItems = [
    { id: '1', name: 'Butter Chicken', price: 350, category: 'Curry', image: 'https://via.placeholder.com/150/d4af37/FFFFFF?text=BC', description: 'Creamy tomato-based curry.' },
    { id: '2', name: 'Garlic Naan', price: 80, category: 'Bread', image: 'https://via.placeholder.com/150/b8860b/FFFFFF?text=GN', description: 'Soft bread with garlic and butter.' },
    { id: '3', name: 'Paneer Tikka', price: 280, category: 'Appetizer', image: 'https://via.placeholder.com/150/f8e5b5/000000?text=PT', description: 'Grilled cottage cheese cubes.' },
    { id: '4', name: 'Gulab Jamun', price: 120, category: 'Dessert', image: 'https://via.placeholder.com/150/a67c00/FFFFFF?text=GJ', description: 'Sweet milk solids balls in syrup.' },
];

const Menu = () => {
    const [cart, setCart] = useState([]);
    
    // 👈 Expo Router Hook: get params
    const params = useLocalSearchParams();
    const tableSlug = params.tableSlug || 'Guest';

    const addToCart = (item) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(i => i.id === item.id);
            if (existingItem) {
                return prevCart.map(i => 
                    i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                );
            }
            return [...prevCart, { ...item, quantity: 1 }];
        });
    };

    const handleViewCart = () => {
        // 👈 Expo Router Navigation: Use router.push() and pass cart data in state
        router.push({
            pathname: '/cart',
            params: { 
                cartItems: JSON.stringify(cart), // Objects must be stringified to pass as params
                tableSlug: tableSlug 
            }
        });
    };

    const renderMenuItem = ({ item }) => (
        <View style={styles.itemContainer}>
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemDescription}>{item.description}</Text>
                <Text style={styles.itemPrice}>₹{item.price}</Text>
            </View>
            <Button
                title="+ Add"
                onPress={() => addToCart(item)}
                variant="primary"
                style={styles.addButton}
                textStyle={styles.addButtonText}
            />
        </View>
    );

    const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Menu for Table {tableSlug}</Text>
                {cart.length > 0 && (
                    <Text style={styles.cartCount}>
                        Cart: {cartItemCount} items
                    </Text>
                )}
            </View>

            <FlatList
                data={menuItems}
                renderItem={renderMenuItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.menuList}
            />

            {/* 🛒 View Cart Button */}
            {cart.length > 0 && (
                <View style={styles.footer}>
                    <Button
                        title={`View Cart (${cartItemCount})`}
                        onPress={handleViewCart}
                        variant="primary"
                        style={styles.viewCartButton}
                    />
                </View>
            )}
        </SafeAreaView>
    );
};

// Styles (Unchanged)
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        padding: 15,
        backgroundColor: colors.primary,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.white,
    },
    cartCount: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.white,
    },
    menuList: {
        padding: 10,
    },
    itemContainer: {
        flexDirection: 'row',
        padding: 15,
        backgroundColor: colors.white,
        borderRadius: 8,
        marginVertical: 5,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 3,
    },
    itemImage: {
        width: 60,
        height: 60,
        borderRadius: 5,
        marginRight: 10,
    },
    itemDetails: {
        flex: 1,
    },
    itemName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.text,
    },
    itemDescription: {
        fontSize: 12,
        color: '#666',
        marginVertical: 2,
    },
    itemPrice: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.primary,
    },
    addButton: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 20,
        minWidth: 0, 
    },
    addButtonText: {
        fontSize: 14,
    },
    footer: {
        padding: 10,
        backgroundColor: colors.white,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    viewCartButton: {
        width: '100%',
        marginVertical: 0,
        backgroundColor: colors.primary,
    },
});

export default Menu;
