import { Colors } from '@/constants/theme';
import { User, Mail, Lock, Save, BookIcon,EyeIcon, EyeClosedIcon } from "lucide-react-native";

import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    ImageBackground
} from 'react-native';

export default function RegisterScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      Alert.alert('Error', 'Nama lengkap harus diisi');
      return false;
    }
    if (!formData.email.includes('@')) {
      Alert.alert('Error', 'Email tidak valid');
      return false;
    }
    if (formData.password.length < 6) {
      Alert.alert('Error', 'Password minimal 6 karakter');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Password tidak cocok');
      return false;
    }
    return true;
  };

  const handleRegister = () => {
    if (validateForm()) {
      Alert.alert('Success', 'Pendaftaran berhasil!');
      router.push('/');
    }
  };

  return (

  <ScrollView
    style={[styles.container, { backgroundColor: colors.background }]}
    showsVerticalScrollIndicator={false}
  >
    {/* HEADER BARU - LEBIH UI/UX */}
    <View style={styles.headerWrapper}>
  <ImageBackground
    source={require('@/assets/images/perpus.jpg')}
    style={styles.headerCard}
    imageStyle={{ borderRadius: 20 }}
  >
    <View style={styles.overlay}>
      <Text style={styles.headerEmoji}>    <BookIcon size={50} color="#fff" />
</Text>
      <Text style={styles.headerTitle}>Buat Akun</Text>
      <Text style={styles.headerSubtitle}>
        Daftar untuk mulai membaca di libaryMick
      </Text>
    </View>
  </ImageBackground>
</View>


    {/* FORM */}
    <View style={styles.formSection}>

      {/** FULL NAME */}
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.text }]}>
          Nama Lengkap
        </Text>
        <View style={[styles.inputContainer, { borderColor: colors.tint }]}>
          <Text style={styles.inputIcon}> <User size={20} /></Text>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            placeholder="Masukkan nama lengkap"
            placeholderTextColor={colors.text + '60'}
            value={formData.fullName}
            onChangeText={(value) => handleInputChange('fullName', value)}
          />
        </View>
      </View>

      {/** EMAIL */}
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.text }]}>Email</Text>
        <View style={[styles.inputContainer, { borderColor: colors.tint }]}>
          <Text style={styles.inputIcon}> <Mail size={20} /> </Text>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            placeholder="Masukkan email"
            keyboardType="email-address"
            value={formData.email}
            onChangeText={(value) => handleInputChange('email', value)}
          />
        </View>
      </View>

      {/** PASSWORD */}
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.text }]}>Password</Text>
        <View style={[styles.inputContainer, { borderColor: colors.tint }]}>
          <Text style={styles.inputIcon}> <Lock size={20} /></Text>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            placeholder="Masukkan password"
            secureTextEntry={!showPassword}
            value={formData.password}
            onChangeText={(value) => handleInputChange('password', value)}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeButton}
          >
            <Text style={styles.toggleIcon}>
              {showPassword ? <EyeIcon size={20} /> : <EyeClosedIcon size={20}/>}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/** CONFIRM PASSWORD */}
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.text }]}>
          Konfirmasi Password
        </Text>
        <View style={[styles.inputContainer, { borderColor: colors.tint }]}>
          <Text style={styles.inputIcon}> <Lock size={20} /></Text>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            placeholder="Konfirmasi password"
            secureTextEntry={!showConfirmPassword}
            value={formData.confirmPassword}
            onChangeText={(value) =>
              handleInputChange('confirmPassword', value)
            }
          />
          <TouchableOpacity
            onPress={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            style={styles.eyeButton}
          >
            <Text style={styles.toggleIcon}>
              {showConfirmPassword ? <EyeIcon size={20} /> : <EyeClosedIcon size={20}/>}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* BUTTON DAFTAR */}
               <TouchableOpacity >

      <TouchableOpacity
        style={[styles.registerButton, { backgroundColor: colors.tint }]}
       onPress={() => router.push('/landing')}
      >
        <Text style={styles.registerButtonText}>
           <Save size={20} /> Daftar Sekarang
        </Text>
      </TouchableOpacity>
                     </TouchableOpacity>


      {/* LOGIN LINK */}
      <View style={styles.loginContainer}>
        <Text style={{ color: colors.text }}>
          Sudah punya akun?{' '}
        </Text>
        <TouchableOpacity onPress={() => router.push('/login')}>
          <Text style={[styles.loginLink, { color: colors.tint }]}>
            Login
          </Text>
        </TouchableOpacity>
      </View>

      {/* PRIVACY TEXT */}
      <Text style={styles.privacyText}>
        Dengan mendaftar, Anda setuju dengan Syarat dan Ketentuan kami.
      </Text>
    </View>
  </ScrollView>
 

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  /* HEADER */
 headerWrapper: {
  padding: 16,
},

headerCard: {
   borderRadius: 20,
  overflow: 'hidden',
  height: 250,  
},

overlay: {
  width: '100%',
  alignItems: 'center',
  padding: 20,
  backgroundColor: 'rgba(0,0,0,0.35)',
},

  headerEmoji: {
    fontSize: 50,
    marginBottom: 10,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },

  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.8,
    marginTop: 6,
    textAlign: 'center',
  },

  /* FORM */
  formSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },

  inputGroup: {
    marginBottom: 18,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 52,
    backgroundColor: '#F5F5F5',
  },

  inputIcon: {
    fontSize: 20,
    marginRight: 8,
  },

  input: {
    flex: 1,
    fontSize: 15,
  },

  eyeButton: {
    padding: 6,
  },

  toggleIcon: {
    fontSize: 18,
  },

  registerButton: {
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },

  loginLink: {
    fontWeight: '700',
  },

  privacyText: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 20,
    opacity: 0.7,
  },
});
