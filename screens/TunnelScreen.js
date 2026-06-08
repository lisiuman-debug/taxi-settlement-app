import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

const TUNNELS = [
  { name: '紅隧', price: 12.5, color: '#dc3545' },
  { name: '東隧', price: 12.5, color: '#fd7e14' },
  { name: '西隧', price: 12.5, color: '#28a745' },
  { name: '獅子山', price: 4, color: '#0275d8' },
  { name: '香港仔', price: 4, color: '#6f42c1' },
  { name: '大欖', price: 14, color: '#343a40' },
  { name: '尖山', price: 4, color: '#17a2b8' },
  { name: '城門', price: 4, color: '#6c757d' },
  { name: '大老山', price: 10, color: '#d63384' },
];

export default function TunnelScreen() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const data = await AsyncStorage.getItem('tunnelLogs');
      if (data) setLogs(JSON.parse(data));
    } catch (error) {
      console.error('Load error:', error);
    }
  };

  const addLog = async (tunnel, price) => {
    const now = new Date();
    const newLog = {
      id: Date.now(),
      tunnel,
      price,
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString('zh-HK', { hour: '2-digit', minute: '2-digit' }),
    };
    const updated = [newLog, ...logs];
    setLogs(updated);
    await AsyncStorage.setItem('tunnelLogs', JSON.stringify(updated));
  };

  const deleteLog = async (id) => {
    const updated = logs.filter((item) => item.id !== id);
    setLogs(updated);
    await AsyncStorage.setItem('tunnelLogs', JSON.stringify(updated));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.gridContainer}>
        {TUNNELS.map((tunnel) => (
          <TouchableOpacity
            key={tunnel.name}
            style={[styles.button, { backgroundColor: tunnel.color }]}
            onPress={() => addLog(tunnel.name, tunnel.price)}
          >
            <Text style={styles.buttonText}>{tunnel.name}</Text>
            <Text style={styles.priceText}>${tunnel.price}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.listContainer}>
        <Text style={styles.sectionTitle}>記錄列表</Text>
        <FlatList
          data={logs}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.logItem}>
              <View style={styles.logContent}>
                <Text style={styles.logText}>
                  {item.date} {item.time}
                </Text>
                <Text style={styles.tunnelName}>{item.tunnel}</Text>
              </View>
              <View style={styles.logRight}>
                <Text style={styles.priceDisplay}>${item.price}</Text>
                <TouchableOpacity onPress={() => deleteLog(item.id)}>
                  <Ionicons name="trash" size={20} color="#dc3545" />
                </TouchableOpacity>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>暫無記錄</Text>
          }
        />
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
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  button: {
    width: '31%',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 4,
  },
  priceText: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
  },
  listContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 10,
  },
  logItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  logContent: {
    flex: 1,
  },
  logText: {
    fontSize: 12,
    color: '#666',
  },
  tunnelName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 2,
  },
  logRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  priceDisplay: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007bff',
    minWidth: 40,
    textAlign: 'right',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginVertical: 20,
  },
});
