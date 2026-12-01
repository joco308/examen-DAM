import { useState } from "react";
import { Alert, SafeAreaView, StyleSheet, View } from "react-native";
import Button from '../components/atomos/Button';
import AccountCard from '../components/organisms/AccountCard';
import BottomNav from '../components/organisms/BottomNav';
import ProfileHeader from '../components/organisms/ProfileHeader';
import SettingsList from '../components/organisms/SettingsList';
import { colors } from '../theme';


const user = {
  name: 'Rey Helado',
  email: 'Rey-Helado@gmail.com',
  avatar: 'https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3ed80d1e-e49c-4742-86d7-b079b5f37dab/d8j18ej-3db94dc2-9c6e-4db6-a508-53005e6cf20b.jpg/v1/fill/w_535,h_524,q_75,strp/rey_helado_hora_de_aventura_by_lux1551_d8j18ej-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NTI0IiwicGF0aCI6IlwvZlwvM2VkODBkMWUtZTQ5Yy00NzQyLTg2ZDctYjA3OWI1ZjM3ZGFiXC9kOGoxOGVqLTNkYjk0ZGMyLTljNmUtNGRiNi1hNTA4LTUzMDA1ZTZjZjIwYi5qcGciLCJ3aWR0aCI6Ijw9NTM1In1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmltYWdlLm9wZXJhdGlvbnMiXX0.fiZEDX4041noZoK4gx7DsUHCzlesyw94u_w0h1rjSoo',
};

export default function ProfileScreen() {
  const [tab, setTab] = useState('profile');

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <ProfileHeader user={user} notifications={3} />
        <AccountCard onPress={() => Alert.alert('Account setting')} />
        <SettingsList onItemPress={(i) => Alert.alert(i.label)} />

        <View style={styles.logout}>
          <Button title="Logout" onPress={() => Alert.alert('Logout')} />
        </View>
      </View>

      <BottomNav active={tab} onChange={setTab} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  content: { flex: 1, padding: 16, paddingTop: 40 },
  logout: { alignItems: 'center', marginTop: 28 },
});