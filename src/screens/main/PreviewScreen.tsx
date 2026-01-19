import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { Button } from '@components/index';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '@constants/theme';

interface PreviewScreenProps {
  navigation: any;
  route: any;
}

const PreviewScreen: React.FC<PreviewScreenProps> = ({ navigation, route }) => {
  const { panoramaId } = route.params;
  const [title, setTitle] = useState('Nouvelle pièce');

  const handleVisualize = () => {
    navigation.navigate('Viewer', { panoramaId });
  };

  const handleShare = () => {
    navigation.navigate('Share', { panoramaId });
  };

  const handleSave = () => {
    // TODO: Save panorama to library
    navigation.popToTop();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Text style={styles.backText}>← Retour</Text>
      </TouchableOpacity>

      {/* Success Message */}
      <View style={styles.successSection}>
        <Text style={styles.successIcon}>✅</Text>
        <Text style={styles.successTitle}>Panorama créé !</Text>
      </View>

      {/* Preview Thumbnail */}
      <View style={[styles.thumbnail, SHADOWS.md]}>
        <Image
          source={{ uri: 'https://via.placeholder.com/200' }}
          style={styles.thumbnailImage}
        />
      </View>

      {/* Title Input */}
      <View style={styles.formSection}>
        <Text style={styles.label}>Nommer votre panorama:</Text>
        <View style={[styles.inputContainer, SHADOWS.sm]}>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Nom du panorama"
            placeholderTextColor={COLORS.textLight}
          />
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsSection}>
        <Button
          title="👁️ Visualiser"
          onPress={handleVisualize}
        />
        <Button
          title="📤 Partager"
          onPress={handleShare}
          variant="secondary"
          style={{ marginTop: SPACING.md }}
        />
        <Button
          title="💾 Enregistrer"
          onPress={handleSave}
          variant="secondary"
          style={{ marginTop: SPACING.md }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
  backButton: {
    marginBottom: SPACING.lg,
  },
  backText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  successSection: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  successIcon: {
    fontSize: 48,
    marginBottom: SPACING.md,
  },
  successTitle: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text,
  },
  thumbnail: {
    width: '100%',
    height: 250,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.xl,
    backgroundColor: COLORS.border,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  formSection: {
    marginBottom: SPACING.xl,
  },
  label: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.medium,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  inputContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  input: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    fontSize: TYPOGRAPHY.sizes.base,
    color: COLORS.text,
  },
  actionsSection: {
    flex: 1,
    justifyContent: 'flex-end',
  },
});

export default PreviewScreen;
