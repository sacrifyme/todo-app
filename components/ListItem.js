import React, { useRef, useEffect } from 'react';
import { StyleSheet, TouchableOpacity, Text, View, Animated } from 'react-native';
import { Feather } from '@expo/vector-icons';
import PatternBackground from './PatternBackground';

export default function ListItem({ el, deleteHandler, viewHandler }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      })
    ]).start();
  }, [fadeAnim, slideAnim]);


  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Completed':
        return styles.completedBadge;
      case 'Cancelled':
        return styles.cancelledBadge;
      case 'In progress':
      default:
        return styles.inProgressBadge;
    }
  };

  const getContainerStyle = (status) => {
    switch (status) {
      case 'Completed':
        return { backgroundColor: '#c7f6caff', borderColor: '#7ed321ff' };
      case 'Cancelled':
        return { backgroundColor: '#efb5beff', borderColor: '#d0021bff' };
      case 'In progress':
      default:
        return { backgroundColor: '#fbe1b6ff', borderColor: '#efa125ff' };
    }
  };

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      <TouchableOpacity 
        style={[styles.itemContainer, getContainerStyle(el.status)]} 
        onPress={() => viewHandler(el)}
      >
        <PatternBackground status={el.status} />
        <View style={styles.contentContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.title}>{el.title}</Text>
            <Text style={styles.date}>{el.dueDate}</Text>
            <View style={[styles.statusBadge, getStatusBadgeStyle(el.status)]}>
              <Text style={styles.statusText}>{el.status}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.deleteButton} onPress={() => deleteHandler(el.key)}>
            <Feather name="trash-2" size={24} color="#d0021bff" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    borderRadius: 15,
    borderWidth: 1.5,
    marginTop: 15,
    shadowColor: '#000000ff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    overflow: 'hidden',
  },
  contentContainer: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffffb3',
  },
  textContainer: {
    flex: 1,
    marginRight: 15,
  },
  title: {
    fontSize: 18,
    color: '#333333ff',
    fontFamily: 'Montserrat_700Bold',
  },
  date: {
    fontSize: 14,
    color: '#545454ff',
    marginTop: 5,
    fontFamily: 'Montserrat_400Regular',
  },
  statusBadge: {
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  statusText: {
    color: '#ffffffff',
    fontSize: 12,
    fontFamily: 'Montserrat_700Bold',
  },
  inProgressBadge: {
    backgroundColor: '#f5a623ff',
  },
  completedBadge: {
    backgroundColor: '#7ed321ff',
  },
  cancelledBadge: {
    backgroundColor: '#d0021bff',
  },
  deleteButton: {
    padding: 5,
  }
});

