import { useState } from 'react';
import { ScrollView, View, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { Text, Surface, FAB, Portal, Modal, TextInput, Button, Chip, Divider, IconButton } from 'react-native-paper';
import { Colors } from '../../constants/theme';

type Aktivitas = {
  id: string;
  judul: string;
  deskripsi: string;
  waktu: string;
  kategori: 'kuliah' | 'kerja' | 'personal';
};

const kategoriConfig = {
  kuliah: { label: 'Kuliah', color: '#1A56DB', icon: '📖' },
  kerja: { label: 'Kerja', color: '#0E9F6E', icon: '💼' },
  personal: { label: 'Personal', color: '#7C3AED', icon: '⭐' },
};

const initialAktivitas: Aktivitas[] = [
  { id: '1', judul: 'Mata Kuliah Pemrograman Mobile', deskripsi: 'Perkuliahan mata kuliah mobile programming dengan React Native', waktu: '18:20 – 20:00', kategori: 'kuliah' },
  { id: '2', judul: 'Mata Kuliah Artifical Intelligent', deskripsi: 'Materi Decision Tree dan Classification', waktu: '20:00 – 21:50', kategori: 'kuliah' },
  { id: '3', judul: 'Kerja', deskripsi: 'Kegiatan kerja di DC Toko Mama', waktu: '08:00 – 16:00', kategori: 'kerja' },
  { id: '4', judul: 'Mengerjakan Tugas Kuliah', deskripsi: 'Menyelesaikan beberapa tugas kuliah', waktu: '23:00 - Selesai', kategori: 'personal' },
];

export default function AktivitasScreen() {
  const [aktivitas, setAktivitas] = useState<Aktivitas[]>(initialAktivitas);
  const [modalVisible, setModalVisible] = useState(false);
  const [judul, setJudul] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [waktu, setWaktu] = useState('');
  const [kategori, setKategori] = useState<'kuliah' | 'kerja' | 'personal'>('kuliah');

  const handleAdd = () => {
    if (!judul.trim()) { Alert.alert('Gagal', 'Judul aktivitas wajib diisi.'); return; }
    const newItem: Aktivitas = { id: Date.now().toString(), judul: judul.trim(), deskripsi: deskripsi.trim(), waktu: waktu.trim() || '-', kategori };
    setAktivitas([...aktivitas, newItem]);
    setJudul(''); setDeskripsi(''); setWaktu(''); setKategori('kuliah');
    setModalVisible(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Hapus', 'Yakin mau hapus aktivitas ini?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Hapus', style: 'destructive', onPress: () => setAktivitas(aktivitas.filter((a) => a.id !== id)) },
    ]);
  };

  const grouped = {
    kuliah: aktivitas.filter((a) => a.kategori === 'kuliah'),
    kerja: aktivitas.filter((a) => a.kategori === 'kerja'),
    personal: aktivitas.filter((a) => a.kategori === 'personal'),
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Aktivitas Harian</Text>
          <Text style={styles.headerSub}>Kegiatan kuliah & kerja sehari-hari</Text>
          <View style={styles.statsRow}>
            {Object.entries(kategoriConfig).map(([key, val]) => (
              <View key={key} style={styles.statItem}>
                <Text style={styles.statNum}>{grouped[key as keyof typeof grouped].length}</Text>
                <Text style={styles.statLabel}>{val.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.content}>
          {(Object.keys(grouped) as Array<keyof typeof grouped>).map((cat) => {
            if (grouped[cat].length === 0) return null;
            const cfg = kategoriConfig[cat];
            return (
              <View key={cat} style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionIcon}>{cfg.icon}</Text>
                  <Text style={[styles.sectionTitle, { color: cfg.color }]}>{cfg.label}</Text>
                </View>
                {grouped[cat].map((item) => (
                  <Surface key={item.id} style={styles.card} elevation={1}>
                    <View style={[styles.cardBar, { backgroundColor: cfg.color }]} />
                    <View style={styles.cardContent}>
                      <View style={styles.cardHeader}>
                        <Text style={styles.cardTitle}>{item.judul}</Text>
                        <IconButton icon="trash-can-outline" size={18} iconColor={Colors.textSecondary} onPress={() => handleDelete(item.id)} style={styles.deleteBtn} />
                      </View>
                      {item.deskripsi ? <Text style={styles.cardDesc}>{item.deskripsi}</Text> : null}
                      {item.waktu !== '-' && <Text style={styles.waktuText}>🕐 {item.waktu}</Text>}
                    </View>
                  </Surface>
                ))}
              </View>
            );
          })}
          <View style={{ height: 80 }} />
        </View>
      </ScrollView>

      <FAB icon="plus" style={styles.fab} color="#fff" onPress={() => setModalVisible(true)} />

      <Portal>
        <Modal visible={modalVisible} onDismiss={() => setModalVisible(false)} contentContainerStyle={styles.modal}>
          <Text style={styles.modalTitle}>Tambah Aktivitas</Text>
          <Divider style={{ marginBottom: 16 }} />
          <TextInput label="Judul Aktivitas" value={judul} onChangeText={setJudul} mode="outlined" style={styles.input} outlineColor={Colors.border} activeOutlineColor={Colors.primary} />
          <TextInput label="Deskripsi (opsional)" value={deskripsi} onChangeText={setDeskripsi} mode="outlined" style={styles.input} multiline numberOfLines={2} outlineColor={Colors.border} activeOutlineColor={Colors.primary} />
          <TextInput label="Waktu (contoh: 08:00 – 10:00)" value={waktu} onChangeText={setWaktu} mode="outlined" style={styles.input} outlineColor={Colors.border} activeOutlineColor={Colors.primary} />
          <Text style={styles.kategoriLabel}>Kategori:</Text>
          <View style={styles.chipRow}>
            {(Object.keys(kategoriConfig) as Array<keyof typeof kategoriConfig>).map((k) => (
              <TouchableOpacity key={k} onPress={() => setKategori(k)}>
                <Chip selected={kategori === k} style={[styles.kategoriChip, kategori === k && { backgroundColor: kategoriConfig[k].color }]} textStyle={{ color: kategori === k ? '#fff' : Colors.textPrimary }}>
                  {kategoriConfig[k].icon} {kategoriConfig[k].label}
                </Chip>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.modalActions}>
            <Button onPress={() => setModalVisible(false)} textColor={Colors.textSecondary}>Batal</Button>
            <Button mode="contained" onPress={handleAdd} style={styles.addBtn}>Tambah</Button>
          </View>
        </Modal>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.primary, paddingTop: 60, paddingBottom: 24, paddingHorizontal: 24 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  statsRow: { flexDirection: 'row', marginTop: 16, gap: 12 },
  statItem: { alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10, paddingVertical: 8, paddingHorizontal: 16 },
  statNum: { fontSize: 22, fontWeight: '800', color: '#fff' },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.8)', fontWeight: '600' },
  content: { padding: 16 },
  section: { marginBottom: 8 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, marginTop: 8 },
  sectionIcon: { fontSize: 16, marginRight: 6 },
  sectionTitle: { fontSize: 14, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  card: { borderRadius: 12, backgroundColor: Colors.surface, marginBottom: 10, flexDirection: 'row', overflow: 'hidden' },
  cardBar: { width: 4 },
  cardContent: { flex: 1, padding: 12 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  cardTitle: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary, flex: 1, paddingRight: 4 },
  deleteBtn: { margin: -8 },
  cardDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 3, lineHeight: 17 },
  waktuText: { fontSize: 12, color: Colors.textSecondary, fontWeight: '500', marginTop: 6 },
  fab: { position: 'absolute', bottom: 24, right: 20, backgroundColor: Colors.primary },
  modal: { backgroundColor: Colors.surface, borderRadius: 20, padding: 24, margin: 20 },
  modalTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary, marginBottom: 12 },
  input: { marginBottom: 12, backgroundColor: Colors.surface },
  kategoriLabel: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary, marginBottom: 8 },
  chipRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 16 },
  kategoriChip: { backgroundColor: Colors.background },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  addBtn: { backgroundColor: Colors.primary },
});