import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, Alert } from 'react-native';
import { router } from 'expo-router';
import Button from '../components/ui/Button';
import colors from '../constants/colors';

// Mock data (Ready orders are the focus for staff)
const mockReadyOrders = [
    { id: 'O3', table: 'T7', items: ['Gulab Jamun', 'Tea'], total: 180, time: '10:00 AM' },
    { id: 'O5', table: 'T12', items: ['Veg Thali', 'Water Bottle'], total: 400, time: '10:15 AM' },
    // Only "Ready" orders appear here for simplicity
];

const StaffDashboard = () => {

    const handleLogout = () => {
        // Clear session (in a real app) and redirect to Home
        router.replace('/'); 
        Alert.alert('Logged out', 'You have been logged out successfully.');
    };

    const handleDeliverOrder = (orderId, table) => {
        // Mock action: In a real app, this would update the database
        Alert.alert(
            "Order Delivered",
            `Order ${orderId} has been delivered to Table ${table}.`,
            [{ text: "OK" }]
        );
        // After delivery, the order should disappear from this list (in a real app)
    };

    const renderOrderAssignment = ({ item }) => (
        <View style={styles.orderCard}>
            <View style={styles.cardHeader}>
                <Text style={styles.tableText}>Table {item.table}</Text>
                <Text style={styles.statusText}>READY FOR DELIVERY</Text>
            </View>
            <View style={styles.cardBody}>
                {item.items.map((i, index) => (
                    <Text key={index} style={styles.itemText}>- {i}</Text>
                ))}
            </View>
            <View style={styles.cardFooter}>
                <Text style={styles.timeText}>Ready since: {item.time}</Text>
            </View>
            
            <Button
                title={`Deliver to Table ${item.table}`}
                onPress={() => handleDeliverOrder(item.id, item.table)}
                variant="secondary"
                style={styles.actionButton}
            />
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <FlatList
                data={mockReadyOrders}
                keyExtractor={item => item.id}
                renderItem={renderOrderAssignment}
                contentContainerStyle={styles.listContainer}
                ListHeaderComponent={() => (
                    <View style={styles.dashboardHeader}>
                        <Text style={styles.dashboardTitle}>Orders to Deliver</Text>
                        <Button
                            title="Logout"
                            onPress={handleLogout}
                            variant="default"
                            style={styles.logoutButton}
                        />
                    </View>
                )}
                ListEmptyComponent={() => (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No Orders Ready for Delivery! 🥳</Text>
                    </View>
                )}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    listContainer: {
        padding: 10,
    },
    dashboardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
    },
    dashboardTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
        flexShrink: 1,
    },
    logoutButton: {
        width: 100,
        backgroundColor: colors.alert, 
        marginVertical: 0,
    },
    orderCard: {
        backgroundColor: colors.white,
        borderRadius: 10,
        padding: 15,
        marginVertical: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: colors.secondary,
        paddingBottom: 10,
        marginBottom: 10,
    },
    tableText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.secondary,
    },
    statusText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: colors.success,
    },
    cardBody: {
        marginBottom: 10,
    },
    itemText: {
        fontSize: 15,
        color: colors.text,
        lineHeight: 22,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 10,
    },
    timeText: {
        fontSize: 12,
        color: '#999',
    },
    actionButton: {
        marginTop: 10,
        width: '100%',
    },
    emptyContainer: {
        padding: 40,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 18,
        color: '#666',
        textAlign: 'center',
    }
});

export default StaffDashboard;
