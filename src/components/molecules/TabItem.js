import { TouchableOpacity } from 'react-native';
import { colors } from '../../theme';
import Icon from '../atomos/Icon';

export default function TabItem({ icon, active, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ padding: 8 }}>
      <Icon name={icon} size={26} color={active ? colors.green : colors.text} />
    </TouchableOpacity>
  );
}
