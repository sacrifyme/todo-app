import React, { useState, useEffect, useMemo } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  FlatList,
  Modal,
  TouchableOpacity,
  Text,
  Alert,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Header from './components/Header';
import ListItem from './components/ListItem';
import Form from './components/form';
import TaskDetailModal from './components/TaskDetailModal';
import { Ionicons } from '@expo/vector-icons';
import { useFonts, Montserrat_400Regular, Montserrat_700Bold } from '@expo-google-fonts/montserrat';

const ASYNC_STORAGE_KEY = 'tasks';

export default function App() {
  let [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_700Bold,
  });

  const [listOfItems, setListOfItems] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [taskDetailModalVisible, setTaskDetailModalVisible] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sortModalVisible, setSortModalVisible] = useState(false);
  const [sortOption, setSortOption] = useState('date-desc');

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem(ASYNC_STORAGE_KEY);
        if (storedTasks !== null) {
          setListOfItems(JSON.parse(storedTasks));
        } else {
           setListOfItems([
             {
              key: '1',
              title: 'Complete the test task',
              description: 'Fully implement the To-Do List application on React Native',
              dueDate: '2025-09-12 18:00',
              location: 'Remote',
              status: 'In progress',
              createdAt: '2025-09-12T10:00:00.000Z',
            },
            {
              key: '2',
              title: 'Go to the store',
              description: 'Buy milk, bread, and cheese',
              dueDate: '2025-09-11 19:00',
              location: '123 Pushkin St.',
              status: 'Completed',
              createdAt: '2025-09-11T17:00:00.000Z',
            },
            {
                key: '3',
                title: 'Make a doctor\'s appointment',
                description: 'Schedule a check-up and dental cleaning',
                dueDate: '2025-09-15 10:00',
                location: 'Medical Center',
                status: 'Cancelled',
                createdAt: '2025-09-10T09:30:00.000Z',
            },
          ]);
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to load tasks from storage.');
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  useEffect(() => {
    const saveTasks = async () => {
      if (!isLoading) {
        try {
          await AsyncStorage.setItem(ASYNC_STORAGE_KEY, JSON.stringify(listOfItems));
        } catch (error) {
          Alert.alert('Error', 'Failed to save tasks.');
        }
      }
    };
    saveTasks();
  }, [listOfItems, isLoading]);


  const addHandler = (task) => {
    setListOfItems((prev) => {
      return [
        {
          ...task,
          key: Math.random().toString(),
          status: 'In progress',
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ];
    });
    setModalVisible(false);
  };

  const deleteHandler = (key) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this task?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Delete", 
          onPress: () => setListOfItems((prev) => prev.filter((el) => el.key !== key)),
          style: "destructive"
        }
      ],
      { cancelable: false }
    );
  };

  const viewTaskDetails = (task) => {
    setSelectedTask(task);
    setTaskDetailModalVisible(true);
  };

  const updateTaskStatus = (key, newStatus) => {
    setListOfItems(prev => prev.map(task =>
        task.key === key ? { ...task, status: newStatus } : task
    ));
    setTaskDetailModalVisible(false);
  };

  const sortedItems = useMemo(() => {
    const statusOrder = { 'Completed': 1, 'In progress': 2, 'Cancelled': 3 };
    const sorted = [...listOfItems];
    
    switch (sortOption) {
      case 'date-desc':
        sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'date-asc':
        sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'status-completed':
        sorted.sort((a, b) => (statusOrder[a.status] || 99) - (statusOrder[b.status] || 99));
        break;
      case 'status-inprogress':
        sorted.sort((a, b) => {
            if (a.status === 'In progress' && b.status !== 'In progress') return -1;
            if (b.status === 'In progress' && a.status !== 'In progress') return 1;
            return (statusOrder[a.status] || 99) - (statusOrder[b.status] || 99);
        });
        break;
      case 'status-cancelled':
        sorted.sort((a, b) => {
            if (a.status === 'Cancelled' && b.status !== 'Cancelled') return -1;
            if (b.status === 'Cancelled' && a.status !== 'Cancelled') return 1;
            return (statusOrder[a.status] || 99) - (statusOrder[b.status] || 99);
        });
        break;
      default:
        break;
    }
    return sorted;
  }, [listOfItems, sortOption]);

  if (!fontsLoaded || isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#4b92e3ff" />
      </View>
    );
  }

  const renderSortModal = () => (
    <Modal
      animationType="fade"
      transparent={true}
      visible={sortModalVisible}
      onRequestClose={() => setSortModalVisible(false)}
    >
      <TouchableOpacity style={styles.modalContainer} activeOpacity={1} onPressOut={() => setSortModalVisible(false)}>
        <View style={styles.sortModalContent}>
          <Text style={styles.sortTitle}>Sort By</Text>
          <TouchableOpacity style={styles.sortOptionButton} onPress={() => { setSortOption('date-desc'); setSortModalVisible(false); }}>
            <Text style={styles.sortOptionText}>Date (Newest First)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sortOptionButton} onPress={() => { setSortOption('date-asc'); setSortModalVisible(false); }}>
            <Text style={styles.sortOptionText}>Date (Oldest First)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sortOptionButton} onPress={() => { setSortOption('status-completed'); setSortModalVisible(false); }}>
            <Text style={styles.sortOptionText}>Status (Completed First)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sortOptionButton} onPress={() => { setSortOption('status-inprogress'); setSortModalVisible(false); }}>
            <Text style={styles.sortOptionText}>Status (In Progress First)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.sortOptionButton, {borderBottomWidth: 0}]} onPress={() => { setSortOption('status-cancelled'); setSortModalVisible(false); }}>
            <Text style={styles.sortOptionText}>Status (Cancelled First)</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      {renderSortModal()}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Form addHandler={addHandler} closeModal={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>

      <TaskDetailModal
        task={selectedTask}
        visible={taskDetailModalVisible}
        onClose={() => setTaskDetailModalVisible(false)}
        onStatusChange={updateTaskStatus}
      />

      <View style={styles.content}>
        <View style={styles.listHeader}>
            <Text style={styles.listTitle}>Your Tasks</Text>
            <TouchableOpacity style={styles.sortButton} onPress={() => setSortModalVisible(true)}>
                <Ionicons name="filter" size={24} color="#555" />
            </TouchableOpacity>
        </View>
        {sortedItems.length === 0 ? (
          <View style={styles.emptyTasksContainer}>
            <Text style={styles.emptyTasksText}>There are no tasks here yet :(</Text>
          </View>
        ) : (
          <FlatList
            data={sortedItems}
            renderItem={({ item }) => (
              <ListItem el={item} deleteHandler={deleteHandler} viewHandler={viewTaskDetails} />
            )}
            keyExtractor={(item) => item.key}
          />
        )}
      </View>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9faff',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 15,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000099',
  },
  modalContent: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    elevation: 5,
    shadowColor: '#000000ff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#5e9fe9ff',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000000ff',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  emptyTasksContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyTasksText: {
    fontSize: 20,
    color: '#a0a0a0',
    textAlign: 'center',
    fontFamily: 'Montserrat_400Regular',
    marginBottom: 10,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 5,
  },
  listTitle: {
      fontSize: 20,
      fontFamily: 'Montserrat_700Bold',
      color: '#333'
  },
  sortButton: {
    padding: 8,
  },
  sortModalContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  sortTitle: {
    fontSize: 20,
    fontFamily: 'Montserrat_700Bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
  },
  sortOptionButton: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sortOptionText: {
    fontSize: 16,
    fontFamily: 'Montserrat_400Regular',
    textAlign: 'center',
    color: '#4b92e3ff'
  },
});
