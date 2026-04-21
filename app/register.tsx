import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { User, AtSign, Lock, ShieldCheck } from 'lucide-react-native';

export default function RegisterScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Heading */}
          <View style={styles.headingWrapper}>
            <Text style={styles.headingBlack}>Bergabung</Text>
            <Text style={styles.headingBlack}>dengan</Text>
            <Text style={styles.headingBrand}><Text style={styles.headingItalicBrand}>VibePulse.</Text></Text>
            <Text style={styles.subheading}>
              Mulailah perjalanan kurasi digital Anda dengan estetika yang tak tertandingi.
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Nama Lengkap */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>NAMA LENGKAP</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="Masukkan nama Anda"
                  placeholderTextColor="#C0C0C0"
                  autoCapitalize="words"
                  value={nama}
                  onChangeText={setNama}
                />
                <User size={18} color="#C0C0C0" />
              </View>
            </View>

            {/* Email */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>EMAIL</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="contoh@surel.com"
                  placeholderTextColor="#C0C0C0"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
                <AtSign size={18} color="#C0C0C0" />
              </View>
            </View>

            {/* Kata Sandi */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>KATA SANDI</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
                  placeholderTextColor="#C0C0C0"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Lock size={18} color="#C0C0C0" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Konfirmasi Kata Sandi */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>KONFIRMASI KATA SANDI</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
                  placeholderTextColor="#C0C0C0"
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <ShieldCheck size={18} color="#C0C0C0" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Terms */}
            <Text style={styles.terms}>
              Dengan mendaftar, Anda menyetujui{' '}
              <Text style={styles.termsLink}>Ketentuan Layanan</Text>
              {' '}dan{' '}
              <Text style={styles.termsLink}>Kebijakan Privasi</Text>
              {' '}kami.
            </Text>

            {/* Daftar Button */}
            <TouchableOpacity
              style={styles.registerBtn}
              activeOpacity={0.85}
              onPress={() => router.replace('/(tabs)')}
            >
              <Text style={styles.registerBtnText}>Daftar Sekarang  →</Text>
            </TouchableOpacity>

            {/* Login Link */}
            <View style={styles.loginRow}>
              <Text style={styles.loginPrompt}>Sudah memiliki akun?  </Text>
              <TouchableOpacity onPress={() => router.push('/login')}>
                <Text style={styles.loginLink}>Masuk</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 40,
    paddingBottom: 40,
  },
  headingWrapper: {
    marginBottom: 36,
  },
  headingBlack: {
    fontSize: 40,
    fontWeight: '800',
    color: '#0D0D0D',
    lineHeight: 46,
    letterSpacing: -0.5,
  },
  headingBrand: {
    fontSize: 40,
    fontWeight: '800',
    lineHeight: 50,
  },
  headingItalicBrand: {
    fontSize: 40,
    fontWeight: '800',
    fontStyle: 'italic',
    color: '#6C63FF',
    letterSpacing: -0.5,
  },
  subheading: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 22,
    marginTop: 14,
  },
  form: {
    gap: 4,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9CA3AF',
    letterSpacing: 1,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#111827',
  },
  terms: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 20,
    marginTop: 4,
    marginBottom: 28,
  },
  termsLink: {
    color: '#6C63FF',
    fontWeight: '600',
  },
  registerBtn: {
    backgroundColor: '#6C63FF',
    borderRadius: 50,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 6,
    marginBottom: 24,
  },
  registerBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginPrompt: {
    fontSize: 14,
    color: '#6B7280',
  },
  loginLink: {
    fontSize: 14,
    color: '#6C63FF',
    fontWeight: '700',
  },
});