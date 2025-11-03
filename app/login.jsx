import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, Alert, ScrollView } from 'react-native';
import { router } from 'expo-router';
import Button from '../components/ui/Button'; 
import colors from '../constants/colors';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState(null); // 'admin' or 'staff'

    // 🚨 WARNING: In a real app, this should be an API call to authenticate the user
    const handleLogin = () => {
        if (!username || !password || !role) {
            Alert.alert("Missing Details", "Please enter both username and password, and select your role.");
            return;
        }

        // --- Mock Authentication Logic ---
        
        // Mock Admin Credentials
        if (role === 'admin' && username === 'admin' && password === 'pass123') {
            Alert.alert("Success", "Welcome Admin!");
            // Navigate to Admin Dashboard
            router.replace('/admin'); 
            return;
        }

        // Mock Staff Credentials
        if (role === 'staff' && username === 'staff' && password === 'pass456') {
            Alert.alert("Success", "Welcome Staff!");
            // Navigate to Staff Dashboard
            router.replace('/staff');
            return;
        }

        // Failed Authentication
        Alert.alert("Login Failed", "Invalid credentials for the selected role.");
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                
                <Text style={styles.title}>Internal Login</Text>
                <Text style={styles.subtitle}>Access Dashboard or Assignments</Text>

                {/* --- Role Selection --- */}
                <View style={styles.roleContainer}>
                    <Button
                        title="I am Admin"
                        onPress={() => setRole('admin')}
                        variant={role === 'admin' ? 'secondary' : 'default'}
                        style={styles.roleButton}
                    />
                    <Button
                        title="I am Staff"
                        onPress={() => setRole('staff')}
                        variant={role === 'staff' ? 'secondary' : 'default'}
                        style={styles.roleButton}
                    />
                </View>
                
                {role && <Text style={styles.roleSelectedText}>Role Selected: {role.toUpperCase()}</Text>}

                {/* --- Inputs --- */}
                <TextInput
                    style={styles.input}
                    placeholder="Username"
                    placeholderTextColor="#999"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                />
                
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#999"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                {/* --- Login Button --- */}
                <Button
                    title="Sign In"
                    onPress={handleLogin}
                    variant="primary"
                    disabled={!role || !username || !password}
                    style={styles.loginButton}
                />

                <Button
                    title="Go Back to Home"
                    onPress={() => router.replace('/')}
                    variant="default"
                    style={styles.backButton}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        padding: 30,
        alignItems: 'center',
        flexGrow: 1,
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.secondary,
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 30,
    },
    roleContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    roleButton: {
        width: '48%',
        marginVertical: 0,
    },
    roleSelectedText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 20,
    },
    input: {
        width: '100%',
        height: 50,
        backgroundColor: colors.white,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#ddd',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    loginButton: {
        width: '100%',
        marginTop: 10,
    },
    backButton: {
        width: '100%',
        marginTop: 10,
        backgroundColor: colors.lightGray,
    }
});

export default Login;
