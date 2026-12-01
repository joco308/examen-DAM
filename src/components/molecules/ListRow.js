import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { colors } from '../../theme';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';

export default function ListRow({ icon, label, rightIcon = 'chevron-forward', onPress }) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.6}>
      <Icon name={icon} />
      <View style={styles.labelBox}>
        <AppText>{label}</AppText>
      </View>
      <Icon name={rightIcon} size={18} color={colors.muted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  labelBox: { flex: 1, marginLeft: 16 },
});