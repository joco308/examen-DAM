import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors } from '../../theme';

export default function Button({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.btn} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: colors.red,
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 10,
    elevation: 4,
    shadowColor: colors.red,
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  text: { color: '#fff', fontWeight: '700', fontSize: 14 },
});