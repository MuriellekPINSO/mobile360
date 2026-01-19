import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '@constants/theme';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Button: React.FC<ButtonProps> = ({
  onPress,
  title,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  style,
  textStyle,
}) => {
  const variantStyles = {
    primary: {
      backgroundColor: COLORS.primary,
      borderColor: 'transparent',
    },
    secondary: {
      backgroundColor: COLORS.surface,
      borderColor: COLORS.primary,
    },
    danger: {
      backgroundColor: COLORS.danger,
      borderColor: 'transparent',
    },
  };

  const sizeStyles = {
    sm: {
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.md,
      minHeight: 36,
    },
    md: {
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.lg,
      minHeight: 44,
    },
    lg: {
      paddingVertical: SPACING.lg,
      paddingHorizontal: SPACING.xl,
      minHeight: 52,
    },
  };

  const buttonStyles = [
    styles.button,
    variantStyles[variant],
    sizeStyles[size],
    disabled && styles.disabled,
    style,
  ];

  const textColor = variant === 'secondary' ? COLORS.primary : COLORS.surface;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={buttonStyles}
    >
      {icon && icon}
      <Text
        style={[
          styles.text,
          { color: textColor },
          textStyle,
        ]}
      >
        {loading ? 'Chargement...' : title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    ...SHADOWS.md,
  },
  text: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  disabled: {
    opacity: 0.5,
  },
});

export default Button;
