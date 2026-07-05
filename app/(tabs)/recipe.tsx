import { useState } from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity, Modal as RNModal, FlatList } from 'react-native';
import { Text, Searchbar } from 'react-native-paper';
import { Colors } from '../../constants/theme';

const categories = ['Semua', 'Kecerdasan Buatan', 'Kriptografi'];

const recipes = [
  {
    id: '1', nama: 'Chatbot Jadwal Kuliah', kategori: 'Kecerdasan Buatan', waktu: '3 minggu', porsi: '2 orang', kalori: 'Python, NLP, Dialogflow', emoji: '🤖', difficulty: 'Sedang', diffColor: '#F59E0B',
    desc: 'Membangun chatbot interaktif untuk membantu mahasiswa mengecek jadwal kuliah, dievaluasi menggunakan model TAM, DeLone & McLean, dan EUCS.',
    bahan: ['Dataset intent & pertanyaan jadwal kuliah', 'Platform chatbot (Dialogflow / Rasa)', 'Python untuk preprocessing data', 'Kuesioner evaluasi (18 pertanyaan skala Likert)', 'Framework TAM, DeLone & McLean, EUCS', 'Google Sheets untuk rekap data'],
    langkah: ['Kumpulkan data jadwal kuliah dan susun daftar intent yang mungkin ditanyakan mahasiswa.', 'Rancang alur percakapan (flow) chatbot mulai dari sapaan hingga jawaban jadwal.', 'Latih model NLU pada platform chatbot menggunakan contoh kalimat tiap intent.', 'Hubungkan chatbot dengan sumber data jadwal kuliah agar jawabannya real-time.', 'Uji coba chatbot ke beberapa mahasiswa dan catat kendala yang muncul.', 'Sebarkan kuesioner evaluasi berbasis TAM, DeLone & McLean, dan EUCS ke responden.', 'Olah hasil kuesioner dan susun laporan analisis penerimaan pengguna.'],
    tips: 'Uji coba ke pengguna asli sebelum sebar kuesioner biar hasil evaluasi lebih valid.',
  },
  {
    id: '2', nama: 'Artikel Ilmiah Kriptografi', kategori: 'Kriptografi', waktu: '2 minggu', porsi: 'Individu', kalori: 'Mendeley, Turnitin, LaTeX/Word', emoji: '📄', difficulty: 'Sulit', diffColor: '#EF4444',
    desc: 'Menulis artikel ilmiah tentang topik kriptografi dan steganografi untuk dipublikasikan di jurnal atau prosiding.',
    bahan: ['Minimal 15 referensi jurnal terkait kriptografi', 'Template artikel sesuai format jurnal tujuan', 'Aplikasi manajemen referensi (Mendeley/Zotero)', 'Software cek plagiarisme (Turnitin)', 'Studi kasus algoritma enkripsi/steganografi'],
    langkah: ['Tentukan topik spesifik, misalnya penerapan AES atau steganografi LSB pada citra.', 'Lakukan studi literatur dan kumpulkan referensi jurnal pendukung.', 'Susun kerangka artikel: pendahuluan, metode, hasil, dan kesimpulan.', 'Tulis bagian metode dengan menjelaskan algoritma yang digunakan secara rinci.', 'Lakukan pengujian atau simulasi algoritma dan catat hasilnya.', 'Tulis bagian hasil dan pembahasan berdasarkan data pengujian.', 'Cek plagiarisme dan format ulang sesuai template jurnal sebelum submit.'],
    tips: 'Cek similarity index sebelum submit, usahakan di bawah batas yang ditentukan jurnal.',
  },
  {
    id: '3', nama: 'Computer Vision', kategori: 'Kecerdasan Buatan', waktu: '4 jam', porsi: 'Individu', kalori: 'Python, OpenCV, TensorFlow', emoji: '👁️', difficulty: 'Sedang', diffColor: '#F59E0B',
    desc: 'Praktikum computer vision untuk deteksi dan klasifikasi objek menggunakan model deep learning.',
    bahan: ['Dataset gambar (contoh: CIFAR-10 / dataset custom)', 'Python dengan library OpenCV & TensorFlow/Keras', 'Google Colab atau Jupyter Notebook', 'GPU (opsional, bisa pakai Colab)', 'Label kelas objek yang akan dideteksi'],
    langkah: ['Siapkan dan bersihkan dataset gambar, pastikan label tiap kelas sudah benar.', 'Lakukan preprocessing gambar seperti resize, normalisasi, dan augmentasi data.', 'Bangun arsitektur model CNN sederhana atau gunakan model pretrained.', 'Latih model dengan data training dan pantau grafik akurasi serta loss.', 'Evaluasi model menggunakan data testing dan hitung confusion matrix.', 'Uji model dengan gambar baru untuk melihat performa deteksi/klasifikasi.', 'Dokumentasikan hasil dan analisis kesalahan (misclassification) yang terjadi.'],
    tips: 'Gunakan data augmentation kalau dataset masih kecil, biar model gak overfitting.',
  },
];

