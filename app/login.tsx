import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {  MailIcon, LockIcon, EyeClosedIcon, EyeIcon, BookIcon } from 'lucide-react-native';

import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    ImageBackground
} from 'react-native';

export default function LoginScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.email.includes('@')) {
      Alert.alert('Error', 'Email tidak valid');
      return false;
    }
    if (formData.password.length < 6) {
      Alert.alert('Error', 'Password minimal 6 karakter');
      return false;
    }
    return true;
  };

  const handleLogin = () => {
    if (validateForm()) {
      setIsLoading(true);
      // Simulasi loading
      setTimeout(() => {
        Alert.alert('Success', 'Login berhasil!');
        setIsLoading(false);
        router.push('/(tabs)');
      }, 1500);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Reset Password',
      'Silakan masukkan email Anda untuk reset password',
      [
        {
          text: 'Cancel',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'Send',
          onPress: () => {
            if (formData.email.includes('@')) {
              Alert.alert('Sent', `Link reset telah dikirim ke ${formData.email}`);
            } else {
              Alert.alert('Error', 'Masukkan email terlebih dahulu');
            }
          },
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header dengan Ilustrasi */}
    <ImageBackground
  source={require('@/assets/images/perpus.jpg')}
  style={styles.headerCard}
  imageStyle={{ borderRadius: 20 }}
>
  <View style={styles.headerContent}>
    <BookIcon size={50} color="#fff" />
    <Text style={styles.headerTitle}>
      Selamat Datang Kembali
    </Text>
    <Text style={styles.headerSubtitle}>
      Login untuk melanjutkan
    </Text>
  </View>
</ImageBackground>


 
        {/* Form Section */}
        <View style={styles.formSection}>
          {/* Email Input */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.text }]}>Email</Text>
            <View
              style={[
                styles.inputContainer,
                {
                  borderColor: colors.tint,
                  backgroundColor: colors.text + '08',
                },
              ]}
            >
              <Text style={styles.inputIcon}><MailIcon size={20}/></Text>
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Masukkan email"
                placeholderTextColor={colors.text + '60'}
                keyboardType="email-address"
                autoCapitalize="none"
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
              />
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={[styles.label, { color: colors.text }]}>Password</Text>
              <TouchableOpacity onPress={handleForgotPassword}>
                <Text style={[styles.forgotPasswordLink, { color: colors.tint }]}>
                  Lupa password?
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={[
                styles.inputContainer,
                {
                  borderColor: colors.tint,
                  backgroundColor: colors.text + '08',
                },
              ]}
            >
              <Text style={styles.inputIcon}><LockIcon size={20}/></Text>
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Masukkan password"
                placeholderTextColor={colors.text + '60'}
                secureTextEntry={!showPassword}
                value={formData.password}
                onChangeText={(value) => handleInputChange('password', value)}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.toggleButton}
              >
                <Text style={styles.toggleIcon}>
                  {showPassword ? <EyeIcon size={20} /> : <EyeClosedIcon size={20}/>}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Remember Me */}
          <View style={styles.rememberContainer}>
            <TouchableOpacity
              style={[
                styles.checkbox,
                {
                  backgroundColor: rememberMe ? colors.tint : 'transparent',
                  borderColor: colors.tint,
                },
              ]}
              onPress={() => setRememberMe(!rememberMe)}
            >
              {rememberMe && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>
            <Text style={[styles.rememberText, { color: colors.text }]}>
              Ingat saya
            </Text>
          </View>

          {/* Login Button */}

          <TouchableOpacity
            style={[
              styles.loginButton,
              { backgroundColor: colors.tint, opacity: isLoading ? 0.7 : 1 },
            ]}
            onPress={() => router.push('/beranda')}
            disabled={isLoading}
          >
            <Text style={styles.loginButtonText}>
              {isLoading ? 'Sedang login...' : 'Login'}
            </Text>
          </TouchableOpacity>

          {/* OR Divider */}
          <View style={styles.dividerContainer}>
            <View
              style={[styles.dividerLine, { backgroundColor: colors.text + '30' }]}
            />
            <Text style={[styles.dividerText, { color: colors.text + '80' }]}>
              atau
            </Text>
            <View
              style={[styles.dividerLine, { backgroundColor: colors.text + '30' }]}
            />
          </View>

       


          {/* Register Link */}
          <View style={styles.registerContainer}>
            <Text style={[styles.registerText, { color: colors.text }]}>
              Belum punya akun?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/regist')}>
              <Text style={[styles.registerLink, { color: colors.tint }]}>
                Daftar di sini
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 50,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    alignItems: 'center',
  },
  
headerCard: {
  borderRadius: 20,
  overflow: 'hidden',
  height: 250,        // biar ada ruang yang bagus
},

headerContent: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
   backgroundColor: 'rgba(0,0,0,0.5)', // opsional: biar teks lebih kelihatan
},

  headerEmoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color:'white',
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.9,
    textAlign: 'center',
    color: 'white'
  },
  formSection: {
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  inputGroup: {
    marginBottom: 24,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  forgotPasswordLink: {
    fontSize: 12,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
  },
  inputIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  toggleButton: {
    padding: 8,
  },
  toggleIcon: {
    fontSize: 18,
  },
  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkmark: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  rememberText: {
    fontSize: 14,
    fontWeight: '500',
  },
  loginButton: {
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 15,
    fontSize: 12,
    fontWeight: '500',
  },
  
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  registerText: {
    fontSize: 14,
  },
  registerLink: {
    fontSize: 14,
    fontWeight: '700',
  },
});
