import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function RentScreen() {
  const [rents, setRents] = useState([]);
  const [date, setDate] = useState(new Date());
  const [amount, setAmount] = useState('400');
  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    loadRents();
  }, []);

  const loadRents = async () => {
    try {
      const data = await AsyncStorage.getItem('rentLogs');
      if (data) setRents(JSON.parse(data));
    } catch (error) {
      console.error('Load error:', error);
    }
  };

  const addRent = async () => {
    if (!amount || isNaN(amount)) {
      Alert.alert('錯誤', '請輸入有效的金額');
      return;
    }
    const newRent = {
      id: Date.now(),
      date: date.toISOString().split('T')[0],
      amount: parseFloat(amount),
    };
    const updated = [newRent, ...rents];
    setRents(updated);
    await AsyncStorage.setItem('rentLogs', JSON.stringify(updated));
    setAmount('400');
    setDate(new Date());
  };

  const deleteRent = async (id) => {
    const updated = rents.filter((item) => item.id !== id);
    setRents(updated);
    await AsyncStorage.setItem('rentLogs', JSON.stringify(updated));
  };

  const handleDateChange = (event, selectedDate) => {
    if (selectedDate) setDate(selectedDate);
    setShowDatePicker(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.inputSection}>
        <Text style={styles.label}>選擇日期</Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowDatePicker(true)}
        >
          <Ionicons name="calendar" size={20} color="#007bff" />
          <Text style={styles.dateText}>{date.toISOString().split('T')[0]}</Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="spinner"
            onChange={handleDateChange}
          />
        )}

        <Text style={[styles.label, { marginTop: 15 }]}>租金金額</Text>
        <TextInput
          style={styles.input}
          placeholder="輸入金額"
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={setAmount}
        />

        <TouchableOpacity style={styles.addButton} onPress={addRent}>
          <Ionicons name="add" size={24} color="white" />
          <Text style={styles.addButtonText}>加入記錄</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.listSection}>
        <Text style={styles.sectionTitle}>車租記錄</Text>
        <FlatList
          data={rents}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.rentItem}>
              <View>
                <Text style={styles.rentDate}>{item.date}</Text>
                <Text style={styles.rentLabel}>租金</Text>
              </View>
              <View style={styles.rentRight}>
                <Text style={styles.rentAmount}>${item.amount}</Text>
                <TouchableOpacity onPress={() => deleteRent(item.id)}>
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
  inputSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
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
  },
  dateText: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#007bff',
    borderRadius: 8,
    padding: 14,
    marginTop: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 12,
  },
  rentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  rentDate: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  rentLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  rentRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rentAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#28a745',
    minWidth: 50,
    textAlign: 'right',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginVertical: 20,
  },
});
