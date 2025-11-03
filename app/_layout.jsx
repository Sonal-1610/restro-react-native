import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import colors from '../constants/colors';

// 🚨 WARNING: 
// This file assumes you have moved the following files into the 'res5-mobile/app/' folder:
// index.jsx (was Home.jsx)
// menu.jsx (was Menu.jsx)
// cart.jsx (was Cart.jsx)
// admin.jsx (was AdminPanel.jsx)
// staff.jsx (was StaffDashboard.jsx)
// login.jsx (was Login.jsx)

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.secondary, // Dark Blue Header
          },
          headerTintColor: colors.white, // White text
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {/* The index screen (Home) doesn't need a header */}
        <Stack.Screen name="index" options={{ headerShown: false }} /> 
        
        {/* Other screens use the default header */}
        <Stack.Screen name="menu" options={{ title: 'Our Menu' }} />
        <Stack.Screen name="cart" options={{ title: 'Your Cart' }} />
        <Stack.Screen name="admin" options={{ title: 'Live Orders Dashboard' }} />
        <Stack.Screen name="staff" options={{ title: 'Staff Assignments' }} />
        <Stack.Screen name="login" options={{ title: 'Login' }} />
        
        {/* If you have sub-folders like (auth), you list them here */}
      </Stack>
    </>
  );
}
