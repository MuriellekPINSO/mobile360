import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '@constants/theme';

interface ErrorMessageProps {
  message: string;
  onDismiss?: () => void;
  style?: any;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message, 
  onDismiss,
  style 
}) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.icon}>⚠️</Text>
      <View style={styles.content}>
        <Text style={styles.text}>{message}</Text>
      </View>
      {onDismiss && (
        <TouchableOpacity 
          style={styles.closeButton}
          onPress={onDismiss}
        >
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFE5E5',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderLeftWidth: 4,
    borderLeftColor: '#FF4444',
  },
  icon: {
    fontSize: TYPOGRAPHY.sizes.lg,
    marginRight: SPACING.sm,
  },
  content: {
    flex: 1,
  },
  text: {
    color: '#C00000',
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.medium,
  },
  closeButton: {
    padding: SPACING.sm,
  },
  closeIcon: {
    color: '#C00000',
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
  },
});

export default ErrorMessage;
