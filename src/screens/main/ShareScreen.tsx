import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
  Share,
  Dimensions,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Button } from '@components/index';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '@constants/theme';

interface ShareScreenProps {
  navigation: any;
  route: any;
}

const ShareScreen: React.FC<ShareScreenProps> = ({ navigation, route }) => {
  const { panoramaId } = route.params;
  const [shareLink] = useState(`https://pano360.app/view/${panoramaId}`);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCopyLink = async () => {
    try {
      // TODO: Implement copy to clipboard using react-native-clipboard or similar
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err: any) {
      setError(err?.message || 'Erreur lors de la copie');
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Regardez mon panorama 360°: ${shareLink}`,
        url: shareLink,
        title: 'Partager mon panorama',
      });
    } catch (error: any) {
      console.error(error);
      setError(error?.message || 'Erreur lors du partage');
    }
  };

  const handleDownload = () => {
    // TODO: Implement download
    console.log('Downloading...');
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.closeButton}
      >
        <Text style={styles.closeIcon}>✖️</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Partager</Text>

      {/* Error Banner */}
      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <View style={styles.errorContent}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
          <TouchableOpacity 
            style={styles.errorClose}
            onPress={() => setError(null)}
          >
            <Text style={styles.closeErrorIcon}>✕</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Panorama Info */}
      <View style={styles.panoramaInfo}>
        <View style={[styles.thumbnail, SHADOWS.md]}>
          {/* Thumbnail placeholder */}
        </View>
        <Text style={styles.panoramaTitle}>Salon moderne</Text>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Copy Link Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.linkIcon}>📎</Text>
          <Text style={styles.sectionTitle}>Copier le lien</Text>
        </View>
        <Text style={styles.sectionDescription}>Partager la visite interactive via URL</Text>

        <View style={[styles.linkContainer, SHADOWS.sm]}>
          <Text style={styles.link} numberOfLines={1}>
            {shareLink}
          </Text>
          <TouchableOpacity onPress={handleCopyLink} style={styles.copyButton}>
            <Text style={styles.copyIcon}>📋</Text>
          </TouchableOpacity>
        </View>
        {copied && <Text style={styles.copiedText}>Copié!</Text>}
      </View>

      {/* Download Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.downloadIcon}>💾</Text>
          <Text style={styles.sectionTitle}>Télécharger</Text>
        </View>
        <Text style={styles.sectionDescription}>Export haute qualité pour listes immobilières</Text>

        <View style={styles.downloadOptions}>
          <DownloadOption label="Image JPG (4K)" onPress={handleDownload} />
          <DownloadOption label="Image PNG (4K)" onPress={handleDownload} />
          <DownloadOption label="Code HTML embarqué" onPress={handleDownload} />
        </View>
      </View>

      {/* Share Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.shareIcon}>🌐</Text>
          <Text style={styles.sectionTitle}>Partager vers...</Text>
        </View>

        <View style={styles.shareButtons}>
          <ShareButton icon="📧" label="Email" />
          <ShareButton icon="💬" label="WhatsApp" />
          <ShareButton icon="📱" label="SMS" />
          <ShareButton icon="🔗" label="Plus" />
        </View>
      </View>

      {/* QR Code Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>QR Code d'accès rapide</Text>
        <Text style={styles.sectionDescription}>
          Pour signalisation physique ou brochures imprimées
        </Text>

        <View style={[styles.qrContainer, SHADOWS.md]}>
          <QRCode
            value={shareLink}
            size={150}
            color={COLORS.text}
            backgroundColor={COLORS.surface}
          />
        </View>
      </View>

      {/* Main Share Button */}
      <View style={styles.buttonSection}>
        <Button
          title="Partager"
          onPress={handleShare}
        />
      </View>
    </ScrollView>
  );
};

interface DownloadOptionProps {
  label: string;
  onPress: () => void;
}

const DownloadOption: React.FC<DownloadOptionProps> = ({ label, onPress }) => (
  <TouchableOpacity style={styles.downloadOption} onPress={onPress}>
    <Text style={styles.downloadLabel}>{label}</Text>
    <Text style={styles.downloadArrow}>›</Text>
  </TouchableOpacity>
);

interface ShareButtonProps {
  icon: string;
  label: string;
}

const ShareButton: React.FC<ShareButtonProps> = ({ icon, label }) => (
  <TouchableOpacity style={styles.shareButton}>
    <Text style={styles.shareButtonIcon}>{icon}</Text>
    <Text style={styles.shareButtonLabel}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: SPACING.lg,
  },
  closeIcon: {
    fontSize: TYPOGRAPHY.sizes.xl,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFE5E5',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    marginHorizontal: SPACING.lg,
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
  closeErrorIcon: {
    color: '#C00000',
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
  },
  title: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  panoramaInfo: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  thumbnail: {
    width: '100%',
    height: 150,
    backgroundColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
  },
  panoramaTitle: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.lg,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  linkIcon: {
    fontSize: TYPOGRAPHY.sizes.lg,
    marginRight: SPACING.md,
  },
  downloadIcon: {
    fontSize: TYPOGRAPHY.sizes.lg,
    marginRight: SPACING.md,
  },
  shareIcon: {
    fontSize: TYPOGRAPHY.sizes.lg,
    marginRight: SPACING.md,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.text,
  },
  sectionDescription: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textLight,
    marginBottom: SPACING.md,
  },
  linkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  link: {
    flex: 1,
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.primary,
    marginRight: SPACING.md,
  },
  copyButton: {
    padding: SPACING.md,
  },
  copyIcon: {
    fontSize: TYPOGRAPHY.sizes.lg,
  },
  copiedText: {
    color: COLORS.secondary,
    fontSize: TYPOGRAPHY.sizes.sm,
    marginTop: SPACING.sm,
  },
  downloadOptions: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  downloadOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  downloadLabel: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.text,
  },
  downloadArrow: {
    fontSize: TYPOGRAPHY.sizes.lg,
    color: COLORS.textLight,
  },
  shareButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  shareButton: {
    alignItems: 'center',
    padding: SPACING.md,
  },
  shareButtonIcon: {
    fontSize: TYPOGRAPHY.sizes['2xl'],
    marginBottom: SPACING.sm,
  },
  shareButtonLabel: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.text,
  },
  qrContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    marginTop: SPACING.md,
  },
  buttonSection: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
});

export default ShareScreen;
