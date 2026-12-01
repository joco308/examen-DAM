import { Image, View } from 'react-native';
import Icon from './Icon';

export default function Avatar({ uri, size = 44 }) {
  if (!uri) {
    return (
      <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="person" size={size * 0.5} />
      </View>
    );
  }
  return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />;
}