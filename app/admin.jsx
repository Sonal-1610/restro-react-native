import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, FlatList } from 'react-native';
import { router } from 'expo-router';
import Button from '../components/ui/Button';
import colors from '../constants/colors';

// Mock data for orders
const mockOrders = [
    { id: 'O1', table: 'T10', items: ['Butter Chicken', 'Garlic Naan x2'], total: 510, status: 'Pending', time: '10:00 AM' },
    { id: 'O2', table: 'T3', items: ['Paneer Tikka', 'Coca Cola'], total: 350, status: 'Preparing', time: '10:05 AM' },
    { id: 'O3', table: 'T7', items: ['Gulab Jamun'], total: 120, status: 'Ready', time: '09:50 AM' },
    { id: 'O4', table: 'T1', items: ['Biryani', 'Raita'], total: 450, status: 'Delivered', time: '09:40 AM' },
];

const AdminPanel = () => {

    const handleLogout = () => {
        // Clear session (in a real app) and redirect to Home
        router.replace('/'); 
        alert('Logged out successfully.');
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return colors.alert;
            case 'Preparing': return colors.primary;
            case 'Ready': return colors.secondary;
            case 'Delivered': return colors.success;
            default: return colors.text;
        }
    };

    const renderOrderItem = ({ item }) => (
        <View style={styles.orderCard}>
            <View style={styles.cardHeader}>
                <Text style={styles.tableText}>Table: {item.table}</Text>
                <Text style={[styles.statusText, { color: getStatusColor(item.status), borderColor: getStatusColor(item.status) }]}>
                    {item.status}
                </Text>
            </View>
            <View style={styles.cardBody}>
                {item.items.map((i, index) => (
                    <Text key={index} style={styles.itemText}>- {i}</Text>
                ))}
            </View>
            <View style={styles.cardFooter}>
                <Text style={styles.totalText}>Total: ₹{item.total}</Text>
                <Text style={styles.timeText}>{item.time}</Text>
            </View>
            {item.status !== 'Delivered' && (
                <Button
                    title="Mark Ready"
                    onPress={() => alert(`Order ${item.id} marked ready.`)}
                    variant="primary"
                    style={styles.actionButton}
                />
            )}
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <FlatList
                data={mockOrders}
                keyExtractor={item => item.id}
                renderItem={renderOrderItem}
                contentContainerStyle={styles.listContainer}
                ListHeaderComponent={() => (
                    <View style={styles.dashboardHeader}>
                        <Text style={styles.dashboardTitle}>Live Orders</Text>
                        <Button
                            title="Logout"
                            onPress={handleLogout}
                            variant="default"
                            style={styles.logoutButton}
                        />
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
        borderBottomColor: '#eee',
        paddingBottom: 10,
        marginBottom: 10,
    },
    tableText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.secondary,
    },
    statusText: {
        fontSize: 14,
        fontWeight: 'bold',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 5,
        borderWidth: 1,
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
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    totalText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.primary,
    },
    timeText: {
        fontSize: 12,
        color: '#999',
    },
    actionButton: {
        marginTop: 15,
        width: '100%',
    }
});

export default AdminPanel;
