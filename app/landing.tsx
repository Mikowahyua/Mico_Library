import Navbar from '@/components/navbar';
import { BookOpen, Search, Star, Library } from 'lucide-react-native';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function LandingScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [displayText, setDisplayText] = useState('');

  const fullText = 'Selamat Datang di PerpusMick';

  useEffect(() => {
    let index = 0;
    let isDeleting = false;

    const interval = setInterval(() => {
      if (!isDeleting) {
        setDisplayText(fullText.slice(0, index));
        index++;

        if (index > fullText.length) {
          isDeleting = true;
          index = fullText.length;
        }
      } else {
        setDisplayText(fullText.slice(0, index));
        index--;

        if (index < 0) {
          isDeleting = false;
          index = 0;
        }
      }
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.heroSection}>
        <Text style={[styles.heroTitle, { color: colors.text }]}>
          {displayText}
          <Text style={styles.cursor}>|</Text>
        </Text>

        <Text style={[styles.heroSubtitle, { color: colors.tint }]}>
          Jelajahi ribuan buku dan perluas wawasan Anda
        </Text>

        <TouchableOpacity
          style={[styles.ctaButton, { backgroundColor: colors.tint }]}
          onPress={() => router.push('/regist')}
        >
          <Text style={styles.ctaButtonText}>Daftar Sekarang</Text>
        </TouchableOpacity>
      </View>

      {/* ===== FITUR ===== */}
      <View style={styles.featuresSection}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Fitur Unggulan
        </Text>

        <View style={styles.featureGrid}>
          {[
            { icon: BookOpen, title: 'Koleksi Buku', desc: 'Ribuan buku pilihan' },
            { icon: Search, title: 'Pencarian', desc: 'Temukan buku dengan mudah' },
            { icon: Star, title: 'Rating', desc: 'Lihat rating dari pembaca' },
            { icon: Library, title: 'Rekomendasi', desc: 'Saran buku terbaik' },
          ].map((feature, index) => {
            const Icon = feature.icon;

            return (
              <View
                key={index}
                style={[
                  styles.featureCard,
                  { backgroundColor: colors.tint + '15' },
                ]}
              >
                <Icon size={32} color={colors.text} />

                <Text style={[styles.featureTitle, { color: colors.text }]}>
                  {feature.title}
                </Text>

                <Text
                  style={[
                    styles.featureDesc,
                    { color: colors.text + '99' },
                  ]}
                >
                  {feature.desc}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

 const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroSection: {
    paddingHorizontal: 20,
    paddingVertical: 60,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  cursor: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  heroSubtitle: {
    fontSize: 18,
    marginBottom: 30,
    textAlign: 'center',
  },
  ctaButton: {
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 8,
  },
  ctaButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  featuresSection: {
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },

   featureGrid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  columnGap: 12,
  rowGap: 12,
},

 
  featureCard: {
  flexBasis: '48%',   
  padding: 20,
  borderRadius: 14,
  alignItems: 'center',
},

  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
    textAlign: 'center',
  },
  featureDesc: {
    fontSize: 12,
    marginTop: 6,
    textAlign: 'center',
  },
});
