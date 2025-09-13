import React, { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  TouchableOpacity,
  Platform,
  Alert,
  Modal
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';

export default function Form({ addHandler, closeModal }) {
  const [task, setTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    location: '',
  });

  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);

  const onChange = (field, value) => {
    setTask({ ...task, [field]: value });
  };

  const handleAndroidDateChange = (event, selectedDate) => {
    setShowDate(false);
    if (event.type === 'set') {
      const tempDate = selectedDate || date;
      setDate(tempDate);
      setShowTime(true);
    }
  };

  const handleAndroidTimeChange = (event, selectedTime) => {
    setShowTime(false);
    if (event.type === 'set') {
      const finalDateTime = new Date(date.getFullYear(), date.getMonth(), date.getDate(), selectedTime.getHours(), selectedTime.getMinutes());
      const fDate = finalDateTime.getFullYear() + '-' + ('0' + (finalDateTime.getMonth() + 1)).slice(-2) + '-' + ('0' + finalDateTime.getDate()).slice(-2);
      const fTime = ('0' + finalDateTime.getHours()).slice(-2) + ':' + ('0' + finalDateTime.getMinutes()).slice(-2);
      onChange('dueDate', fDate + ' ' + fTime);
    }
  };

  const handleIOSChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setDate(currentDate);
  };
  
  const onConfirmDate = () => {
    const tempDate = new Date(date);
    const fDate = tempDate.getFullYear() + '-' + ('0' + (tempDate.getMonth() + 1)).slice(-2) + '-' + ('0' + tempDate.getDate()).slice(-2);
    const fTime = ('0' + tempDate.getHours()).slice(-2) + ':' + ('0' + tempDate.getMinutes()).slice(-2);
    onChange('dueDate', fDate + ' ' + fTime);
    setShowPicker(false);
  };

  const onAddTask = () => {
    if (task.title.trim() === '') {
        Alert.alert('Error', 'Please enter a task title');
        return;
    }
    addHandler(task);
  };

  return (
    <View>
      <Text style={styles.header}>Add Task</Text>
      <TextInput
        style={styles.input}
        onChangeText={(text) => onChange('title', text)}
        placeholder="Title"
        placeholderTextColor="#8c8c8cff"
      />
      <TextInput
        style={styles.input}
        onChangeText={(text) => onChange('description', text)}
        placeholder="Description"
        placeholderTextColor="#8c8c8cff"
        multiline
      />
      <TouchableOpacity style={styles.datePickerButton} onPress={() => {
        if (Platform.OS === 'android') {
          setShowDate(true);
        } else {
          setShowPicker(true);
        }
      }}>
        <Ionicons name="calendar-outline" size={24} color="#525252ff" />
        <Text style={styles.datePickerText}>{task.dueDate || 'Select date and time'}</Text>
      </TouchableOpacity>
      
      <TextInput
        style={styles.input}
        onChangeText={(text) => onChange('location', text)}
        placeholder="Location"
        placeholderTextColor="#8c8c8cff"
      />

      {showPicker && Platform.OS === 'ios' && (
        <Modal
            transparent={true}
            animationType="slide"
            visible={showPicker}
            onRequestClose={() => setShowPicker(false)}
        >
            <View style={styles.pickerModalContainer}>
                <View style={styles.pickerModalContent}>
                    <DateTimePicker
                        testID="dateTimePicker"
                        value={date}
                        mode={'datetime'}
                        is24Hour={true}
                        display="default"
                        onChange={handleIOSChange}
                    />
                    <View style={styles.pickerButtons}>
                        <TouchableOpacity style={styles.pickerButton} onPress={() => setShowPicker(false)}>
                            <Text style={styles.pickerButtonText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.pickerButton, styles.confirmButton]} onPress={onConfirmDate}>
                            <Text style={[styles.pickerButtonText, styles.confirmButtonText]}>Confirm</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
      )}

      {showDate && Platform.OS === 'android' && (
        <DateTimePicker
            testID="datePicker"
            value={date}
            mode={'date'}
            is24Hour={true}
            display="default"
            onChange={handleAndroidDateChange}
        />
      )}

      {showTime && Platform.OS === 'android' && (
        <DateTimePicker
            testID="timePicker"
            value={date}
            mode={'time'}
            is24Hour={true}
            display="default"
            onChange={handleAndroidTimeChange}
        />
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={closeModal}>
            <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.addButton]} onPress={onAddTask}>
            <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    color: '#383838ff',
    fontFamily: 'Montserrat_700Bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#dedbdbff',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#dbd7d7ff',
    fontFamily: 'Montserrat_400Regular',
  },
  datePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e9e3e3ff',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: '#f0f0f0ff',
  },
  datePickerText: {
    fontSize: 16,
    marginLeft: 10,
    color: '#2c2c2cff',
    fontFamily: 'Montserrat_400Regular',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#5e9fe9ff',
    marginLeft: 5,
  },
  cancelButton: {
    backgroundColor: '#b0b0b0ff',
    marginRight: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontFamily: 'Montserrat_700Bold',
  },
  pickerModalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000080',
  },
  pickerModalContent: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    margin: 20,
  },
  pickerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
    alignItems : 'center'
  },
  pickerButton: {
    padding: 10,
  },
  pickerButtonText: {
    fontSize: 16,
    color: '#5e9fe9ff',
  },
  confirmButtonText: {
      fontWeight: 'bold',
  }
});