import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Menu, User } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const COL_WIDTH = (width - 6) / 2;

const GRID_IMAGES = [
  { id: '1', uri: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=80', tall: true },
  { id: '2', uri: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&q=80' },
  { id: '3', uri: 'https://images.unsplash.com/photo-1608827168880-87b49b2f5ada?w=400&q=80' },
  { id: '4', uri: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80' },
  { id: '5', uri: 'https://images.unsplash.com/photo-1601233749202-95d04d5b3c00?w=400&q=80' },
  { id: '6', uri: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
  { id: '7', uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&q=80' },
];

const TABS = ['Postingan', 'Media', 'Suka'];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Navbar */}
      <View style={styles.navbar}>
        <TouchableOpacity>
          <Menu size={22} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>VibePulse</Text>
        <View style={styles.navAvatarPlaceholder}>
            <User size={18} color="#6C63FF" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Info */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: 'https://i.pravatar.cc/200?img=47' }} style={styles.avatar} />
          </View>
          <Text style={styles.name}>Elena Vibe</Text>
          <Text style={styles.username}>@elenavibe_</Text>
          <TouchableOpacity style={styles.editBtn} activeOpacity={0.8}>
            <Text style={styles.editBtnText}>Edit Profil</Text>
          </TouchableOpacity>
          <Text style={styles.bio}>
            Digital Curator & Visual Storyteller.{'\n'}Exploring the intersection of fashion, tech, and editorial design. Living for the aesthetic moments. 🎨
          </Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>128</Text>
              <Text style={styles.statLabel}>POSTINGAN</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>14.2k</Text>
              <Text style={styles.statLabel}>FOLLOWERS</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>842</Text>
              <Text style={styles.statLabel}>FOLLOWING</Text>
            </View>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabRow}>
          {TABS.map((tab, i) => (
            <TouchableOpacity key={tab} style={styles.tabItem}>
              <Text style={[styles.tabText, i === 0 && styles.tabTextActive]}>{tab}</Text>
              {i === 0 && <View style={styles.tabUnderline} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Masonry Grid */}
        <View style={styles.grid}>
          <View style={styles.gridCol}>
            <Image source={{ uri: GRID_IMAGES[0].uri }} style={styles.gridImgTall} resizeMode="cover" />
            <Image source={{ uri: GRID_IMAGES[3].uri }} style={styles.gridImgSq} resizeMode="cover" />
            <Image source={{ uri: GRID_IMAGES[6].uri }} style={styles.gridImgSq} resizeMode="cover" />
          </View>
          <View style={styles.gridCol}>
            <Image source={{ uri: GRID_IMAGES[1].uri }} style={styles.gridImgSq} resizeMode="cover" />
            <Image source={{ uri: GRID_IMAGES[3].uri }} style={styles.gridImgSq} resizeMode="cover" />
            <Image source={{ uri: GRID_IMAGES[4].uri }} style={styles.gridImgSq} resizeMode="cover" />
            <Image source={{ uri: GRID_IMAGES[5].uri }} style={styles.gridImgSq} resizeMode="cover" />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  navbar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 18, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
  },
  navTitle: { fontSize: 18, fontWeight: '700', color: '#6C63FF' },
  navAvatarPlaceholder: { width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center', },

  profileHeader: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 28, paddingBottom: 8 },
  avatarWrapper: {
    width: 90, height: 90, borderRadius: 45, overflow: 'hidden',
    marginBottom: 14, borderWidth: 3, borderColor: '#EEF2FF',
  },
  avatar: { width: '100%', height: '100%' },
  name: { fontSize: 22, fontWeight: '800', color: '#111827', letterSpacing: 0.2 },
  username: { fontSize: 14, color: '#9CA3AF', marginTop: 2, marginBottom: 14 },
  editBtn: {
    backgroundColor: '#6C63FF', borderRadius: 20,
    paddingHorizontal: 28, paddingVertical: 9, marginBottom: 16,
  },
  editBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  bio: { fontSize: 13, color: '#6B7280', textAlign: 'center', lineHeight: 20, marginBottom: 24 },
  statsRow: { flexDirection: 'row', alignItems: 'center', width: '100%', marginBottom: 8 },
  statItem: { flex: 1, alignItems: 'center', gap: 4 },
  statNumber: { fontSize: 20, fontWeight: '800', color: '#111827' },
  statLabel: { fontSize: 10, color: '#9CA3AF', fontWeight: '600', letterSpacing: 0.5 },
  statDivider: { width: 1, height: 32, backgroundColor: '#E5E7EB' },

  tabRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#F3F4F6', marginTop: 12 },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 12, position: 'relative' },
  tabText: { fontSize: 14, color: '#9CA3AF', fontWeight: '500' },
  tabTextActive: { color: '#6C63FF', fontWeight: '700' },
  tabUnderline: {
    position: 'absolute', bottom: 0, left: '20%', right: '20%',
    height: 2, borderRadius: 2, backgroundColor: '#6C63FF',
  },

  grid: { flexDirection: 'row', padding: 2, gap: 5, marginTop: 12 },
  gridCol: { flex: 1, gap: 5 },
  gridImgTall: { width: '100%', height: COL_WIDTH * 1.5, borderRadius: 10 },
  gridImgSq: { width: '100%', height: COL_WIDTH, borderRadius: 10 },
});