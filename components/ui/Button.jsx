// res5-mobile/components/ui/Button.jsx

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import colors from '../../constants/colors'; // 👈 रंगों को इंपोर्ट करें

const Button = ({ title, onPress, style, textStyle, variant = 'primary' }) => {
    let buttonStyle = [styles.button];
    let titleStyle = [styles.text];

    // बटन के प्रकार (variant) के अनुसार स्टाइलिंग
    if (variant === 'primary') {
        buttonStyle.push(styles.primaryButton);
        titleStyle.push(styles.primaryText);
    } else if (variant === 'secondary') {
        buttonStyle.push(styles.secondaryButton);
        titleStyle.push(styles.secondaryText);
    } else if (variant === 'danger') {
        buttonStyle.push(styles.dangerButton);
        titleStyle.push(styles.dangerText);
    }

    return (
        <TouchableOpacity
            style={[buttonStyle, style]} // Custom style को ओवरराइड करने दें
            onPress={onPress}
            activeOpacity={0.8}
        >
            <Text style={[titleStyle, textStyle]}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 100,
        marginVertical: 5,
    },
    text: {
        fontSize: 16,
        fontWeight: '700',
    },
    // Primary (Customer Action)
    primaryButton: {
        backgroundColor: colors.primary,
    },
    primaryText: {
        color: colors.white,
    },
    // Secondary (Staff/Admin Action)
    secondaryButton: {
        backgroundColor: colors.secondary,
    },
    secondaryText: {
        color: colors.white,
    },
    // Danger (Alerts, Delete)
    dangerButton: {
        backgroundColor: colors.danger,
    },
    dangerText: {
        color: colors.white,
    },
});

export default Button;