type Recipe = typeof recipes[0];

export default function RecipeScreen() {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('Semua');
  const [selected, setSelected] = useState<Recipe | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [cookMode, setCookMode] = useState(false);

  const filtered = recipes.filter((r) => {
    const matchSearch = r.nama.toLowerCase().includes(search.toLowerCase()) || r.kategori.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCat === 'Semua' || r.kategori === selectedCat;
    return matchSearch && matchCat;
  });

  const openRecipe = (item: Recipe) => {
    setSelected(item);
    setActiveStep(0);
    setCookMode(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Praktikum Kelas</Text>
        <Text style={styles.headerSub}>{recipes.length} Kegiatan Praktikum</Text>
        <Searchbar placeholder="Cari praktikum..." value={search} onChangeText={setSearch} style={styles.searchbar} inputStyle={{ fontSize: 13 }} iconColor={Colors.primary} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {categories.map((cat) => (
            <TouchableOpacity key={cat} onPress={() => setSelectedCat(cat)} style={styles.catBtn}>
              <View style={[styles.catChip, selectedCat === cat && styles.catChipActive]}>
                <Text style={[styles.catText, selectedCat === cat && styles.catTextActive]}>{cat}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<View style={styles.emptyContainer}><Text style={styles.emptyText}>Praktikum tidak ditemukan</Text></View>}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => openRecipe(item)} activeOpacity={0.85}>
            <View style={styles.cardImageBox}>
              <Text style={styles.cardBigEmoji}>{item.emoji}</Text>
              <View style={[styles.diffBadge, { backgroundColor: item.diffColor + '25' }]}>
                <Text style={[styles.diffText, { color: item.diffColor }]}>{item.difficulty}</Text>
              </View>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardNama} numberOfLines={2}>{item.nama}</Text>
              <Text style={styles.cardKat}>{item.kategori}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>{item.desc}</Text>
              <View style={styles.cardMeta}>
                <Text style={styles.metaItem}>⏱ {item.waktu}</Text>
                <Text style={styles.metaItem}>💻 {item.kalori}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      <RNModal visible={!!selected} animationType="slide" onRequestClose={() => setSelected(null)}>
        {selected && (
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setSelected(null)} style={styles.backBtn}>
                <Text style={styles.backText}>← Kembali</Text>
              </TouchableOpacity>
              <View style={styles.modalImageWrap}>
                <Text style={styles.modalBigEmoji}>{selected.emoji}</Text>
                <View style={[styles.modalDiffBadge, { backgroundColor: selected.diffColor + '25' }]}>
                  <Text style={[styles.diffText, { color: selected.diffColor }]}>{selected.difficulty}</Text>
                </View>
                <View style={styles.modalHeroCopy}>
                  <Text style={styles.modalHeroCategory}>{selected.kategori}</Text>
                  <Text style={styles.modalHeroTitle}>{selected.nama}</Text>
                </View>
              </View>
              <Text style={styles.modalDesc}>{selected.desc}</Text>
              <View style={styles.modalMetaRow}>
                <View style={styles.modalMetaItem}><Text style={styles.modalMetaVal}>⏱ {selected.waktu}</Text></View>
                <View style={styles.modalMetaItem}><Text style={styles.modalMetaVal}>👥 {selected.porsi}</Text></View>
                <View style={styles.modalMetaItem}><Text style={styles.modalMetaVal}>💻 {selected.kalori}</Text></View>
              </View>
              <View style={styles.tabRow}>
                <TouchableOpacity style={[styles.tab, !cookMode && styles.tabActive]} onPress={() => setCookMode(false)}>
                  <Text style={[styles.tabText, !cookMode && styles.tabTextActive]}>🛠️ Alat & Bahan</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.tab, cookMode && styles.tabActive]} onPress={() => setCookMode(true)}>
                  <Text style={[styles.tabText, cookMode && styles.tabTextActive]}>📝 Langkah Kerja</Text>
                </TouchableOpacity>
              </View>
            </View>

            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
              {!cookMode ? (
                <View style={styles.section}>
                  <Text style={styles.sectionCount}>{selected.bahan.length} alat & bahan diperlukan</Text>
                  {selected.bahan.map((b, i) => (
                    <View key={i} style={styles.bahanRow}>
                      <View style={styles.bahanNum}><Text style={styles.bahanNumText}>{i + 1}</Text></View>
                      <Text style={styles.bahanText}>{b}</Text>
                    </View>
                  ))}
                  <View style={styles.tipsBox}>
                    <Text style={styles.tipsTitle}>💡 Tips Pengerjaan</Text>
                    <Text style={styles.tipsText}>{selected.tips}</Text>
                  </View>
                </View>
              ) : (
                <View style={styles.section}>
                  <Text style={styles.sectionCount}>{selected.langkah.length} langkah pengerjaan</Text>
                  {selected.langkah.map((l, i) => (
                    <TouchableOpacity key={i} onPress={() => setActiveStep(i)} activeOpacity={0.8}>
                      <View style={[styles.stepRow, activeStep === i && styles.stepRowActive]}>
                        <View style={[styles.stepNum, activeStep === i && styles.stepNumActive]}>
                          <Text style={[styles.stepNumText, activeStep === i && styles.stepNumTextActive]}>{i + 1}</Text>
                        </View>
                        <Text style={[styles.stepText, activeStep === i && styles.stepTextActive]}>{l}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                  <View style={styles.stepNav}>
                    <TouchableOpacity style={[styles.navBtn, activeStep === 0 && styles.navBtnDisabled]} onPress={() => setActiveStep(Math.max(0, activeStep - 1))} disabled={activeStep === 0}>
                      <Text style={styles.navBtnText}>← Prev</Text>
                    </TouchableOpacity>
                    <Text style={styles.stepProgress}>{activeStep + 1} / {selected.langkah.length}</Text>
                    <TouchableOpacity style={[styles.navBtn, activeStep === selected.langkah.length - 1 && styles.navBtnDone]} onPress={() => { if (activeStep < selected.langkah.length - 1) setActiveStep(activeStep + 1); }}>
                      <Text style={styles.navBtnText}>{activeStep === selected.langkah.length - 1 ? '✅ Selesai!' : 'Next →'}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
              <View style={{ height: 40 }} />
            </ScrollView>
          </View>
        )}
      </RNModal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.primary, paddingTop: 56, paddingBottom: 12, paddingHorizontal: 16 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff' },
  headerSub: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2, marginBottom: 12 },
  searchbar: { borderRadius: 12, backgroundColor: Colors.surface, elevation: 0, marginBottom: 12 },
  catScroll: { marginBottom: 4 },
  catBtn: { marginRight: 8 },
  catChip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.15)', marginBottom: 8 },
  catChipActive: { backgroundColor: '#fff' },
  catText: { fontSize: 12, fontWeight: '600', color: 'rgba(255,255,255,0.85)' },
  catTextActive: { color: Colors.primary },
  grid: { padding: 12, paddingBottom: 32 },
  row: { justifyContent: 'space-between' },
  card: { width: '48%', backgroundColor: Colors.surface, borderRadius: 16, marginBottom: 12, overflow: 'hidden', elevation: 2 },
  cardImageBox: { height: 132, position: 'relative', backgroundColor: Colors.surface2, alignItems: 'center', justifyContent: 'center' },
  cardBigEmoji: { fontSize: 44 },
  diffBadge: { position: 'absolute', top: 8, right: 8, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  diffText: { fontSize: 10, fontWeight: '700' },
  cardBody: { padding: 10 },
  cardNama: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary, marginBottom: 2 },
  cardKat: { fontSize: 10, color: Colors.primary, fontWeight: '600', marginBottom: 4 },
  cardDesc: { fontSize: 11, color: Colors.textSecondary, lineHeight: 15, marginBottom: 8 },
  cardMeta: { flexDirection: 'row', gap: 8 },
  metaItem: { fontSize: 10, color: Colors.textSecondary, fontWeight: '500' },
  emptyContainer: { alignItems: 'center', paddingTop: 60 },
  emptyText: { fontSize: 16, color: Colors.textSecondary },
  modalContainer: { flex: 1, backgroundColor: Colors.background },
  modalHeader: { backgroundColor: Colors.primary, paddingTop: 56, paddingHorizontal: 16, paddingBottom: 0 },
  backBtn: { marginBottom: 12 },
  backText: { color: 'rgba(255,255,255,0.85)', fontSize: 14, fontWeight: '600' },
  modalImageWrap: { position: 'relative', marginBottom: 14, borderRadius: 22, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.14)', height: 200, justifyContent: 'flex-end', alignItems: 'center' },
  modalBigEmoji: { fontSize: 64, marginTop: 20 },
  modalDiffBadge: { position: 'absolute', top: 12, right: 12, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 },
  modalHeroCopy: { width: '100%', paddingHorizontal: 16, paddingBottom: 14 },
  modalHeroCategory: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  modalHeroTitle: { fontSize: 22, fontWeight: '800', color: '#fff', marginTop: 4, lineHeight: 28 },
  modalDesc: { fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 19, marginBottom: 12 },
  modalMetaRow: { flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  modalMetaItem: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 },
  modalMetaVal: { fontSize: 12, color: '#fff', fontWeight: '600' },
  tabRow: { flexDirection: 'row' },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 10, borderBottomWidth: 3, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: '#fff' },
  tabText: { fontSize: 13, fontWeight: '600', color: 'rgba(255,255,255,0.6)' },
  tabTextActive: { color: '#fff' },
  modalScroll: { flex: 1 },
  section: { padding: 16 },
  sectionCount: { fontSize: 12, color: Colors.textSecondary, fontWeight: '600', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  bahanRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10, backgroundColor: Colors.surface, borderRadius: 10, padding: 10 },
  bahanNum: { width: 24, height: 24, borderRadius: 12, backgroundColor: Colors.primary + '20', alignItems: 'center', justifyContent: 'center', marginRight: 10, flexShrink: 0 },
  bahanNumText: { fontSize: 11, fontWeight: '700', color: Colors.primary },
  bahanText: { fontSize: 14, color: Colors.textPrimary, flex: 1, lineHeight: 20 },
  tipsBox: { marginTop: 16, backgroundColor: Colors.surface2, borderRadius: 12, padding: 14, borderLeftWidth: 4, borderLeftColor: '#F59E0B' },
  tipsTitle: { fontSize: 13, fontWeight: '700', color: '#F59E0B', marginBottom: 4 },
  tipsText: { fontSize: 13, color: Colors.textSecondary, lineHeight: 19 },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10, backgroundColor: Colors.surface, borderRadius: 12, padding: 12, borderWidth: 2, borderColor: 'transparent' },
  stepRowActive: { borderColor: Colors.primary, backgroundColor: Colors.surface2 },
  stepNum: { width: 28, height: 28, borderRadius: 14, backgroundColor: Colors.border, alignItems: 'center', justifyContent: 'center', marginRight: 10, flexShrink: 0 },
  stepNumActive: { backgroundColor: Colors.primary },
  stepNumText: { fontSize: 12, fontWeight: '700', color: Colors.textSecondary },
  stepNumTextActive: { color: '#fff' },
  stepText: { fontSize: 14, color: Colors.textSecondary, flex: 1, lineHeight: 21 },
  stepTextActive: { color: Colors.textPrimary, fontWeight: '500' },
  stepNav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20 },
  navBtn: { backgroundColor: Colors.primary, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  navBtnDisabled: { backgroundColor: Colors.border },
  navBtnDone: { backgroundColor: Colors.secondary },
  navBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  stepProgress: { fontSize: 13, fontWeight: '700', color: Colors.textSecondary },
});