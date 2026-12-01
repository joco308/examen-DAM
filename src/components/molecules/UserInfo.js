import { StyleSheet, View } from 'react-native';
import { colors } from '../../theme';
import AppText from '../atomos/AppText';
import Avatar from '../atomos/Avatar';

export default function UserInfo({ name, email, avatar }) {
  return (
    <View style={styles.row}>
      <Avatar uri={avatar} />
      <View style={styles.info}>
        <AppText bold size={16}>{name}</AppText>
        <AppText size={11} color={colors.muted}>{email}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  info: { marginLeft: 12 },
});
