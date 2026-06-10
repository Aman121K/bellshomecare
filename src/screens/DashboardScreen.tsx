import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function DashboardScreen() {
  const { user, authFetch } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadStats = useCallback(async () => {
    try {
      const res = await authFetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [authFetch]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const onRefresh = () => {
    setRefreshing(true);
    loadStats();
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4db8ff" />
      </View>
    );
  }

  return (
    <FlatList
      data={[]}
      renderItem={() => null}
      ListHeaderComponent={
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.welcome}>Welcome, {user?.full_name}</Text>
            <Text style={styles.role}>{user?.role === 'professional' ? '👤 Healthcare Professional' : '🏥 Facility'}</Text>
          </View>

          {stats && (
            <View style={styles.statsGrid}>
              {[
                { label: 'Open Shifts', value: stats.openShifts || 0, icon: '📋' },
                { label: 'Active Jobs', value: stats.jobPostings || 0, icon: '💼' },
                { label: 'Professionals', value: stats.professionals || 0, icon: '👥' },
                { label: 'Verified', value: user?.verified ? '✓' : '✕', icon: '✔️' },
              ].map((stat, i) => (
                <View key={i} style={styles.statCard}>
                  <Text style={styles.statIcon}>{stat.icon}</Text>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionList}>
              {[
                { emoji: '📋', label: 'Browse Shifts', color: '#e3f2fd' },
                { emoji: '👥', label: 'Find Professionals', color: '#e8f5e9' },
                { emoji: '💼', label: 'Job Postings', color: '#fff3e0' },
              ].map((action, i) => (
                <View key={i} style={[styles.actionItem, { backgroundColor: action.color }]}>
                  <Text style={styles.actionEmoji}>{action.emoji}</Text>
                  <Text style={styles.actionLabel}>{action.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      }
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#4db8ff" />}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  welcome: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0d2d52',
    marginBottom: 4,
  },
  role: {
    fontSize: 14,
    color: '#666',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0d2d52',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
  },
  section: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0d2d52',
    marginBottom: 12,
  },
  actionList: {
    gap: 10,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  actionEmoji: {
    fontSize: 20,
    marginRight: 12,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0d2d52',
  },
});
