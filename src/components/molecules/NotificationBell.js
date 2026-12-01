import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../../theme';
import Icon from '../atomos/Icon';

export default function NotificationBell({ count = 0, onPress }) {
  return (
    <TouchableOpacity style={styles.circle} onPress={onPress}>
      <Icon name="notifications-outline" size={20} />
      {count > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center', justifyContent: 'center',
  },
  badge: {
    position: 'absolute', top: 2, right: 2,
    backgroundColor: colors.red,
    minWidth: 14, height: 14, borderRadius: 7,
    alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 8, fontWeight: '700' },
});
