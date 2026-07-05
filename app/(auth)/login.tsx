import { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Animated,
  Dimensions,
} from 'react-native';
import { Text, TextInput, Button, Modal, Portal } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

const YOUR_NIM = '23050941';
const { width, height } = Dimensions.get('window');

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lupaModal, setLupaModal] = useState(false);
  const router = useRouter();
  const { login } = useAuth();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const loadingAnim = useRef(new Animated.Value(0)).current;
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  const animateDots = () => {
    const animDot = (dot: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, { toValue: -8, duration: 300, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0, duration: 300, useNativeDriver: true }),
        ])
      );
    Animated.parallel([
      animDot(dot1, 0),
      animDot(dot2, 150),
      animDot(dot3, 300),
    ]).start();
  };

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Login Gagal', 'Username dan password wajib diisi.');
      return;
    }
    if (username !== YOUR_NIM || password !== YOUR_NIM) {
      Alert.alert('Login Gagal', 'NIM yang kamu masukkan salah.');
      return;
    }
    setLoading(true);
    animateDots();
    try {
      await AsyncStorage.setItem('user', JSON.stringify({ nim: username }));
      await login();
      setTimeout(() => {
        router.replace('/(tabs)/biodata');
      }, 1800);
    } catch (e) {
      Alert.alert('Error', String(e));
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.bgCircle1} />
      <View style={styles.bgCircle2} />
      <View style={styles.bgCircle3} />

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        <Animated.View style={[styles.logoArea, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
          <View style={styles.logoRing}>
            <View style={styles.logoInner}>
              <Text style={styles.logoEmoji}>🎓</Text>
            </View>
          </View>
          <Text style={styles.appName}>Profil Mahasiswa</Text>
          <Text style={styles.appUniv}>Universitas Yatsi Madani</Text>
        </Animated.View>

        <Animated.View style={[styles.card, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.cardTitle}>Selamat Datang 👋</Text>
          <Text style={styles.cardSub}>Masuk menggunakan NIM kamu</Text>

          <TextInput
            label="NIM (Username)"
            value={username}
            onChangeText={setUsername}
            mode="outlined"
            keyboardType="numeric"
            style={styles.input}
            left={<TextInput.Icon icon="account-circle" color={Colors.primary} />}
            outlineColor={Colors.border}
            activeOutlineColor={Colors.primary}
            textColor={Colors.textPrimary}
            theme={{ colors: { background: Colors.surface2 } }}
            editable={!loading}
          />

          <TextInput
            label="NIM (Password)"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            secureTextEntry={!showPassword}
            style={styles.input}
            left={<TextInput.Icon icon="lock" color={Colors.primary} />}
            right={
              <TextInput.Icon
                icon={showPassword ? 'eye-off' : 'eye'}
                onPress={() => setShowPassword(!showPassword)}
                color={Colors.textSecondary}
              />
            }
            outlineColor={Colors.border}
            activeOutlineColor={Colors.primary}
            textColor={Colors.textPrimary}
            theme={{ colors: { background: Colors.surface2 } }}
            editable={!loading}
          />

          <Button
            mode="text"
            onPress={() => setLupaModal(true)}
            style={styles.lupaBtn}
            labelStyle={styles.lupaBtnLabel}
            disabled={loading}
          >
            Lupa Password?
          </Button>

          {loading ? (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Sedang masuk</Text>
              <View style={styles.dotsRow}>
                <Animated.View style={[styles.dot, { transform: [{ translateY: dot1 }] }]} />
                <Animated.View style={[styles.dot, { transform: [{ translateY: dot2 }] }]} />
                <Animated.View style={[styles.dot, { transform: [{ translateY: dot3 }] }]} />
              </View>
            </View>
          ) : (
            <Button
              mode="contained"
              onPress={handleLogin}
              style={styles.loginBtn}
              contentStyle={styles.loginBtnContent}
              labelStyle={styles.loginBtnLabel}
              buttonColor={Colors.primary}
            >
              Masuk →
            </Button>
          )}

          <Text style={styles.hint}>💡 NIM digunakan sebagai username & password</Text>
        </Animated.View>

        <Animated.Text style={[styles.footer, { opacity: fadeAnim }]}>
          © 2024 Proyek Akhir Mobile · UMY
        </Animated.Text>
      </ScrollView>

      <Portal>
        <Modal
          visible={lupaModal}
          onDismiss={() => setLupaModal(false)}
          contentContainerStyle={styles.modal}
        >
          <Text style={styles.modalTitle}>🔑 Lupa Password?</Text>
          <Text style={styles.modalBody}>
            Password akun ini menggunakan <Text style={styles.modalBold}>NIM</Text> kamu sendiri.
          </Text>
          <Text style={styles.modalBody}>
            Masukkan NIM kamu di kolom username dan password, lalu tekan <Text style={styles.modalBold}>Masuk</Text>.
          </Text>
          <View style={styles.modalNimBox}>
            <Text style={styles.modalNimLabel}>NIM kamu:</Text>
            <Text style={styles.modalNimValue}>{YOUR_NIM}</Text>
          </View>
          <Button
            mode="contained"
            onPress={() => {
              setUsername(YOUR_NIM);
              setPassword(YOUR_NIM);
              setLupaModal(false);
            }}
            buttonColor={Colors.primary}
            style={styles.modalBtn}
            labelStyle={{ fontWeight: '700' }}
          >
            Isi Otomatis & Tutup
          </Button>
        </Modal>
      </Portal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  bgCircle1: { position: 'absolute', width: 350, height: 350, borderRadius: 175, backgroundColor: Colors.primary + '12', top: -100, right: -80 },
  bgCircle2: { position: 'absolute', width: 220, height: 220, borderRadius: 110, backgroundColor: Colors.secondary + '0D', bottom: 80, left: -70 },
  bgCircle3: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: Colors.accent + '10', top: height * 0.35, right: -30 },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  logoArea: { alignItems: 'center', marginBottom: 36 },
  logoRing: { width: 104, height: 104, borderRadius: 52, borderWidth: 2, borderColor: Colors.primary + '50', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  logoInner: { width: 84, height: 84, borderRadius: 42, backgroundColor: Colors.primary + '20', alignItems: 'center', justifyContent: 'center' },
  logoEmoji: { fontSize: 38 },
  appName: { fontSize: 26, fontWeight: '800', color: Colors.textPrimary, letterSpacing: 0.5 },
  appUniv: { fontSize: 12, color: Colors.textSecondary, marginTop: 4, textAlign: 'center' },
  card: { backgroundColor: Colors.surface, borderRadius: 24, padding: 24, borderWidth: 1, borderColor: Colors.border },
  cardTitle: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  cardSub: { fontSize: 13, color: Colors.textSecondary, marginBottom: 20 },
  input: { marginBottom: 14, backgroundColor: Colors.surface2 },
  lupaBtn: { alignSelf: 'flex-end', marginTop: -8, marginBottom: 8 },
  lupaBtnLabel: { fontSize: 12, color: Colors.primary, fontWeight: '600' },
  loginBtn: { marginTop: 4, borderRadius: 14 },
  loginBtnContent: { paddingVertical: 8 },
  loginBtnLabel: { fontSize: 16, fontWeight: '800', letterSpacing: 1 },
  loadingContainer: { alignItems: 'center', paddingVertical: 18 },
  loadingText: { color: Colors.textSecondary, fontSize: 14, marginBottom: 12 },
  dotsRow: { flexDirection: 'row', gap: 8 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  hint: { textAlign: 'center', color: Colors.textSecondary, fontSize: 12, marginTop: 16 },
  footer: { textAlign: 'center', color: Colors.textSecondary + '80', fontSize: 11, marginTop: 32 },
  modal: { backgroundColor: Colors.surface, borderRadius: 20, padding: 24, margin: 24, borderWidth: 1, borderColor: Colors.border },
  modalTitle: { fontSize: 18, fontWeight: '800', color: Colors.textPrimary, marginBottom: 12 },
  modalBody: { fontSize: 14, color: Colors.textSecondary, lineHeight: 22, marginBottom: 8 },
  modalBold: { color: Colors.textPrimary, fontWeight: '700' },
  modalNimBox: { backgroundColor: Colors.surface2, borderRadius: 12, padding: 14, marginVertical: 12, alignItems: 'center', borderWidth: 1, borderColor: Colors.primary + '40' },
  modalNimLabel: { fontSize: 12, color: Colors.textSecondary, marginBottom: 4 },
  modalNimValue: { fontSize: 24, fontWeight: '800', color: Colors.primary, letterSpacing: 4 },
  modalBtn: { marginTop: 8, borderRadius: 12 },
});