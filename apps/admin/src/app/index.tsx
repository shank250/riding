import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../lib/auth';

export default function Home() {
  const { user, logout } = useAuth();
  return (
    <View style={s.wrap}>
      <Text style={s.title}>Riding Admin</Text>
      <Text style={s.sub}>Signed in as {user?.name} ({user?.role})</Text>
      <Pressable style={s.btn} onPress={logout}><Text style={s.btnText}>Log out</Text></Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 28, fontWeight: '700' },
  sub: { fontSize: 16, opacity: 0.7 },
  btn: { backgroundColor: '#111', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: '600' },
});
