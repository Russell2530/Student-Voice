import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, ImagePlus, MapPin } from 'lucide-react-native';

const VIBES = ['HAPPY', 'SAD', 'ANGRY', 'PROUD'];
const VIBE_COLORS: Record<string, { bg: string; text: string; activeBg: string }> = {
  HAPPY:  { bg: '#FEF3C7', text: '#D97706', activeBg: '#F59E0B' },
  SAD:    { bg: '#EFF6FF', text: '#3B82F6', activeBg: '#3B82F6' },
  ANGRY:  { bg: '#FEE2E2', text: '#EF4444', activeBg: '#EF4444' },
  PROUD:  { bg: '#F3E8FF', text: '#9333EA', activeBg: '#9333EA' },
};

const CATEGORIES = ['#Belajar', '#Cumat', '#Project', '#Life'];

export default function CreatePostScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={20} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Post</Text>
        <TouchableOpacity style={styles.postBtn} activeOpacity={0.85}>
          <Text style={styles.postBtnText}>Post</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* User Row */}
        <View style={styles.userRow}>
          <Image source={{ uri: 'https://i.pravatar.cc/100?img=47' }} style={styles.userAvatar} />
          <View>
            <Text style={styles.userName}>Alana Vibe</Text>
            <Text style={styles.userSub}>Posting to Public</Text>
          </View>
        </View>

        {/* Caption Input */}
        <TextInput
          style={styles.captionInput}
          placeholder="Apa yang Anda pikirkan?"
          placeholderTextColor="#C0C0C0"
          multiline
          textAlignVertical="top"
        />

        {/* Add Media */}
        <TouchableOpacity style={styles.mediaBox} activeOpacity={0.7}>
          <ImagePlus size={28} color="#9CA3AF" />
          <Text style={styles.mediaText}>Add Media</Text>
          <Text style={styles.mediaSubText}>Images or Video</Text>
        </TouchableOpacity>

        {/* Vibe Check */}
        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionEmoji}>🎵</Text>
            <Text style={styles.sectionTitle}>VIBE CHECK</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.vibeRow}>
            {VIBES.map((vibe) => {
              const c = VIBE_COLORS[vibe];
              return (
                <TouchableOpacity key={vibe} style={[styles.vibeBadge, { backgroundColor: c.bg }]} activeOpacity={0.7}>
                  <Text style={[styles.vibeText, { color: c.text }]}>{vibe}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CATEGORIES</Text>
          <View style={styles.categoryRow}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity key={cat} style={styles.categoryBadge} activeOpacity={0.7}>
                <Text style={styles.categoryText}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Location */}
        <View style={styles.locationRow}>
          <MapPin size={16} color="#9CA3AF" />
          <TextInput
            style={styles.locationInput}
            placeholder="Add location (optional)"
            placeholderTextColor="#C0C0C0"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 18, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  postBtn: {
    backgroundColor: '#6C63FF', borderRadius: 20,
    paddingHorizontal: 20, paddingVertical: 8,
  },
  postBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },

  scroll: { paddingHorizontal: 18, paddingBottom: 40 },

  userRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 16 },
  userAvatar: { width: 42, height: 42, borderRadius: 21 },
  userName: { fontSize: 15, fontWeight: '700', color: '#111827' },
  userSub: { fontSize: 12, color: '#9CA3AF', marginTop: 1 },

  captionInput: {
    fontSize: 15, color: '#374151', minHeight: 80,
    lineHeight: 22, marginBottom: 16,
  },

  mediaBox: {
    borderWidth: 1.5, borderColor: '#E5E7EB', borderStyle: 'dashed',
    borderRadius: 16, height: 110,
    alignItems: 'center', justifyContent: 'center', gap: 6,
    marginBottom: 24, backgroundColor: '#FAFAFA',
  },
  mediaText: { fontSize: 14, fontWeight: '600', color: '#6B7280' },
  mediaSubText: { fontSize: 12, color: '#9CA3AF' },

  section: { marginBottom: 20 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  sectionEmoji: { fontSize: 14 },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: '#9CA3AF', letterSpacing: 1 },

  vibeRow: { gap: 8, paddingRight: 8 },
  vibeBadge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  vibeText: { fontSize: 12, fontWeight: '700', letterSpacing: 0.5 },

  categoryRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  categoryBadge: {
    paddingHorizontal: 14, paddingVertical: 7,
    borderRadius: 20, backgroundColor: '#EEF2FF',
  },
  categoryText: { fontSize: 13, color: '#6C63FF', fontWeight: '600' },

  locationRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderTopWidth: 1, borderTopColor: '#F3F4F6', paddingTop: 16,
  },
  locationInput: { flex: 1, fontSize: 14, color: '#374151' },
});