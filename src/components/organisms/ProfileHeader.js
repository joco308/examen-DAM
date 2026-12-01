import { View, StyleSheet } from 'react-native';
import UserInfo from '../molecules/UserInfo';
import NotificationBell from '../molecules/NotificationBell';
import { colors } from '../../theme';

export default function ProfileHeader({ user, notifications }) {
  return (
    <View style={styles.card}>
      <UserInfo {...user} />
      <NotificationBell count={notifications} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
});
