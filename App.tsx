import React, { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Sun, TrendingUp } from 'lucide-react-native';
import { GoalsProvider, useGoals } from './src/context/GoalsContext';
import { TodayScreen } from './src/screens/TodayScreen';
import { EvolutionScreen } from './src/screens/EvolutionScreen';
import { TrophyWallScreen } from './src/screens/TrophyWallScreen';
import { GoalDetailScreen } from './src/screens/GoalDetailScreen';
import { GoalFormModal } from './src/components/GoalFormModal';

type ActiveRoute =
  | { name: 'today' }
  | { name: 'evolution' }
  | { name: 'trophies' }
  | { name: 'detail'; goalId: string };

const MainNavigator: React.FC = () => {
  const { addGoal, resetDemoData } = useGoals();
  const [route, setRoute] = useState<ActiveRoute>({ name: 'today' });
  const [createModalVisible, setCreateModalVisible] = useState(false);

  const handleOpenSettings = () => {
    Alert.alert('Options', 'Gérer les données de démonstration :', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Réinitialiser les exemples',
        onPress: () => resetDemoData(),
      },
    ]);
  };

  const showBottomTabs = route.name === 'today' || route.name === 'evolution';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" backgroundColor="#000000" />
      <View style={styles.content}>
        {route.name === 'today' && (
          <TodayScreen
            onOpenEvolution={() => setRoute({ name: 'evolution' })}
            onOpenTrophies={() => setRoute({ name: 'trophies' })}
            onOpenCreateModal={() => setCreateModalVisible(true)}
            onOpenGoalDetail={(goalId) => setRoute({ name: 'detail', goalId })}
            onOpenSettings={handleOpenSettings}
          />
        )}

        {route.name === 'evolution' && (
          <EvolutionScreen
            onOpenGoalDetail={(goalId) => setRoute({ name: 'detail', goalId })}
            onOpenSettings={handleOpenSettings}
          />
        )}

        {route.name === 'trophies' && (
          <TrophyWallScreen
            onBack={() => setRoute({ name: 'today' })}
            onOpenSettings={handleOpenSettings}
          />
        )}

        {route.name === 'detail' && (
          <GoalDetailScreen
            goalId={route.goalId}
            onBack={() => setRoute({ name: 'today' })}
          />
        )}
      </View>

      {showBottomTabs && (
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={styles.tabItem}
            onPress={() => setRoute({ name: 'today' })}
            activeOpacity={0.8}
          >
            <Sun
              size={20}
              color={route.name === 'today' ? '#FFFFFF' : '#71717A'}
            />
            <Text
              style={[
                styles.tabLabel,
                { color: route.name === 'today' ? '#FFFFFF' : '#71717A' },
              ]}
            >
              Aujourd'hui
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tabItem}
            onPress={() => setRoute({ name: 'evolution' })}
            activeOpacity={0.8}
          >
            <TrendingUp
              size={20}
              color={route.name === 'evolution' ? '#FFFFFF' : '#71717A'}
            />
            <Text
              style={[
                styles.tabLabel,
                { color: route.name === 'evolution' ? '#FFFFFF' : '#71717A' },
              ]}
            >
              Évolution
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <GoalFormModal
        visible={createModalVisible}
        onClose={() => setCreateModalVisible(false)}
        onSave={(data) => addGoal(data)}
      />
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <GoalsProvider>
      <MainNavigator />
    </GoalsProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#08080A',
    borderTopWidth: 1,
    borderTopColor: '#1E1E22',
    paddingVertical: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
});
