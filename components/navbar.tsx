import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Navbar() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const navItems = [
    { label: 'Home', route: '/Beranda' },
    { label: 'Explore', route: '/(tabs)/explore' },
    { label: 'About', route: '#' },
    { label: 'Contact', route: '#' },
  ];

  return (
    <View style={[styles.navbar, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        <TouchableOpacity 
          onPress={() => router.push('/')}
          style={styles.logo}
        >
          <Text style={[styles.logoText, { color: colors.tint }]}>
           </Text>
        </TouchableOpacity>

        <View style={styles.navItems}>
          {navItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => item.route !== '#' && router.push(item.route as any)}
              style={styles.navItem}
            >
              <Text style={[styles.navItemText, { color: colors.text }]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
  },
  logo: {
    flex: 0,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  navItems: {
    flexDirection: 'row',
    gap: 30,
  },
  navItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  navItemText: {
    fontSize: 16,
    fontWeight: '500',
  },
});
