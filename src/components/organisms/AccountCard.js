import { View, StyleSheet } from 'react-native';
import ListRow from '../molecules/ListRow';
import { colors } from '../../theme';

export default function AccountCard({ onPress }) {
  return (
    <View style={styles.card}>
      <ListRow
        icon="person-circle-outline"
        label="Account setting"
        rightIcon="create-outline"
        onPress={onPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginTop: 16,
  },
});
