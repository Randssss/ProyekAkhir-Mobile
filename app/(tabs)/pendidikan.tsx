import { ScrollView, View, StyleSheet } from 'react-native';
import { Text, Surface } from 'react-native-paper';
import { Colors } from '../../constants/theme';

const pendidikan = [
  {
    level: 'Sekolah Dasar',
    icon: '🏫',
    nama: 'SD Negeri Rabak 01',
    kota: 'Bogor, Jawa Barat',
    tahun: '2009 – 2015',
    color: '#10B981',
  },
  {
    level: 'Sekolah Menengah Pertama',
    icon: '📚',
    nama: 'SMP Negeri 1 Parung Panjang',
    kota: 'Bogor, Jawa Barat',
    tahun: '2015 – 2018',
    color: '#F59E0B',
  },
  {
    level: 'Sekolah Menengah Atas',
    icon: '🎒',
    nama: 'SMK Bina Putra Mandiri',
    kota: 'Bogor, Jawa Barat',
    tahun: '2018 – 2021',
    color: '#EF4444',
  },
  {
    level: 'Perguruan Tinggi',
    icon: '🎓',
    nama: 'Universitas Yatsi Madani',
    kota: 'Tangerang, Banten',
    tahun: '2023 – Sekarang',
    color: Colors.primary,
    extra: 'Prodi Ilmu Komputer · Fakultas Teknologi Dan Bisnis',
  },
];

export default function PendidikanScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Riwayat Pendidikan</Text>
        <Text style={styles.headerSub}>Perjalanan akademik dari SD hingga kuliah</Text>
      </View>

      <View style={styles.timeline}>
        {pendidikan.map((item, index) => (
          <View key={index} style={styles.timelineItem}>
            <View style={styles.lineCol}>
              <View style={[styles.dot, { backgroundColor: item.color }]}>
                <Text style={styles.dotText}>{item.icon}</Text>
              </View>
              {index < pendidikan.length - 1 && (
                <View style={[styles.line, { backgroundColor: item.color + '40' }]} />
              )}
            </View>

            <Surface style={styles.card} elevation={1}>
              <View style={[styles.cardAccent, { backgroundColor: item.color }]} />
              <View style={styles.cardBody}>
                <Text style={[styles.levelText, { color: item.color }]}>{item.level}</Text>
                <Text style={styles.namaSekolah}>{item.nama}</Text>
                <Text style={styles.kotaText}>{item.kota}</Text>
                {item.extra && <Text style={styles.extraText}>{item.extra}</Text>}
                <View style={styles.tahunBadge}>
                  <Text style={styles.tahunText}>{item.tahun}</Text>
                </View>
              </View>
            </Surface>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.primary,
    paddingTop: 60,
    paddingBottom: 28,
    paddingHorizontal: 24,
  },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  timeline: { padding: 20, paddingBottom: 40 },
  timelineItem: { flexDirection: 'row', marginBottom: 8 },
  lineCol: { alignItems: 'center', width: 48, marginRight: 12 },
  dot: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  dotText: { fontSize: 20 },
  line: { width: 3, flex: 1, marginTop: 4, marginBottom: 4, borderRadius: 2, minHeight: 24 },
  card: { flex: 1, borderRadius: 14, backgroundColor: Colors.surface, marginBottom: 16, overflow: 'hidden', flexDirection: 'row' },
  cardAccent: { width: 4, borderTopLeftRadius: 14, borderBottomLeftRadius: 14 },
  cardBody: { padding: 14, flex: 1 },
  levelText: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 },
  namaSekolah: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  kotaText: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  extraText: { fontSize: 12, color: Colors.accent, marginTop: 4, fontStyle: 'italic' },
  tahunBadge: { marginTop: 8, alignSelf: 'flex-start', backgroundColor: Colors.background, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 3 },
  tahunText: { fontSize: 12, fontWeight: '600', color: Colors.textSecondary },
});