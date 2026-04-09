import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Layout } from '@/constants/Layout';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';

const categories = [
  { key: 'all', label: 'All', icon: 'th-large' as const },
  { key: 'birds', label: 'Birds', icon: 'leaf' as const },
  { key: 'chicks', label: 'Chicks', icon: 'star' as const },
  { key: 'eggs', label: 'Hatching Eggs', icon: 'circle' as const },
  { key: 'pairs', label: 'Pairs/Trios', icon: 'heart' as const },
];

export default function SellScreen() {
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Marketplace" />

      {/* Search bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <FontAwesome name="search" size={16} color={Colors.textLight} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search breeds, locations..."
            placeholderTextColor={Colors.textLight}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <FontAwesome name="sliders" size={18} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.key}
            style={[styles.categoryChip, activeCategory === cat.key && styles.categoryActive]}
            onPress={() => setActiveCategory(cat.key)}
          >
            <FontAwesome
              name={cat.icon}
              size={14}
              color={activeCategory === cat.key ? Colors.textOnPrimary : Colors.textMedium}
            />
            <Text style={[
              styles.categoryText,
              activeCategory === cat.key && styles.categoryTextActive,
            ]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.content}>
        <EmptyState
          icon="shopping-bag"
          title="No Listings Yet"
          message="The marketplace is where breeders list birds, chicks, and hatching eggs for sale. Create your first listing to get started."
          actionLabel="Create Listing"
          onAction={() => {}}
        />
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={styles.fab} activeOpacity={0.8}>
        <FontAwesome name="plus" size={24} color={Colors.textOnPrimary} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: Layout.padding.screen,
    gap: Layout.spacing.sm,
    marginBottom: Layout.spacing.sm,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Layout.borderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: 12,
    gap: Layout.spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...Typography.body,
    color: Colors.textDark,
    padding: 0,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: Layout.borderRadius.md,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categories: {
    paddingHorizontal: Layout.padding.screen,
    paddingVertical: Layout.spacing.sm,
    maxHeight: 52,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Layout.borderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: Layout.spacing.sm,
    gap: 6,
  },
  categoryActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryText: {
    ...Typography.captionBold,
    color: Colors.textMedium,
  },
  categoryTextActive: {
    color: Colors.textOnPrimary,
  },
  content: {
    flex: 1,
    paddingHorizontal: Layout.padding.screen,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.textDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
});
