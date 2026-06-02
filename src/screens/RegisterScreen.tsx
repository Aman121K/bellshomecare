import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';

const CREDENTIALS = ['RN', 'LPN', 'CNA', 'HHA', 'PT', 'PTA', 'OT', 'OTA', 'ST', 'Other'];
const REGIONS = [
  { value: 'columbia', label: 'Columbia Metro' },
  { value: 'charleston', label: 'Charleston Area' },
  { value: 'greenville', label: 'Greenville / Upstate' },
  { value: 'myrtle', label: 'Myrtle Beach / Grand Strand' },
  { value: 'florence', label: 'Florence / Pee Dee' },
  { value: 'lowcountry', label: 'Lowcountry' },
];

export default function RegisterScreen({ navigation }: any) {
  const { register, loading } = useAuth();
  const [role, setRole] = useState<'professional' | 'facility'>('professional');
  const [form, setForm] = useState({
    email: '',
    password: '',
    full_name: '',
    credential: 'RN',
    region: 'columbia',
    city: '',
    facility_name: '',
    phone: '',
  });
  const [error, setError] = useState('');

  const handleRegister = async () => {
    setError('');
    if (!form.email || !form.password || !form.full_name) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      await register({ ...form, role });
    } catch (err: any) {
      setError(err.message || 'Registration failed');
      Alert.alert('Registration Error', err.message);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join South Carolina's healthcare staffing network</Text>

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Role toggle */}
        <View style={styles.roleToggle}>
          <TouchableOpacity
            style={[styles.roleButton, role === 'professional' && styles.roleButtonActive]}
            onPress={() => setRole('professional')}>
            <Text style={[styles.roleText, role === 'professional' && styles.roleTextActive]}>👤 Professional</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.roleButton, role === 'facility' && styles.roleButtonActive]}
            onPress={() => setRole('facility')}>
            <Text style={[styles.roleText, role === 'facility' && styles.roleTextActive]}>🏥 Facility</Text>
          </TouchableOpacity>
        </View>

        {/* Form fields */}
        <Text style={styles.label}>Full Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="John Doe"
          placeholderTextColor="rgba(255,255,255,0.4)"
          value={form.full_name}
          onChangeText={(v) => setForm({ ...form, full_name: v })}
        />

        <Text style={styles.label}>Email *</Text>
        <TextInput
          style={styles.input}
          placeholder="your@email.com"
          placeholderTextColor="rgba(255,255,255,0.4)"
          value={form.email}
          onChangeText={(v) => setForm({ ...form, email: v })}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password *</Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          placeholderTextColor="rgba(255,255,255,0.4)"
          value={form.password}
          onChangeText={(v) => setForm({ ...form, password: v })}
          secureTextEntry
        />

        {role === 'professional' && (
          <>
            <Text style={styles.label}>Credential</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.credentialList}>
              {CREDENTIALS.map((cred) => (
                <TouchableOpacity
                  key={cred}
                  style={[styles.credentialTag, form.credential === cred && styles.credentialTagActive]}
                  onPress={() => setForm({ ...form, credential: cred })}>
                  <Text style={[styles.credentialText, form.credential === cred && styles.credentialTextActive]}>
                    {cred}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}

        <Text style={styles.label}>Phone</Text>
        <TextInput
          style={styles.input}
          placeholder="(555) 123-4567"
          placeholderTextColor="rgba(255,255,255,0.4)"
          value={form.phone}
          onChangeText={(v) => setForm({ ...form, phone: v })}
          keyboardType="phone-pad"
        />

        <TouchableOpacity
          style={[styles.registerButton, loading && styles.disabled]}
          onPress={handleRegister}
          disabled={loading}>
          {loading ? <ActivityIndicator color="#0d2d52" /> : <Text style={styles.registerButtonText}>Create Account</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')} disabled={loading}>
          <Text style={styles.loginText}>
            Already have an account? <Text style={styles.loginLink}>Sign In</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d2d52',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 20,
  },
  errorBox: {
    backgroundColor: '#b71c1c',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: 'white',
    fontSize: 13,
  },
  roleToggle: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
  },
  roleButtonActive: {
    backgroundColor: '#4db8ff',
  },
  roleText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
    fontWeight: '600',
  },
  roleTextActive: {
    color: '#0d2d52',
  },
  label: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: 'white',
    fontSize: 15,
  },
  credentialList: {
    marginBottom: 16,
  },
  credentialTag: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginRight: 8,
  },
  credentialTagActive: {
    backgroundColor: '#4db8ff',
  },
  credentialText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    fontWeight: '500',
  },
  credentialTextActive: {
    color: '#0d2d52',
    fontWeight: '700',
  },
  registerButton: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 14,
    marginTop: 20,
    alignItems: 'center',
  },
  registerButtonText: {
    color: '#0d2d52',
    fontSize: 15,
    fontWeight: '700',
  },
  disabled: {
    opacity: 0.6,
  },
  loginText: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    marginTop: 16,
  },
  loginLink: {
    color: '#4db8ff',
    fontWeight: '700',
  },
});
