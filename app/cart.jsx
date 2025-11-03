// res5-mobile/app/cart.jsx (formerly Cart.jsx)

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router'; // 👈 Expo Router Imports
import Button from '../components/ui/Button'; 
import colors from '../constants/colors';

const Cart = () => {
    // 👈 Expo Router Hook: get params
    const params = useLocalSearchParams();
    const tableSlug = params.tableSlug || 'Guest';
    
    // Parse the cart items string back into an object array
    let parsedItems = [];
    try {
        if (params.cartItems) {
            parsedItems = JSON.parse(params.cartItems);
        }
    } catch (e) {
        console.error("Failed to parse cartItems:", e);
    }

    const [cart, setCart] = useState(parsedItems);
    const [total, setTotal] = useState(0);

    // Calculate Total Price
    useEffect(() => {
        const newTotal = cart.reduce(
            (sum, item) => sum + (item.price * item.quantity), 0
        );
        setTotal(newTotal);
    }, [cart]);

    // --- Cart Item Quantity Logic ---

    const updateQuantity = (itemId, change) => {
        setCart(prevCart => {
            const updatedCart = prevCart.map(item => {
                if (item.id === itemId) {
                    const newQuantity = item.quantity + change;
                    if (newQuantity <= 0) {
                        return null; 
                    }
                    return { ...item, quantity: newQuantity };
                }
                return item;
            }).filter(Boolean); 
            
            if (updatedCart.length === 0 && change < 0) {
                // Use router.back() to go to the previous screen (Menu)
                router.back();
                Alert.alert("Cart Empty", "Your cart is empty. Returning to the menu.");
            }

            return updatedCart;
        });
    };

    const handlePlaceOrder = () => {
        if (cart.length === 0) {
            Alert.alert("Empty Cart", "Please add items to your cart before placing an order.");
            return;
        }
        
        // Order submission logic here (API call)
        
        Alert.alert(
            "Order Placed Successfully! 🎉",
            `Your order for ₹${total} has been sent to the kitchen. It will be delivered to Table ${tableSlug} shortly.`,
            [
                { 
                    text: "Continue Browsing", 
                    onPress: () => router.replace({ pathname: '/menu', params: { tableSlug: tableSlug } }) 
                },
                { 
                    text: "Go Home", 
                    onPress: () => router.replace('/') 
                },
            ]
        );
        
        // Clear the cart
        setCart([]);
    };

    // --- Rendering Function ---

    const renderCartItem = ({ item }) => (
        <View style={styles.itemContainer}>
            <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPriceText}>₹{item.price} x {item.quantity}</Text>
            </View>
            
            <View style={styles.quantityControl}>
                <TouchableOpacity 
                    style={styles.qtyButton}
                    onPress={() => updateQuantity(item.id, -1)}
                >
                    <Text style={styles.qtyButtonText}>-</Text>
                </TouchableOpacity>

                <Text style={styles.itemQuantity}>{item.quantity}</Text>

                <TouchableOpacity 
                    style={styles.qtyButton}
                    onPress={() => updateQuantity(item.id, 1)}
                >
                    <Text style={styles.qtyButtonText}>+</Text>
                </TouchableOpacity>
            </View>
            
            <Text style={styles.subtotalText}>
                ₹{item.price * item.quantity}
            </Text>
        </View>
    );

    if (cart.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>Your Cart is Empty 😔</Text>
                <Button
                    title="Go Back to Menu"
                    onPress={() => router.back()} // Go back
                    variant="primary"
                    style={styles.backButton}
                />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Your Order (Table {tableSlug})</Text>
            </View>

            <FlatList
                data={cart}
                renderItem={renderCartItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.cartList}
            />

            {/* --- Total & Place Order Button --- */}
            <View style={styles.footer}>
                <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Grand Total:</Text>
                    <Text style={styles.totalAmount}>₹{total}</Text>
                </View>

                <Button
                    title={`Place Order for ₹${total}`}
                    onPress={handlePlaceOrder}
                    variant="secondary" 
                    style={styles.placeOrderButton}
                />
            </View>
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
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.white,
    },
    cartList: {
        padding: 10,
    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        backgroundColor: colors.white,
        borderRadius: 8,
        marginVertical: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    itemDetails: {
        flex: 3,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
    },
    itemPriceText: {
        fontSize: 12,
        color: '#666',
    },
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 2,
        justifyContent: 'space-around',
    },
    qtyButton: {
        backgroundColor: colors.primary, 
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    qtyButtonText: {
        color: colors.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
    itemQuantity: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    subtotalText: {
        flex: 1.5,
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.primary,
        textAlign: 'right',
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderColor: '#eee',
        backgroundColor: colors.white,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    totalLabel: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
    },
    totalAmount: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.primary,
    },
    placeOrderButton: {
        width: '100%',
        backgroundColor: colors.secondary, 
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background,
    },
    emptyText: {
        fontSize: 20,
        color: '#666',
        marginBottom: 20,
    },
    backButton: {
        width: '50%',
        marginVertical: 0,
        backgroundColor: colors.primary,
    },
});

export default Cart;
