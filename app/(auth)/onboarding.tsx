import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Layout } from '@/constants/Layout';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const userTypes = [
  { key: 'breeder', label: 'Breeder', icon: 'leaf' as const, desc: 'I breed and raise poultry' },
  { key: 'buyer', label: 'Buyer', icon: 'shopping-cart' as const, desc: 'I want to find quality birds' },
  { key: 'both', label: 'Both', icon: 'exchange' as const, desc: 'I breed and buy from others' },
  { key: 'mentor', label: 'Mentor', icon: 'graduation-cap' as const, desc: 'I advise other breeders' },
];

const goals = [
  { key: 'track', label: 'Track my flock', icon: 'database' as const },
  { key: 'sell', label: 'Sell birds', icon: 'tag' as const },
  { key: 'find', label: 'Find breeders', icon: 'search' as const },
  { key: 'improve', label: 'Improve breeding program', icon: 'line-chart' as const },
  { key: 'events', label: 'Attend events', icon: 'calendar' as const },
];

export default function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  function toggleGoal(key: string) {
    setSelectedGoals(prev =>
      prev.includes(key) ? prev.filter(g => g !== key) : [...prev, key]
    );
  }

  function handleFinish() {
    router.replace('/(tabs)/home');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Progress */}
        <View style={styles.progress}>
          {[0, 1, 2].map(i => (
            <View
              key={i}
              style={[styles.progressDot, i <= step && styles.progressDotActive]}
            />
          ))}
        </View>

        {step === 0 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>What describes you best?</Text>
            <Text style={styles.stepSubtitle}>This helps us personalize your experience</Text>
            <View style={styles.optionsGrid}>
              {userTypes.map(type => (
                <TouchableOpacity
                  key={type.key}
                  onPress={() => setSelectedType(type.key)}
                  activeOpacity={0.7}
                >
                  <Card
                    style={{
                      ...styles.optionCard,
                      ...(selectedType === type.key ? styles.optionCardSelected : {}),
                    }}
                  >
                    <FontAwesome
                      name={type.icon}
                      size={28}
                      color={selectedType === type.key ? Colors.primary : Colors.textLight}
                    />
                    <Text style={[
                      styles.optionLabel,
                      selectedType === type.key && styles.optionLabelSelected,
                    ]}>
                      {type.label}
                    </Text>
                    <Text style={styles.optionDesc}>{type.desc}</Text>
                  </Card>
                </TouchableOpacity>
              ))}
            </View>
            <Button
              title="Continue"
              onPress={() => setStep(1)}
              disabled={!selectedType}
              style={styles.nextButton}
            />
          </View>
        )}

        {step === 1 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>What are your goals?</Text>
            <Text style={styles.stepSubtitle}>Select all that apply</Text>
            <View style={styles.goalsList}>
              {goals.map(goal => (
                <TouchableOpacity
                  key={goal.key}
                  onPress={() => toggleGoal(goal.key)}
                  activeOpacity={0.7}
                >
                  <Card
                    style={{
                      ...styles.goalCard,
                      ...(selectedGoals.includes(goal.key) ? styles.goalCardSelected : {}),
                    }}
                  >
                    <FontAwesome
                      name={goal.icon}
                      size={20}
                      color={selectedGoals.includes(goal.key) ? Colors.primary : Colors.textLight}
                    />
                    <Text style={[
                      styles.goalLabel,
                      selectedGoals.includes(goal.key) && styles.goalLabelSelected,
                    ]}>
                      {goal.label}
                    </Text>
                    {selectedGoals.includes(goal.key) && (
                      <FontAwesome name="check" size={16} color={Colors.primary} style={styles.checkIcon} />
                    )}
                  </Card>
                </TouchableOpacity>
              ))}
            </View>
            <Button
              title="Continue"
              onPress={() => setStep(2)}
              disabled={selectedGoals.length === 0}
              style={styles.nextButton}
            />
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepContainer}>
            <View style={styles.readyContainer}>
              <FontAwesome name="check-circle" size={64} color={Colors.success} />
              <Text style={styles.readyTitle}>You're all set!</Text>
              <Text style={styles.readySubtitle}>
                Start by adding your first bird or exploring the marketplace
              </Text>
            </View>
            <Button
              title="Enter FlockForge"
              onPress={handleFinish}
              size="lg"
              style={styles.nextButton}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: Layout.padding.screen * 1.5,
    paddingTop: Layout.spacing.xl,
  },
  progress: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Layout.spacing.sm,
    marginBottom: Layout.spacing.xl,
  },
  progressDot: {
    width: 32,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
  },
  progressDotActive: {
    backgroundColor: Colors.primary,
  },
  stepContainer: {
    flex: 1,
  },
  stepTitle: {
    ...Typography.h1,
    color: Colors.textDark,
    marginBottom: Layout.spacing.xs,
  },
  stepSubtitle: {
    ...Typography.body,
    color: Colors.textMedium,
    marginBottom: Layout.spacing.lg,
  },
  optionsGrid: {
    gap: Layout.spacing.sm,
  },
  optionCard: {
    alignItems: 'center',
    paddingVertical: Layout.spacing.lg,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionCardSelected: {
    borderColor: Colors.primary,
  },
  optionLabel: {
    ...Typography.bodyBold,
    color: Colors.textDark,
    marginTop: Layout.spacing.sm,
  },
  optionLabelSelected: {
    color: Colors.primary,
  },
  optionDesc: {
    ...Typography.caption,
    color: Colors.textLight,
    marginTop: 2,
  },
  goalsList: {
    gap: Layout.spacing.sm,
  },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderWidth: 2,
    borderColor: 'transparent',
    gap: Layout.spacing.md,
  },
  goalCardSelected: {
    borderColor: Colors.primary,
  },
  goalLabel: {
    ...Typography.bodyBold,
    color: Colors.textDark,
    flex: 1,
  },
  goalLabelSelected: {
    color: Colors.primary,
  },
  checkIcon: {
    marginLeft: 'auto',
  },
  readyContainer: {
    alignItems: 'center',
    paddingVertical: Layout.spacing.xxl,
  },
  readyTitle: {
    ...Typography.h1,
    color: Colors.textDark,
    marginTop: Layout.spacing.lg,
  },
  readySubtitle: {
    ...Typography.body,
    color: Colors.textMedium,
    marginTop: Layout.spacing.sm,
    textAlign: 'center',
  },
  nextButton: {
    marginTop: Layout.spacing.xl,
  },
});
