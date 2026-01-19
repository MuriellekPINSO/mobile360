import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { usePanoramaStore } from '@store/index';
import { Button, PanoramaCard, Loading } from '@components/index';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '@constants/theme';

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [filteredPanoramas, setFilteredPanoramas] = useState<any[]>([]);

  const panoramas = usePanoramaStore((state) => state.panoramas);
  const loading = usePanoramaStore((state) => state.loading);
  const error = usePanoramaStore((state) => state.error);
  const fetchPanoramas = usePanoramaStore((state) => state.fetchPanoramas);
  const clearError = usePanoramaStore((state) => state.clearError);

  useEffect(() => {
    fetchPanoramas();
  }, []);

  useEffect(() => {
    if (search.trim() === '') {
      setFilteredPanoramas(panoramas);
    } else {
      const filtered = panoramas.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredPanoramas(filtered);
    }
  }, [search, panoramas]);

  const handleCreatePanorama = () => {
    navigation.navigate('Capture');
  };

  const handleViewPanorama = (panorama: any) => {
    navigation.navigate('Viewer', { panoramaId: panorama.id });
  };

  const handleMenuPress = (panorama: any) => {
    // TODO: Show context menu
    console.log('Menu pressed for:', panorama.id);
  };

  if (loading && panoramas.length === 0) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mes Panoramas</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Profile')}
          style={styles.profileButton}
        >
          <Text style={styles.profileIcon}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* Error Banner */}
      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <View style={styles.errorContent}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
          <TouchableOpacity 
            style={styles.errorClose}
            onPress={clearError}
          >
            <Text style={styles.closeIcon}>✕</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Search Bar */}
      <View style={[styles.searchContainer, SHADOWS.sm]}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          placeholder="Rechercher..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
          placeholderTextColor={COLORS.textLight}
        />
      </View>

      {/* Create New Button */}
      <Button
        title="+ Nouveau Panorama"
        onPress={handleCreatePanorama}
        style={styles.createButton}
      />

      {/* Panorama List or Empty State */}
      {filteredPanoramas.length > 0 ? (
        <FlatList
          data={filteredPanoramas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PanoramaCard
              id={item.id}
              title={item.title}
              thumbnail={item.thumbnail}
              createdAt={item.createdAt}
              onPress={() => handleViewPanorama(item)}
              onMenuPress={() => handleMenuPress(item)}
            />
          )}
          contentContainerStyle={styles.listContainer}
          scrollEnabled={true}
        />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📸</Text>
          <Text style={styles.emptyTitle}>Aucun panorama créé</Text>
          <Text style={styles.emptyDescription}>
            Commencez à capturer vos premières visites virtuelles
          </Text>
          <Button
            title="+ Créer mon premier panorama"
            onPress={handleCreatePanorama}
            style={styles.emptyButton}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text,
  },
  profileButton: {
    padding: SPACING.md,
  },
  profileIcon: {
    fontSize: TYPOGRAPHY.sizes.xl,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFE5E5',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderLeftWidth: 4,
    borderLeftColor: '#FF4444',
  },
  errorIcon: {
    fontSize: TYPOGRAPHY.sizes.lg,
    marginRight: SPACING.sm,
  },
  errorContent: {
    flex: 1,
  },
  errorText: {
    color: '#C00000',
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.medium,
  },
  errorClose: {
    padding: SPACING.sm,
  },
  closeIcon: {
    color: '#C00000',
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    height: 44,
  },
  searchIcon: {
    fontSize: TYPOGRAPHY.sizes.lg,
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: TYPOGRAPHY.sizes.base,
    color: COLORS.text,
  },
  createButton: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  listContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  emptyDescription: {
    fontSize: TYPOGRAPHY.sizes.base,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  emptyButton: {
    width: '100%',
  },
});

export default HomeScreen;
