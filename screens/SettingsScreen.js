import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [autoBackup, setAutoBackup] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadSettings();
    calculateStats();
  }, []);

  const loadSettings = async () => {
    try {
      const dark = await AsyncStorage.getItem('darkMode');
      const backup = await AsyncStorage.getItem('autoBackup');
      const notif = await AsyncStorage.getItem('notifications');
      if (dark) setDarkMode(JSON.parse(dark));
      if (backup !== null) setAutoBackup(JSON.parse(backup));
      if (notif !== null) setNotificationsEnabled(JSON.parse(notif));
    } catch (error) {
      console.error('Load settings error:', error);
    }
  };

  const calculateStats = async () => {
    try {
      const tunnelLogs = JSON.parse(await AsyncStorage.getItem('tunnelLogs')) || [];
      const rentLogs = JSON.parse(await AsyncStorage.getItem('rentLogs')) || [];
      const totalTunnels = tunnelLogs.reduce((sum, item) => sum + item.price, 0);
      const totalRents = rentLogs.reduce((sum, item) => sum + item.amount, 0);
      setStats({
        tunnelRecords: tunnelLogs.length,
        tunnelAmount: totalTunnels,
        rentRecords: rentLogs.length,
        rentAmount: totalRents,
        total: totalTunnels + totalRents,
      });
    } catch (error) {
      console.error('Calculate stats error:', error);
    }
  };

  const toggleDarkMode = async (value) => {
    setDarkMode(value);
    await AsyncStorage.setItem('darkMode', JSON.stringify(value));
  };

  const toggleAutoBackup = async (value) => {
    setAutoBackup(value);
    await AsyncStorage.setItem('autoBackup', JSON.stringify(value));
  };

  const toggleNotifications = async (value) => {
    setNotificationsEnabled(value);
    await AsyncStorage.setItem('notifications', JSON.stringify(value));
  };

  return (
    <ScrollView style={styles.container}>
      {stats && (
        <View style={styles.statsPanel}>
          <Text style={styles.panelTitle}>全部統計</Text>
          <View style={styles.statGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statCount}>{stats.tunnelRecords}</Text>
              <Text style={styles.statLabel}>隧道費記錄</Text>
              <Text style={styles.statAmount}>${stats.tunnelAmount.toFixed(2)}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statCount}>{stats.rentRecords}</Text>
              <Text style={styles.statLabel}>車租記錄</Text>
              <Text style={styles.statAmount}>${stats.rentAmount.toFixed(2)}</Text>
            </View>
          </View>
          <View style={styles.totalStats}>
            <Text style={styles.totalLabel}>數據總額</Text>
            <Text style={styles.totalValue}>${stats.total.toFixed(2)}</Text>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>應用程序設置</Text>
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Ionicons name="moon" size={20} color="#007bff" />
            <Text style={styles.settingLabel}>深色模式</Text>
          </View>
          <Switch value={darkMode} onValueChange={toggleDarkMode} />
        </View>
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Ionicons name="cloud-upload" size={20} color="#007bff" />
            <Text style={styles.settingLabel}>自動備份</Text>
          </View>
          <Switch value={autoBackup} onValueChange={toggleAutoBackup} />
        </View>
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Ionicons name="notifications" size={20} color="#007bff" />
            <Text style={styles.settingLabel}>啟用通知</Text>
          </View>
          <Switch value={notificationsEnabled} onValueChange={toggleNotifications} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>關於應用</Text>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>版本</Text>
          <Text style={styles.infoValue}>1.0.0</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>開發者</Text>
          <Text style={styles.infoValue}>Settlement Team</Text>
        </View>
        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => Linking.openURL('https://github.com/lisiuman-debug/taxi-settlement-app')}
        >
          <Ionicons name="logo-github" size={20} color="white" />
          <Text style={styles.linkButtonText}>查看源代碼</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footerText}>
        <Text style={styles.footerLabel}>營運結算系統 v1.0.0</Text>
        <Text style={styles.footerSubtext}>2024年開發</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    padding: 12,
  },
  statsPanel: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  panelTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 12,
  },
  statGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statItem: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  statCount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  statAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#28a745',
  },
  totalStats: {
    backgroundColor: '#007bff',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 4,
  },
  totalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  linkButton: {
    flexDirection: 'row',
    backgroundColor: '#007bff',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
  },
  linkButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerText: {
    alignItems: 'center',
    marginVertical: 20,
  },
  footerLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  footerSubtext: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});
