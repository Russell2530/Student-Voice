import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Menu, Search, TrendingUp, Clock, ChevronDown, User } from 'lucide-react-native';

const TRENDING_ARTICLE = {
  id: 'trend1',
  category: 'TEKNOLOGI',
  categoryColor: '#6C63FF',
  categoryBg: 'rgba(108,99,255,0.18)',
  title: 'Masa Depan Gaming: Integrasi AI di Dunia Terbuka',
  timeAgo: '2 jam yang lalu',
  image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=700&q=80',
};

const NEWS_LIST = [
  {
    id: 'n1',
    category: 'EKONOMI',
    categoryColor: '#10B981',
    subCategory: 'Portal Bisnis',
    title: 'Pertumbuhan Startup di Asia Tenggara Mencapai Rekor Baru Tahun Ini',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&q=80',
  },
  {
    id: 'n2',
    category: 'GAYA HIDUP',
    categoryColor: '#F59E0B',
    subCategory: 'Urban Life',
    title: 'Tren Fashion Retro Kembali Mendominasi Runway Paris Fashion Week',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=200&q=80',
  },
  {
    id: 'n3',
    category: 'SAINS',
    categoryColor: '#3B82F6',
    subCategory: 'Info Iptek',
    title: 'Terobosan Baru dalam Teknologi Baterai Berbasis Air untuk Penyimpanan Energi',
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=200&q=80',
  },
  {
    id: 'n4',
    category: 'KESEHATAN',
    categoryColor: '#EF4444',
    subCategory: 'Health Plus',
    title: 'Pola Makan Plant-Based Terbukti Kurangi Risiko Penyakit Kronis',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&q=80',
  },
];

function NewsItem({ item }: { item: (typeof NEWS_LIST)[0] }) {
  return (
    <TouchableOpacity style={styles.newsItem} activeOpacity={0.7}>
      <View style={styles.newsInfo}>
        <View style={styles.newsCategoryRow}>
          <Text style={[styles.newsCategory, { color: item.categoryColor }]}>
            {item.category}
          </Text>
          <Text style={styles.newsDot}>•</Text>
          <Text style={styles.newsSubCategory}>{item.subCategory}</Text>
        </View>
        <Text style={styles.newsTitle} numberOfLines={2}>
          {item.title}
        </Text>
      </View>
      <Image source={{ uri: item.image }} style={styles.newsThumb} resizeMode="cover" />
    </TouchableOpacity>
  );
}

export default function Eksplorasi() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Heading */}
        <View style={styles.headingRow}>
          <Text style={styles.heading}>Jelajahi Berita</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Search size={16} color="#9CA3AF" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari topik, berita, atau tren..."
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {/* Trending Section */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <TrendingUp size={16} color="#EF4444" />
            <Text style={styles.sectionTitle}>Trending</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        {/* Trending Card */}
        <TouchableOpacity style={styles.trendingCard} activeOpacity={0.88}>
          <Image
            source={{ uri: TRENDING_ARTICLE.image }}
            style={styles.trendingImage}
            resizeMode="cover"
          />
          <View style={styles.trendingOverlay}>
            <View
              style={[
                styles.trendingBadge,
                { backgroundColor: TRENDING_ARTICLE.categoryBg },
              ]}
            >
              <Text style={[styles.trendingBadgeText, { color: TRENDING_ARTICLE.categoryColor }]}>
                {TRENDING_ARTICLE.category}
              </Text>
            </View>
            <Text style={styles.trendingTitle}>{TRENDING_ARTICLE.title}</Text>
            <View style={styles.trendingMeta}>
              <Clock size={12} color="rgba(255,255,255,0.75)" />
              <Text style={styles.trendingTime}>{TRENDING_ARTICLE.timeAgo}</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Berita Terbaru */}
        <View style={[styles.sectionHeader, { marginTop: 24 }]}>
          <Text style={styles.sectionTitle}>Berita Terbaru</Text>
          <TouchableOpacity>
            <ChevronDown size={18} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <View style={styles.newsList}>
          {NEWS_LIST.map((item) => (
            <NewsItem key={item.id} item={item} />
          ))}
        </View>

        {/* Load More */}
        <TouchableOpacity style={styles.loadMoreBtn} activeOpacity={0.7}>
          <Text style={styles.loadMoreText}>Muat Berita Lainnya</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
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
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 32,
  },
  headingRow: {
    marginTop: 20,
    marginBottom: 14,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
    letterSpacing: 0.2,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  seeAll: {
    fontSize: 13,
    color: '#6C63FF',
    fontWeight: '600',
  },
  trendingCard: {
    borderRadius: 20,
    overflow: 'hidden',
    height: 200,
  },
  trendingImage: {
    width: '100%',
    height: '100%',
  },
  trendingOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingTop: 60,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  trendingBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8,
  },
  trendingBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  trendingTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    lineHeight: 22,
    marginBottom: 8,
  },
  trendingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  trendingTime: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.75)',
  },
  newsList: {
    gap: 0,
  },
  newsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 12,
  },
  newsInfo: {
    flex: 1,
  },
  newsCategoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 5,
  },
  newsCategory: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  newsDot: {
    fontSize: 10,
    color: '#D1D5DB',
  },
  newsSubCategory: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  newsTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
    lineHeight: 19,
  },
  newsThumb: {
    width: 72,
    height: 72,
    borderRadius: 12,
  },
  loadMoreBtn: {
    marginTop: 20,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  loadMoreText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '600',
  },
});