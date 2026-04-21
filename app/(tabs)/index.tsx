import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Menu, Heart, MessageCircle, Repeat2, Share2, Edit3, User } from 'lucide-react-native';

const POSTS = [
  {
    id: '1',
    name: 'Julian Rivers',
    location: 'Oslo, Norway',
    tag: 'PRODUCTIVE',
    tagColor: '#10B981',
    tagBg: '#D1FAE5',
    avatar: 'https://i.pravatar.cc/100?img=11',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
    caption:
      'Finally finished the new brand identity for VibePulse. The energy of this space is unmatched. ✨',
    hashtags: ['#Project', '#Design', '#MorningFlow'],
    likes: '2.4k',
    comments: '48',
  },
  {
    id: '2',
    name: 'Elena Soros',
    location: 'Kyoto, Japan',
    tag: 'HAPPY',
    tagColor: '#F59E0B',
    tagBg: '#FEF3C7',
    avatar: 'https://i.pravatar.cc/100?img=47',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80',
    caption:
      'Wandering through the streets of Arashiyama. The colors this season are simply surreal. 🍂',
    hashtags: ['#Life', '#Travel', '#KyotoDiary'],
    likes: '12.1k',
    comments: '142',
  },
];

function PostCard({ post }: { post: (typeof POSTS)[0] }) {
  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.cardHeader}>
        <Image source={{ uri: post.avatar }} style={styles.avatar} />
        <View style={styles.cardHeaderInfo}>
          <Text style={styles.posterName}>{post.name}</Text>
          <Text style={styles.posterLocation}>{post.location}</Text>
        </View>
        <View style={[styles.tagBadge, { backgroundColor: post.tagBg }]}>
          <Text style={[styles.tagText, { color: post.tagColor }]}>{post.tag}</Text>
        </View>
      </View>

      {/* Image */}
      <Image source={{ uri: post.image }} style={styles.postImage} resizeMode="cover" />

      {/* Caption */}
      <View style={styles.cardBody}>
        <Text style={styles.caption}>{post.caption}</Text>
        <View style={styles.hashtagRow}>
          {post.hashtags.map((h) => (
            <Text key={h} style={styles.hashtag}>
              {h}
            </Text>
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <View style={styles.actionGroup}>
            <TouchableOpacity style={styles.actionBtn}>
              <Heart size={18} color="#6B7280" />
              <Text style={styles.actionCount}>{post.likes}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <MessageCircle size={18} color="#6B7280" />
              <Text style={styles.actionCount}>{post.comments}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <Repeat2 size={18} color="#6B7280" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity>
            <Share2 size={18} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function BerandaScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      {/* Navbar */}
      <View style={styles.navbar}>
        <TouchableOpacity>
          <Menu size={22} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>VibePulse</Text>
        <TouchableOpacity>
          <View style={styles.navAvatarPlaceholder}>
            <User size={18} color="#6C63FF" />
          </View>
        </TouchableOpacity>
      </View>

      {/* Feed */}
      <FlatList
        data={POSTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} />}
        contentContainerStyle={styles.feed}
        showsVerticalScrollIndicator={false}
      />

      {/* FAB */}
      <TouchableOpacity style={styles.fab} activeOpacity={0.85} onPress={() => router.push('/postingan')}>
        <Edit3 size={22} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffffff',
  },
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  navTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#6C63FF',
    letterSpacing: 0.3,
  },
  navAvatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  feed: {
    padding: 16,
    gap: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 10,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  cardHeaderInfo: {
    flex: 1,
  },
  posterName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  posterLocation: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 1,
  },
  tagBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  postImage: {
    width: '100%',
    height: 220,
  },
  cardBody: {
    padding: 14,
  },
  caption: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 21,
  },
  hashtagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  hashtag: {
    fontSize: 13,
    color: '#6C63FF',
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  actionGroup: {
    flexDirection: 'row',
    gap: 16,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionCount: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: 170,
    right: 20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#6C63FF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
});