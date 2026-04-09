import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Layout } from '@/constants/Layout';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';

type CalendarTab = 'flock' | 'community';

export default function CalendarScreen() {
  const [activeTab, setActiveTab] = useState<CalendarTab>('flock');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Calendar" />

      {/* Tab switcher */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'flock' && styles.tabActive]}
          onPress={() => setActiveTab('flock')}
        >
          <Text style={[styles.tabText, activeTab === 'flock' && styles.tabTextActive]}>
            My Flock
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'community' && styles.tabActive]}
          onPress={() => setActiveTab('community')}
        >
          <Text style={[styles.tabText, activeTab === 'community' && styles.tabTextActive]}>
            Community Events
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {activeTab === 'flock' ? (
          <EmptyState
            icon="calendar"
            title="No Flock Events"
            message="Hatch due dates, incubation milestones, pairing reminders, and breeding schedules will appear here."
            actionLabel="Start a Pairing"
            onAction={() => {}}
          />
        ) : (
          <EmptyState
            icon="users"
            title="No Community Events"
            message="Poultry shows, swaps, breed club meets, and local events will be listed here."
            actionLabel="Submit an Event"
            onAction={() => {}}
          />
        )}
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
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: Layout.padding.screen,
    gap: Layout.spacing.sm,
    marginBottom: Layout.spacing.md,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Layout.borderRadius.md,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabText: {
    ...Typography.captionBold,
    color: Colors.textMedium,
  },
  tabTextActive: {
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
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.textDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
});
