import React from 'react';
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
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';

function StatCard({ icon, label, value, color }: {
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  label: string;
  value: string;
  color: string;
}) {
  return (
    <Card style={styles.statCard}>
      <FontAwesome name={icon} size={20} color={color} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Card>
  );
}

function QuickAction({ icon, label, onPress }: {
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.quickAction} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.quickActionIcon}>
        <FontAwesome name={icon} size={18} color={Colors.primary} />
      </View>
      <Text style={styles.quickActionLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back</Text>
            <Text style={styles.farmName}>My Farm</Text>
          </View>
          <Avatar name="My Farm" size={44} />
        </View>

        {/* Summary Stats */}
        <View style={styles.statsGrid}>
          <StatCard icon="leaf" label="Birds" value="0" color={Colors.primary} />
          <StatCard icon="heart" label="Pairings" value="0" color={Colors.error} />
          <StatCard icon="circle" label="Eggs This Week" value="0" color={Colors.accent} />
          <StatCard icon="shopping-bag" label="Listings" value="0" color={Colors.secondary} />
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <Card style={styles.quickActionsCard}>
          <View style={styles.quickActionsRow}>
            <QuickAction icon="plus" label="Add Bird" onPress={() => {}} />
            <QuickAction icon="heart" label="New Pairing" onPress={() => {}} />
            <QuickAction icon="circle" label="Log Eggs" onPress={() => {}} />
            <QuickAction icon="tag" label="New Listing" onPress={() => {}} />
          </View>
        </Card>

        {/* Upcoming */}
        <Text style={styles.sectionTitle}>Upcoming</Text>
        <Card>
          <View style={styles.emptySection}>
            <FontAwesome name="calendar-o" size={24} color={Colors.textLight} />
            <Text style={styles.emptyText}>No upcoming events</Text>
            <Text style={styles.emptySubtext}>
              Hatch dates, breeding reminders, and events will show here
            </Text>
          </View>
        </Card>

        {/* Recent Activity */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <Card style={styles.lastCard}>
          <View style={styles.emptySection}>
            <FontAwesome name="clock-o" size={24} color={Colors.textLight} />
            <Text style={styles.emptyText}>No recent activity</Text>
            <Text style={styles.emptySubtext}>
              Start by adding your first bird to the flock
            </Text>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: Layout.padding.screen,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Layout.spacing.md,
    marginBottom: Layout.spacing.lg,
  },
  greeting: {
    ...Typography.caption,
    color: Colors.textLight,
  },
  farmName: {
    ...Typography.h1,
    color: Colors.textDark,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Layout.spacing.sm,
    marginBottom: Layout.spacing.lg,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    paddingVertical: Layout.spacing.md,
  },
  statValue: {
    ...Typography.h2,
    color: Colors.textDark,
    marginTop: Layout.spacing.xs,
  },
  statLabel: {
    ...Typography.small,
    color: Colors.textLight,
    marginTop: 2,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.textDark,
    marginBottom: Layout.spacing.sm,
  },
  quickActionsCard: {
    marginBottom: Layout.spacing.lg,
  },
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickAction: {
    alignItems: 'center',
    gap: Layout.spacing.xs,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E8F0EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionLabel: {
    ...Typography.small,
    color: Colors.textMedium,
    fontWeight: '600',
  },
  emptySection: {
    alignItems: 'center',
    paddingVertical: Layout.spacing.lg,
  },
  emptyText: {
    ...Typography.bodyBold,
    color: Colors.textMedium,
    marginTop: Layout.spacing.sm,
  },
  emptySubtext: {
    ...Typography.caption,
    color: Colors.textLight,
    marginTop: 4,
    textAlign: 'center',
  },
  lastCard: {
    marginBottom: Layout.spacing.xxl,
  },
});
