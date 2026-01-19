import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '@constants/theme';

interface CaptureScreenProps {
  navigation: any;
}

const CaptureScreen: React.FC<CaptureScreenProps> = ({ navigation }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState('0:00');
  const [progress, setProgress] = useState(0);

  const handleStartCapture = () => {
    setIsRecording(true);
    // TODO: Implement camera capture
    console.log('Starting capture...');
  };

  const handlePauseCapture = () => {
    setIsPaused(!isPaused);
  };

  const handleStopCapture = () => {
    setIsRecording(false);
    setIsPaused(false);
    // TODO: Navigate to preview
    navigation.navigate('Preview', { panoramaId: 'temp-id' });
  };

  const handleClose = () => {
    navigation.goBack();
  };

  if (!isRecording) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.icon}>📸</Text>
          <Text style={styles.title}>Capture 360° Panorama</Text>
          <Text style={styles.description}>
            Maintenez votre appareil steady et tournoyer lentement
          </Text>
          <TouchableOpacity
            style={styles.startButton}
            onPress={handleStartCapture}
          >
            <Text style={styles.startButtonText}>Commencer la capture</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.recordingContainer}>
      {/* Header */}
      <View style={styles.recordingHeader}>
        <Text style={styles.timer}>{duration}</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.headerIcon}>🔄</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.headerIcon}>🔊</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleClose} style={styles.headerButton}>
          <Text style={styles.headerIcon}>❌</Text>
        </TouchableOpacity>
      </View>

      {/* Live Preview */}
      <View style={styles.previewContainer}>
        <View style={styles.previewBox}>
          <Text style={styles.previewText}>Prévisualisation caméra</Text>
        </View>
        <View style={styles.progressIndicator}>
          <View
            style={[
              styles.progressBar,
              { width: `${progress * 100}%` },
            ]}
          />
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton}>
          <Text style={styles.controlText}>⟲10</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.playButton, isPaused && styles.pausedButton]}
          onPress={handlePauseCapture}
        >
          <Text style={styles.playIcon}>
            {isPaused ? '▶️' : '⏸️'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton}>
          <Text style={styles.controlText}>10⟳</Text>
        </TouchableOpacity>
      </View>

      {/* Status */}
      {isPaused && (
        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>EN PAUSE</Text>
        </View>
      )}

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleStopCapture}
        >
          <Text style={styles.actionButtonText}>Terminer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  icon: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  description: {
    fontSize: TYPOGRAPHY.sizes.base,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  startButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 8,
  },
  startButtonText: {
    color: COLORS.surface,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  recordingContainer: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  recordingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  timer: {
    color: COLORS.surface,
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.bold,
  },
  headerButton: {
    padding: SPACING.md,
  },
  headerIcon: {
    fontSize: TYPOGRAPHY.sizes.lg,
  },
  previewContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  previewBox: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: COLORS.border,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  previewText: {
    color: COLORS.textLight,
    fontSize: TYPOGRAPHY.sizes.base,
  },
  progressIndicator: {
    width: '100%',
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
  },
  controlButton: {
    padding: SPACING.md,
  },
  controlText: {
    color: COLORS.surface,
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
  },
  playButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pausedButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  playIcon: {
    fontSize: TYPOGRAPHY.sizes.xl,
  },
  statusContainer: {
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },
  statusText: {
    color: COLORS.surface,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontSize: TYPOGRAPHY.sizes.base,
  },
  bottomActions: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  actionButton: {
    backgroundColor: COLORS.danger,
    paddingVertical: SPACING.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    color: COLORS.surface,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
});

export default CaptureScreen;
