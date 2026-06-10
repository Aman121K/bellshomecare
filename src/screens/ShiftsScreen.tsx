import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function ShiftsScreen() {
  const { authFetch } = useAuth();
  const [shifts, setShifts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadShifts = useCallback(async () => {
    try {
      const res = await authFetch('/api/shifts');
      if (res.ok) {
        const data = await res.json();
        setShifts(data);
      }
    } catch (error) {
      console.error('Failed to load shifts:', error);
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    loadShifts();
  }, [loadShifts]);

  const renderShift = ({ item }: any) => (
    <View style={styles.shiftCard}>
      <View style={styles.shiftHeader}>
        <Text style={styles.facility}>{item.facility_name}</Text>
        <Text style={styles.rate}>${item.rate}/hr</Text>
      </View>
      <Text style={styles.position}>{item.credential_needed} - {item.shift_type}</Text>
      <View style={styles.shiftDetails}>
        <Text style={styles.detail}>📍 {item.location}</Text>
        <Text style={styles.detail}>📅 {item.date}</Text>
        <Text style={styles.detail}>⏰ {item.start_time} - {item.end_time}</Text>
      </View>
      <View style={styles.tagList}>
        {item.specialties?.map((spec: string) => (
          <View key={spec} style={styles.tag}>
            <Text style={styles.tagText}>{spec}</Text>
          </View>
        ))}
      </View>
    </View>
  );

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
        data={shifts}
        renderItem={renderShift}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No shifts available</Text>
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
  shiftCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  shiftHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  facility: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0d2d52',
  },
  rate: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4caf50',
  },
  position: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },
  shiftDetails: {
    gap: 6,
    marginBottom: 8,
  },
  detail: {
    fontSize: 12,
    color: '#666',
  },
  tagList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  tagText: {
    fontSize: 11,
    color: '#1565c0',
    fontWeight: '500',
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
