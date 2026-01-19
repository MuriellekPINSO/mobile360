import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '@constants/theme';

interface ViewerScreenProps {
  navigation: any;
  route: any;
}

const ViewerScreen: React.FC<ViewerScreenProps> = ({ navigation, route }) => {
  const { panoramaId } = route.params;
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  const handleShare = () => {
    navigation.navigate('Share', { panoramaId });
  };

  const handleMenu = () => {
    // TODO: Show menu
    console.log('Menu pressed');
  };

  const handleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  if (isFullscreen) {
    return (
      <View style={styles.fullscreenContainer}>
        {/* Panorama View */}
        <View style={styles.panoramaViewFullscreen} />

        {/* Close Button */}
        <TouchableOpacity
          style={styles.closeButtonFullscreen}
          onPress={() => setIsFullscreen(false)}
        >
          <Text style={styles.closeIcon}>✖️</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title} numberOfLines={1}>
          Salon moderne
        </Text>

        <View style={styles.headerActions}>
          <TouchableOpacity onPress={handleShare} style={styles.headerButton}>
            <Text style={styles.headerIcon}>📤</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleMenu} style={styles.headerButton}>
            <Text style={styles.headerIcon}>⋮</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Panorama Viewer */}
      <View style={styles.viewerSection}>
        <View style={styles.panoramaView}>
          <Text style={styles.viewerPlaceholder}>
            Vue panoramique 360° interactive{'\n'}
            👆 Glissez pour explorer
          </Text>
        </View>

        {/* Zoom Controls */}
        <View style={styles.controls}>
          <View style={styles.zoomControl}>
            <Text style={styles.zoomLabel}>🔍 Zoom</Text>
            <View style={styles.zoomSlider}>
              <Text style={styles.zoomValue}>-</Text>
              <View style={styles.slider} />
              <Text style={styles.zoomValue}>+</Text>
            </View>
          </View>

          <View style={styles.compassControl}>
            <Text style={styles.compassLabel}>🧭 Boussole: Nord ↑</Text>
          </View>

          <TouchableOpacity
            onPress={handleFullscreen}
            style={styles.fullscreenButton}
          >
            <Text style={styles.fullscreenIcon}>⛶</Text>
          </TouchableOpacity>
        </View>
      </View>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    padding: SPACING.md,
    marginLeft: -SPACING.md,
  },
  backIcon: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
  },
  title: {
    flex: 1,
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text,
    marginHorizontal: SPACING.md,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    padding: SPACING.md,
  },
  headerIcon: {
    fontSize: TYPOGRAPHY.sizes.lg,
  },
  viewerSection: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  panoramaView: {
    flex: 1,
    backgroundColor: COLORS.border,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  viewerPlaceholder: {
    color: COLORS.textLight,
    textAlign: 'center',
    fontSize: TYPOGRAPHY.sizes.base,
  },
  controls: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: SPACING.md,
  },
  zoomControl: {
    marginBottom: SPACING.md,
  },
  zoomLabel: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  zoomSlider: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  slider: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    marginHorizontal: SPACING.md,
  },
  zoomValue: {
    fontSize: TYPOGRAPHY.sizes.base,
    color: COLORS.text,
    fontWeight: TYPOGRAPHY.weights.bold,
  },
  compassControl: {
    marginBottom: SPACING.md,
  },
  compassLabel: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.text,
  },
  fullscreenButton: {
    alignSelf: 'flex-end',
    padding: SPACING.md,
  },
  fullscreenIcon: {
    fontSize: TYPOGRAPHY.sizes.lg,
  },
  fullscreenContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  panoramaViewFullscreen: {
    flex: 1,
    width: '100%',
    backgroundColor: '#333',
  },
  closeButtonFullscreen: {
    position: 'absolute',
    top: SPACING.lg,
    right: SPACING.lg,
    padding: SPACING.md,
  },
  closeIcon: {
    fontSize: TYPOGRAPHY.sizes.xl,
  },
});

export default ViewerScreen;
