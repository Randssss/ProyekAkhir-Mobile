import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '../constants/theme';

type ThemeToggleProps = {
  compact?: boolean;
};

export default function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { isDark, toggleTheme, colors } = useAppTheme();

  return (
    <TouchableOpacity
      onPress={toggleTheme}
      activeOpacity={0.85}
      style={[
        styles.button,
        {
          backgroundColor: isDark ? colors.surface : 'rgba(255,255,255,0.18)',
          borderColor: isDark ? colors.border : 'rgba(255,255,255,0.24)',
        },
        compact && styles.compact,
      ]}
    >
      <View style={styles.iconWrap}>
        <MaterialCommunityIcons
          name={isDark ? 'weather-sunny' : 'weather-night'}
          size={16}
          color={isDark ? colors.primary : '#FFFFFF'}
        />
      </View>
      <Text style={[styles.label, { color: isDark ? colors.textPrimary : '#FFFFFF' }]}>
        {isDark ? 'Light' : 'Dark'}
      </Text>
      <View
        style={[
          styles.dot,
          { backgroundColor: isDark ? colors.primary : 'rgba(255,255,255,0.9)' },
        ]}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  compact: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  iconWrap: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
