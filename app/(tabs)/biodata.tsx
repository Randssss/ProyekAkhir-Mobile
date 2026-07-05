import { ScrollView, View, StyleSheet, Alert, Image } from 'react-native';
import { Text, Surface, Divider, Chip, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';

const biodata = {
  nama: 'Muhammad Pratama Randatiansyah',
  nim: '23050941',
  ttl: 'Jakarta, 28 Juli 2003',
  jenisKelamin: 'Laki-laki',
  agama: 'Islam',
  alamat: 'Jl. Asem Kranji 2 - Blok A2/E No.30 , Bogor, Jawa Barat',
  noHP: '0895320637109',
  email: 'rands287@gmail.com',
  instagram: '@raaandsss_',
  prodi: 'Ilmu Komputer',
  fakultas: 'Fakultas Teknologi dan Bisnis',
  universitas: 'Universitas Yatsi Madani',
  skills: ['React Native', 'JavaScript', 'Python', 'UI/UX Design', 'Git'],
};

type InfoRowProps = { icon: string; label: string; value: string };

function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <View style={styles.infoRow}>
      <MaterialCommunityIcons name={icon as any} size={18} color={Colors.primary} style={styles.infoIcon} />
      <View style={styles.infoText}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

export default function BiodataScreen() {
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Logout', 'Yakin mau keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.headerBg}>
        <View style={styles.avatarCircle}>
          <Image
            source={require('../../assets/profil.jpeg')}
            style={styles.avatarImage}
          />
        </View>
        <Text style={styles.namaText}>{biodata.nama}</Text>
        <Text style={styles.nimText}>NIM: {biodata.nim}</Text>
        <Text style={styles.prodiText}>{biodata.prodi}</Text>
        <Button
          mode="outlined"
          onPress={handleLogout}
          style={styles.logoutBtn}
          labelStyle={styles.logoutLabel}
          icon="logout"
          textColor="#fff"
        >
          Logout
        </Button>
      </View>

      <View style={styles.content}>
        <Surface style={styles.card} elevation={1}>
          <Text style={styles.sectionTitle}>📋 Data Pribadi</Text>
          <Divider style={styles.divider} />
          <InfoRow icon="cake-variant" label="Tempat, Tanggal Lahir" value={biodata.ttl} />
          <InfoRow icon="gender-male-female" label="Jenis Kelamin" value={biodata.jenisKelamin} />
          <InfoRow icon="hands-pray" label="Agama" value={biodata.agama} />
          <InfoRow icon="map-marker" label="Alamat" value={biodata.alamat} />
        </Surface>

        <Surface style={styles.card} elevation={1}>
          <Text style={styles.sectionTitle}>📱 Kontak</Text>
          <Divider style={styles.divider} />
          <InfoRow icon="phone" label="No. HP" value={biodata.noHP} />
          <InfoRow icon="email" label="Email" value={biodata.email} />
          <InfoRow icon="instagram" label="Instagram" value={biodata.instagram} />
        </Surface>

        <Surface style={styles.card} elevation={1}>
          <Text style={styles.sectionTitle}>🎓 Akademik</Text>
          <Divider style={styles.divider} />
          <InfoRow icon="school" label="Universitas" value={biodata.universitas} />
          <InfoRow icon="office-building" label="Fakultas" value={biodata.fakultas} />
          <InfoRow icon="book-open" label="Program Studi" value={biodata.prodi} />
        </Surface>

        <Surface style={styles.card} elevation={1}>
          <Text style={styles.sectionTitle}>💡 Skills</Text>
          <Divider style={styles.divider} />
          <View style={styles.chipsContainer}>
            {biodata.skills.map((skill, i) => (
              <Chip key={i} style={styles.chip} textStyle={styles.chipText} mode="flat">{skill}</Chip>
            ))}
          </View>
        </Surface>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  headerBg: {
    backgroundColor: Colors.primary,
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 28,
    paddingHorizontal: 24,
  },
  avatarCircle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.6)',
    marginBottom: 12,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  namaText: { fontSize: 22, fontWeight: '800', color: '#fff', textAlign: 'center' },
  nimText: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  prodiText: { fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 2 },
  logoutBtn: {
    marginTop: 16,
    borderColor: 'rgba(255,255,255,0.5)',
    borderRadius: 20,
    paddingHorizontal: 8,
  },
  logoutLabel: { fontSize: 13, fontWeight: '700' },
  content: { padding: 16, gap: 12, paddingBottom: 32 },
  card: { borderRadius: 16, padding: 16, backgroundColor: Colors.surface },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary, marginBottom: 10 },
  divider: { marginBottom: 12, backgroundColor: Colors.border },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  infoIcon: { marginRight: 10, marginTop: 2 },
  infoText: { flex: 1 },
  infoLabel: { fontSize: 11, color: Colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: '600' },
  infoValue: { fontSize: 14, color: Colors.textPrimary, fontWeight: '500', marginTop: 1 },
  chipsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  chip: { backgroundColor: Colors.primary + '20' },
  chipText: { color: Colors.primary, fontSize: 12, fontWeight: '600' },
});