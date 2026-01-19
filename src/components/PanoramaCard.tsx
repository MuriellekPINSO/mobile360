import React from 'react';
import { View, Image, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '@constants/theme';

interface PanoramaCardProps {
  id: string;
  title: string;
  thumbnail: string;
  createdAt: Date;
  onPress?: () => void;
  onMenuPress?: () => void;
}

const PanoramaCard: React.FC<PanoramaCardProps> = ({
  id,
  title,
  thumbnail,
  createdAt,
  onPress,
  onMenuPress,
}) => {
  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (hours < 1) return 'À l\'instant';
    if (hours < 24) return `Il y a ${hours}h`;
    if (days < 30) return `Il y a ${days}j`;
    return new Date(date).toLocaleDateString('fr-FR');
  };

  return (
    <TouchableOpacity style={[styles.card, SHADOWS.md]} onPress={onPress}>
      <Image
        source={{ uri: thumbnail || 'https://via.placeholder.com/200' }}
        style={styles.thumbnail}
      />
      <View style={styles.content}>
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          <TouchableOpacity onPress={onMenuPress} style={styles.menu}>
            <Text style={styles.menuIcon}>⋮</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.date}>{getTimeAgo(createdAt)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  thumbnail: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.border,
  },
  content: {
    padding: SPACING.md,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  title: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text,
    flex: 1,
  },
  menu: {
    padding: SPACING.sm,
    marginRight: -SPACING.sm,
  },
  menuIcon: {
    fontSize: TYPOGRAPHY.sizes.lg,
    color: COLORS.textLight,
  },
  date: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textLight,
  },
});

export default PanoramaCard;
