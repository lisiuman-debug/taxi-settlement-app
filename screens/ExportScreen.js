import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function ExportScreen() {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ tunnels: 0, tunnelTotal: 0, rents: 0, rentTotal: 0 });

  useEffect(() => {
    calculateStats();
  }, [startDate, endDate]);

  const calculateStats = async () => {
    try {
      const tunnelLogs = JSON.parse(await AsyncStorage.getItem('tunnelLogs')) || [];
      const rentLogs = JSON.parse(await AsyncStorage.getItem('rentLogs')) || [];

      const start = startDate.toISOString().split('T')[0];
      const end = endDate.toISOString().split('T')[0];

      const filteredTunnels = tunnelLogs.filter((item) => item.date >= start && item.date <= end);
      const filteredRents = rentLogs.filter((item) => item.date >= start && item.date <= end);

      setStats({
        tunnels: filteredTunnels.length,
        tunnelTotal: filteredTunnels.reduce((sum, item) => sum + item.price, 0),
        rents: filteredRents.length,
        rentTotal: filteredRents.reduce((sum, item) => sum + item.amount, 0),
      });
    } catch (error) {
      console.error('Calculate stats error:', error);
    }
  };

  const exportCSV = async () => {
    try {
      setLoading(true);
      const tunnelLogs = JSON.parse(await AsyncStorage.getItem('tunnelLogs')) || [];
      const rentLogs = JSON.parse(await AsyncStorage.getItem('rentLogs')) || [];

      const start = startDate.toISOString().split('T')[0];
      const end = endDate.toISOString().split('T')[0];

      const filteredTunnels = tunnelLogs.filter((item) => item.date >= start && item.date <= end);
      const filteredRents = rentLogs.filter((item) => item.date >= start && item.date <= end);

      let csv = '\ufeff類別,日期,時間,內容,金額\n';
      filteredTunnels.forEach((item) => {
        csv += `隧道,${item.date},${item.time},${item.tunnel},${item.price}\n`;
      });
      filteredRents.forEach((item) => {
        csv += `車租,${item.date},,租金,${item.amount}\n`;
      });

      const total = stats.tunnelTotal + stats.rentTotal;
      csv += `\n總結算,,,總計,${total.toFixed(2)}`;

      const fileName = `營運報表_${start}_至_${end}.csv`;
      const filePath = `${FileSystem.documentDirectory}${fileName}`;
      await FileSystem.writeAsStringAsync(filePath, csv, { encoding: 'utf8' });

      await Sharing.shareAsync(filePath, {
        mimeType: 'text/csv',
        dialogTitle: '分享結算報表',
      });
      setLoading(false);
    } catch (error) {
      Alert.alert('錯誤', '導出失敗: ' + error.message);
      setLoading(false);
    }
  };

  const handleStartDateChange = (event, selectedDate) => {
    if (selectedDate) setStartDate(selectedDate);
    setShowStartPicker(false);
  };

  const handleEndDateChange = (event, selectedDate) => {
    if (selectedDate) setEndDate(selectedDate);
    setShowEndPicker(false);
  };

  const clearAllData = () => {
    Alert.alert('警告', '確定永久刪除所有數據嗎？此操作不可撤銷！', [
      { text: '取消', onPress: () => {} },
      {
        text: '刪除',
        onPress: async () => {
          await AsyncStorage.removeItem('tunnelLogs');
          await AsyncStorage.removeItem('rentLogs');
          Alert.alert('成功', '所有數據已刪除');
          calculateStats();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.dateSection}>
        <Text style={styles.sectionTitle}>選擇日期範圍</Text>

        <Text style={styles.label}>開始日期</Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowStartPicker(true)}
        >
          <Ionicons name="calendar" size={20} color="#007bff" />
          <Text style={styles.dateText}>{startDate.toISOString().split('T')[0]}</Text>
        </TouchableOpacity>

        {showStartPicker && (
          <DateTimePicker
            value={startDate}
            mode="date"
            display="spinner"
            onChange={handleStartDateChange}
          />
        )}

        <Text style={[styles.label, { marginTop: 12 }]}>結束日期</Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowEndPicker(true)}
        >
          <Ionicons name="calendar" size={20} color="#007bff" />
          <Text style={styles.dateText}>{endDate.toISOString().split('T')[0]}</Text>
        </TouchableOpacity>

        {showEndPicker && (
          <DateTimePicker
            value={endDate}
            mode="date"
            display="spinner"
            onChange={handleEndDateChange}
          />
        )}
      </View>

      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>統計摘要</Text>
        <View style={styles.statRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>隧道費</Text>
            <Text style={styles.statValue}>{stats.tunnels}次</Text>
            <Text style={styles.statAmount}>${stats.tunnelTotal.toFixed(2)}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>車租費</Text>
            <Text style={styles.statValue}>{stats.rents}次</Text>
            <Text style={styles.statAmount}>${stats.rentTotal.toFixed(2)}</Text>
          </View>
        </View>
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>總計</Text>
          <Text style={styles.totalAmount}>
            ${(stats.tunnelTotal + stats.rentTotal).toFixed(2)}
          </Text>
        </View>
      </View>

      <View style={styles.actionSection}>
        <TouchableOpacity
          style={[styles.actionButton, styles.exportButton]}
          onPress={exportCSV}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <>
              <Ionicons name="download" size={20} color="white" />
              <Text style={styles.actionButtonText}>導出CSV報表</Text>
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={clearAllData}
        >
          <Ionicons name="trash" size={20} color="white" />
          <Text style={styles.actionButtonText}>刪除所有數據</Text>
        </TouchableOpacity>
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
  dateSection: {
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
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    gap: 10,
    marginBottom: 12,
  },
  dateText: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: 'bold',
  },
  statsSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 12,
    marginRight: 8,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 4,
  },
  statAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#28a745',
  },
  totalCard: {
    backgroundColor: '#007bff',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  actionSection: {
    marginBottom: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    gap: 10,
  },
  exportButton: {
    backgroundColor: '#28a745',
  },
  deleteButton: {
    backgroundColor: '#dc3545',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
