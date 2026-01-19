import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useSettingsStore } from '@store/index';
import { Button } from '@components/index';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '@constants/theme';

interface SettingsScreenProps {
  navigation: any;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const settings = useSettingsStore((state) => state.settings);
  const updateSettings = useSettingsStore((state) => state.updateSettings);
  const [localSettings, setLocalSettings] = useState(settings);

  const handleQualityChange = (quality: '2k' | '4k' | '8k') => {
    setLocalSettings({ ...localSettings, captureQuality: quality });
    updateSettings({ captureQuality: quality });
  };

  const handleDurationChange = (duration: number) => {
    setLocalSettings({ ...localSettings, captureDuration: duration });
    updateSettings({ captureDuration: duration });
  };

  const toggleSetting = (key: string, value: boolean) => {
    setLocalSettings({ ...localSettings, [key]: value });
    updateSettings({ [key]: value });
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Text style={styles.backText}>← Retour</Text>
      </TouchableOpacity>

      <Text style={styles.pageTitle}>Paramètres</Text>

      {/* CAPTURE Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎥 CAPTURE</Text>

        <SettingItem
          label="Qualité par défaut"
          value={localSettings.captureQuality}
          type="select"
          options={[
            { label: 'Haute (4K)', value: '4k' },
            { label: 'Ultra (8K)', value: '8k' },
          ]}
          onSelectChange={(value) => handleQualityChange(value as '4k' | '8k')}
        />

        <SettingItem
          label="Durée de capture"
          value={`${localSettings.captureDuration} secondes`}
          type="text"
        />

        <ToggleSetting
          label="Activer le son"
          value={localSettings.notifications}
          onChange={(value) => toggleSetting('notifications', value)}
        />

        <ToggleSetting
          label="Stabilisation automatique"
          value={true}
          onChange={(value) => console.log(value)}
        />

        <ToggleSetting
          label="Mode grille d'aide"
          value={localSettings.gridLines}
          onChange={(value) => toggleSetting('gridLines', value)}
        />
      </View>

      {/* STORAGE Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💾 STOCKAGE</Text>

        <SettingItem
          label="Stockage utilisé"
          value="2.4 GB / 5 GB"
          type="text"
        />

        <ToggleSetting
          label="Sauvegarde automatique"
          value={localSettings.autoCloudSync}
          onChange={(value) => toggleSetting('autoCloudSync', value)}
        />

        <ToggleSetting
          label="Compression automatique"
          value={false}
          onChange={(value) => console.log(value)}
        />

        <Button
          title="Vider le cache"
          onPress={() => console.log('Clear cache')}
          variant="secondary"
          style={{ marginTop: SPACING.md }}
        />
      </View>

      {/* NOTIFICATIONS Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔔 NOTIFICATIONS</Text>

        <ToggleSetting
          label="Notifications générales"
          value={localSettings.notifications}
          onChange={(value) => toggleSetting('notifications', value)}
        />

        <ToggleSetting
          label="Fin de traitement"
          value={true}
          onChange={(value) => console.log(value)}
        />

        <ToggleSetting
          label="Conseils et astuces"
          value={false}
          onChange={(value) => console.log(value)}
        />
      </View>

      {/* GENERAL Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🌐 GÉNÉRAL</Text>

        <SettingItem
          label="Langue"
          value="Français"
          type="text"
        />

        <SettingItem
          label="Mode sombre"
          value={localSettings.darkMode ? 'Activé' : 'Désactivé'}
          type="toggle"
          onToggle={(value) => toggleSetting('darkMode', value)}
        />
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.version}>Version 1.0.0</Text>
        <Text style={styles.buildInfo}>Build 108</Text>
      </View>
    </ScrollView>
  );
};

interface SettingItemProps {
  label: string;
  value: string;
  type: 'text' | 'select' | 'toggle';
  options?: Array<{ label: string; value: string }>;
  onSelectChange?: (value: string) => void;
  onToggle?: (value: boolean) => void;
}

const SettingItem: React.FC<SettingItemProps> = ({
  label,
  value,
  type,
  options,
  onSelectChange,
  onToggle,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (type === 'toggle' && onToggle) {
    return (
      <ToggleSetting label={label} value={value === 'Activé'} onChange={onToggle} />
    );
  }

  if (type === 'select' && options) {
    return (
      <View>
        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => setIsExpanded(!isExpanded)}
        >
          <Text style={styles.settingLabel}>{label}</Text>
          <Text style={styles.settingValue}>{value}</Text>
        </TouchableOpacity>
        {isExpanded && (
          <View style={styles.optionsContainer}>
            {options.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={styles.optionItem}
                onPress={() => {
                  onSelectChange?.(option.value);
                  setIsExpanded(false);
                }}
              >
                <Text style={styles.optionLabel}>{option.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={styles.settingRow}>
      <Text style={styles.settingLabel}>{label}</Text>
      <Text style={styles.settingValue}>{value}</Text>
    </View>
  );
};

interface ToggleSettingProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}

const ToggleSetting: React.FC<ToggleSettingProps> = ({ label, value, onChange }) => (
  <View style={styles.toggleRow}>
    <Text style={styles.settingLabel}>{label}</Text>
    <Switch
      value={value}
      onValueChange={onChange}
      trackColor={{ false: COLORS.border, true: COLORS.primary }}
      thumbColor={value ? COLORS.primary : COLORS.textLight}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  backButton: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
  backText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  pageTitle: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    backgroundColor: COLORS.surface,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.sm,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.textLight,
    marginBottom: SPACING.md,
    textTransform: 'uppercase',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  settingLabel: {
    fontSize: TYPOGRAPHY.sizes.base,
    fontWeight: TYPOGRAPHY.weights.medium,
    color: COLORS.text,
    flex: 1,
  },
  settingValue: {
    fontSize: TYPOGRAPHY.sizes.base,
    color: COLORS.textLight,
    marginLeft: SPACING.md,
  },
  optionsContainer: {
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.md,
    marginTop: SPACING.sm,
  },
  optionItem: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  optionLabel: {
    fontSize: TYPOGRAPHY.sizes.base,
    color: COLORS.text,
  },
  footer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
    alignItems: 'center',
  },
  version: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textLight,
  },
  buildInfo: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.textLight,
    marginTop: SPACING.sm,
  },
});

export default SettingsScreen;
