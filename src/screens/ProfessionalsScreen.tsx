import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function ProfessionalsScreen() {
  const { authFetch } = useAuth();
  const [professionals, setProfessionals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [credential, setCredential] = useState('all');

  const CREDENTIALS = ['all', 'RN', 'LPN', 'CNA', 'HHA', 'PT', 'PTA', 'OT', 'OTA', 'ST'];

  const loadProfessionals = useCallback(async () => {
    try {
      const res = await authFetch('/api/professionals');
      if (res.ok) {
        const data = await res.json();
        setProfessionals(data);
      }
    } catch (error) {
      console.error('Failed to load professionals:', error);
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    loadProfessionals();
  }, [loadProfessionals]);

  const filteredProfessionals = professionals.filter(
    (p) =>
      (search === '' || p.full_name.toLowerCase().includes(search.toLowerCase())) &&
      (credential === 'all' || p.credential === credential),
  );

  const renderProfessional = ({ item }: any) => (
    <View style={styles.profCard}>
      <View style={styles.profHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.full_name.charAt(0)}</Text>
        </View>
        <View style={styles.profInfo}>
          <Text style={styles.profName}>{item.full_name}</Text>
          <View style={styles.profMeta}>
            <Text style={styles.credential}>{item.credential}</Text>
            {item.years_experience > 0 && <Text style={styles.experience}>{item.years_experience} yrs</Text>}
          </View>
        </View>
        {item.verified && <Text style={styles.badge}>✓</Text>}
      </View>
      {item.city && <Text style={styles.city}>📍 {item.city}, SC</Text>}
      {item.hourly_rate_min && <Text style={styles.rate}>${item.hourly_rate_min}+/hr</Text>}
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
      <TextInput
        style={styles.searchInput}
        placeholder="Search by name..."
        placeholderTextColor="#999"
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.credentialFilter}>
        {CREDENTIALS.map((cred) => (
          <TouchableOpacity
            key={cred}
            style={[
              styles.credentialButton,
              credential === cred && styles.credentialButtonActive,
            ]}
            onPress={() => setCredential(cred)}>
            <Text
              style={[
                styles.credentialButtonText,
                credential === cred && styles.credentialButtonTextActive,
              ]}>
              {cred}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredProfessionals}
        renderItem={renderProfessional}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No professionals found</Text>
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
  searchInput: {
    backgroundColor: 'white',
    margin: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    fontSize: 14,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  credentialFilter: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
  },
  credentialButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    borderRadius: 6,
    backgroundColor: 'white',
    borderColor: '#ddd',
    borderWidth: 1,
  },
  credentialButtonActive: {
    backgroundColor: '#0d2d52',
    borderColor: '#0d2d52',
  },
  credentialButtonText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  credentialButtonTextActive: {
    color: 'white',
  },
  list: {
    padding: 12,
  },
  profCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  profHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1565c0',
  },
  profName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  profMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  profInfo: {
    flex: 1,
  },
  credential: {
    fontSize: 11,
    backgroundColor: '#1565c0',
    color: 'white',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontWeight: '600',
  },
  experience: {
    fontSize: 11,
    color: '#666',
  },
  badge: {
    fontSize: 14,
    color: '#4caf50',
    fontWeight: '700',
  },
  city: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  rate: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0d2d52',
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
