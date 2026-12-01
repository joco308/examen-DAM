import { View, StyleSheet } from 'react-native';
import ListRow from '../molecules/ListRow';
import { colors } from '../../theme';

const items = [
  { id: 1, icon: 'language-outline', label: 'Language' },
  { id: 2, icon: 'chatbubble-ellipses-outline', label: 'Feedback' },
  { id: 3, icon: 'star-outline', label: 'Rate us' },
  { id: 4, icon: 'arrow-up-circle-outline', label: 'New Version' },
];

export default function SettingsList({ onItemPress }) {
  return (
    <View style={styles.card}>
      {items.map((item) => (
        <ListRow
          key={item.id}
          icon={item.icon}
          label={item.label}
          onPress={() => onItemPress?.(item)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginTop: 14,
  },
});
