import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useAuthStore } from '@store/index';
import { Button } from '@components/index';
import { COLORS, SPACING, TYPOGRAPHY } from '@constants/theme';

interface ProfileScreenProps {
  navigation: any;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const mockUser = {
    name: 'Jonathan Miller',
    email: 'jonathan@example.com',
    avatar: '👤',
    location: 'New York, NY',
    totalPanoramas: 124,
    totalViews: 12500,
    storageUsed: 7.5,
    storageTotal: 10,
    subscription: 'Premium Tier' as const,
  };

  const handleLogout = async () => {
    await logout();
    navigation.replace('AuthStack');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatar}>{mockUser.avatar}</Text>
            <View style={styles.proBadge}>
              <Text style={styles.proBadgeText}>PRO</Text>
            </View>
          </View>
          <Text style={styles.name}>{mockUser.name}</Text>
          <Text style={styles.email}>{mockUser.email}</Text>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate('EditProfile')}
          style={styles.editButton}
        >
          <Text style={styles.editIcon}>✏️</Text>
        </TouchableOpacity>
      </View>

      {/* Statistics */}
      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{mockUser.totalPanoramas}</Text>
          <Text style={styles.statLabel}>TOTAL PANORAMAS</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {(mockUser.totalViews / 1000).toFixed(1)}k
          </Text>
          <Text style={styles.statLabel}>TOTAL VIEWS</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{mockUser.storageUsed}GB</Text>
          <Text style={styles.statLabel}>STOCKÉ</Text>
        </View>
      </View>

      {/* Cloud Storage */}
      <View style={styles.section}>
        <View style={styles.storageHeader}>
          <Text style={styles.storageIcon}>☁️</Text>
          <View style={styles.storageInfo}>
            <Text style={styles.storageTitle}>Cloud Storage</Text>
            <Text style={styles.storageSize}>
              {mockUser.storageUsed}GB / {mockUser.storageTotal}GB
            </Text>
          </View>
        </View>
        <View style={styles.progressContainer}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${(mockUser.storageUsed / mockUser.storageTotal) * 100}%`,
              },
            ]}
          />
        </View>
        <Text style={styles.storageUsage}>
          {Math.round((mockUser.storageUsed / mockUser.storageTotal) * 100)}% de votre plan professionnel utilisé
        </Text>
      </View>

      {/* Settings Sections */}
      <View style={styles.section}>
        <MenuSection
          title="Subscription Plan"
          items={[
            { label: mockUser.subscription, icon: '📋' },
          ]}
          onPress={() => console.log('Subscription')}
        />
      </View>

      <View style={styles.section}>
        <MenuSection
          title="App Settings"
          items={[
            { label: 'Preferences & Security', icon: '⚙️' },
          ]}
          onPress={() => navigation.navigate('Settings')}
        />
      </View>

      <View style={styles.section}>
        <MenuSection
          title="Help Center"
          items={[
            { label: 'Tutorials & Support', icon: '❓' },
          ]}
          onPress={() => console.log('Help')}
        />
      </View>

      {/* Logout Button */}
      <View style={styles.logoutSection}>
        <Button
          title="🚪 Déconnexion"
          onPress={handleLogout}
          variant="danger"
        />
      </View>
    </ScrollView>
  );
};

interface MenuSectionProps {
  title: string;
  items: Array<{ label: string; icon: string }>;
  onPress: () => void;
}

const MenuSection: React.FC<MenuSectionProps> = ({ title, items, onPress }) => (
  <View>
    <Text style={styles.sectionTitle}>{title}</Text>
    {items.map((item, index) => (
      <TouchableOpacity
        key={index}
        style={styles.menuItem}
        onPress={onPress}
      >
        <Text style={styles.menuIcon}>{item.icon}</Text>
        <Text style={styles.menuLabel}>{item.label}</Text>
        <Text style={styles.menuArrow}>›</Text>
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: SPACING.md,
  },
  avatar: {
    fontSize: 64,
  },
  proBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 12,
  },
  proBadgeText: {
    color: COLORS.surface,
    fontSize: TYPOGRAPHY.sizes.xs,
    fontWeight: TYPOGRAPHY.weights.bold,
  },
  name: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  email: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textLight,
  },
  editButton: {
    alignSelf: 'flex-end',
    padding: SPACING.md,
    marginTop: -SPACING.xl,
    marginRight: -SPACING.md,
  },
  editIcon: {
    fontSize: TYPOGRAPHY.sizes.xl,
  },
  stats: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.surface,
    marginBottom: SPACING.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
  },
  statValue: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text,
  },
  statLabel: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.textLight,
    marginTop: SPACING.sm,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.surface,
    marginBottom: SPACING.md,
  },
  storageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  storageIcon: {
    fontSize: TYPOGRAPHY.sizes.xl,
    marginRight: SPACING.md,
  },
  storageInfo: {
    flex: 1,
  },
  storageTitle: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text,
  },
  storageSize: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textLight,
    marginTop: SPACING.sm,
  },
  progressContainer: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  storageUsage: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.textLight,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.sm,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.textLight,
    marginBottom: SPACING.md,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuIcon: {
    fontSize: TYPOGRAPHY.sizes.lg,
    marginRight: SPACING.md,
  },
  menuLabel: {
    flex: 1,
    fontSize: TYPOGRAPHY.sizes.base,
    color: COLORS.text,
  },
  menuArrow: {
    fontSize: TYPOGRAPHY.sizes.lg,
    color: COLORS.textLight,
  },
  logoutSection: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
  },
});

export default ProfileScreen;
