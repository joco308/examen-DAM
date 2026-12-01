import { View, StyleSheet } from 'react-native';
import TabItem from '../molecules/TabItem';
import { colors } from '../../theme';

const tabs = [
  { key: 'home', icon: 'home-outline' },
  { key: 'tasks', icon: 'document-text-outline' },
  { key: 'profile', icon: 'person' },
];

export default function BottomNav({ active = 'profile', onChange }) {
  return (
    <View style={styles.bar}>
      {tabs.map((t) => (
        <TabItem
          key={t.key}
          icon={t.icon}
          active={active === t.key}
          onPress={() => onChange?.(t.key)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.card,
    paddingVertical: 10,
    paddingBottom: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
});
