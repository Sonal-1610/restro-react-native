// res5-mobile/app/index.jsx (formerly Home.jsx)

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router'; // 👈 Expo Router Imports
import Button from '../components/ui/Button'; 
import colors from '../constants/colors';

const Home = () => {
    // 👈 Expo Router Hook: useLocalSearchParams is used instead of route.params
    const params = useLocalSearchParams();
    // Assuming tableSlug comes as a query parameter (e.g., app://res5?tableSlug=T4)
    const tableSlug = params.tableSlug || 'Guest';

    const handleViewMenu = () => {
        // 👈 Expo Router Navigation: Use router.push() to navigate
        router.push({
            pathname: '/menu',
            params: { tableSlug: tableSlug }, // Passing parameters
        });
    };

    const handleAdminLogin = () => {
        router.push('/admin'); 
    };
    
    const handleStaffLogin = () => {
        router.push('/staff'); 
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                
                {/* 🌟 हेडर सेक्शन */}
                <View style={styles.header}>
                    <Text style={styles.appName}>🍽️ Scan n Dine</Text>
                    <Text style={styles.welcomeText}>
                        Welcome, Table {tableSlug}!
                    </Text>
                    {tableSlug === 'Guest' && (
                        <Text style={styles.tipText}>
                            (Please scan a QR code to link to a table.)
                        </Text>
                    )}
                </View>

                {/* 🚀 मुख्य कार्रवाई (Action) बटन */}
                <Button
                    title="👉 View Menu & Order"
                    onPress={handleViewMenu}
                    variant="primary" 
                    style={styles.menuButton}
                />

                {/* ℹ️ फीचर्स या इंस्ट्रक्शन्स */}
                <View style={styles.infoSection}>
                    <Text style={styles.sectionTitle}>How It Works</Text>
                    <Text style={styles.infoItem}>
                        1. Tap 'View Menu & Order'.
                    </Text>
                    <Text style={styles.infoItem}>
                        2. Select your favourite dishes and add them to the cart.
                    </Text>
                    <Text style={styles.infoItem}>
                        3. Place your order and our staff will deliver it to Table {tableSlug}.
                    </Text>
                </View>

                {/* 🔒 टेस्टिंग के लिए एडमिन/स्टाफ लिंक */}
                <View style={styles.adminFooter}>
                    <Text style={styles.adminText}>For Internal Use:</Text>
                    <Button
                        title="Admin Dashboard"
                        onPress={handleAdminLogin}
                        variant="secondary" 
                        style={styles.staffAdminButton}
                    />
                    <Button
                        title="Staff Assignments"
                        onPress={handleStaffLogin}
                        variant="secondary" 
                        style={styles.staffAdminButton}
                    />
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

// 💅 स्टाइल्स unchanged
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        padding: 20,
        alignItems: 'center',
    },
    header: {
        width: '100%',
        paddingVertical: 30,
        backgroundColor: colors.white, 
        borderRadius: 15,
        marginBottom: 30,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 8,
    },
    appName: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.primary, 
        marginBottom: 10,
    },
    welcomeText: {
        fontSize: 22,
        fontWeight: '600',
        color: colors.text,
    },
    tipText: {
        fontSize: 14,
        color: '#777',
        marginTop: 5,
    },
    menuButton: {
        width: '90%',
        marginBottom: 30,
    },
    infoSection: {
        width: '90%',
        padding: 15,
        borderWidth: 1,
        borderColor: colors.primary,
        borderRadius: 10,
        backgroundColor: colors.white,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 10,
    },
    infoItem: {
        fontSize: 16,
        color: colors.text,
        lineHeight: 24,
    },
    adminFooter: {
        marginTop: 40,
        alignItems: 'center',
        width: '90%',
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#ccc',
    },
    adminText: {
        fontSize: 16,
        color: colors.text,
        marginBottom: 10,
    },
    staffAdminButton: {
        width: '100%',
        marginVertical: 5,
    }
});

export default Home;
