import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

const STATUS_INFO: any = {
  pending: { label: 'Under Review', bg: '#fff8e1', color: '#f57f17', icon: '⏳' },
  reviewed: { label: 'Reviewed', bg: '#e3f2fd', color: '#1565c0', icon: '👀' },
  shortlisted: { label: 'Shortlisted', bg: '#e8f5e9', color: '#2e7d32', icon: '⭐' },
  rejected: { label: 'Not Selected', bg: '#ffebee', color: '#c62828', icon: '✕' },
  hired: { label: 'Hired!', bg: '#e0f2f1', color: '#004d40', icon: '🎉' },
};

export default function MyApplicationsScreen() {
  const { authFetch } = useAuth();
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadApplications = useCallback(async () => {
    try {
      const res = await authFetch('/api/my-applications');
      if (res.ok) {
        const data = await res.json();
        setApplications(data);
      }
    } catch (error) {
      console.error('Failed to load applications:', error);
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const renderApplication = ({ item }: any) => {
    const status = STATUS_INFO[item.status] || STATUS_INFO.pending;

    return (
      <View style={styles.appCard}>
        <View style={styles.appHeader}>
          <Text style={styles.title}>{item.title}</Text>
          <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
            <Text style={styles.statusIcon}>{status.icon}</Text>
            <Text style={[styles.statusLabel, { color: status.color }]}>{status.label}</Text>
          </View>
        </View>
        <Text style={styles.company}>{item.facility_name}</Text>
        <Text style={styles.detail}>Position: {item.credential_needed}</Text>
        <Text style={styles.detail}>Applied: {new Date(item.applied_at).toLocaleDateString()}</Text>
        {item.notes && <Text style={styles.notes}>Notes: {item.notes}</Text>}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4db8ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={applications}
        renderItem={renderApplication}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No applications yet</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    padding: 12,
  },
  appCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  appHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0d2d52',
    flex: 1,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: 8,
  },
  statusIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  company: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },
  detail: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  notes: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 6,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
  },
});
