import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PatternBackground from './PatternBackground';

export default function TaskDetailModal({ task, visible, onClose, onStatusChange }) {
    if (!task) return null;

    const statuses = ['In progress', 'Completed', 'Cancelled'];

    const getContainerStyle = (status) => {
        switch (status) {
            case 'Completed':
                return { backgroundColor: '#E8F5E9FF', borderColor: '#7dd71dff', borderWidth: 3 };
            case 'Cancelled':
                return { backgroundColor: '#FFEBEEFF', borderColor: '#cd071eff', borderWidth: 3 };
            case 'In progress':
            default:
                return { backgroundColor: '#FFF3E0FF', borderColor: '#e79c22ff', borderWidth: 3 };
        }
    };

    return (
        <Modal animationType="slide" visible={visible} onRequestClose={onClose}>
            <SafeAreaView style={[styles.container, getContainerStyle(task.status)]}>
                <PatternBackground status={task.status} />
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Task Details</Text>
                    <TouchableOpacity onPress={onClose}>
                        <Ionicons name="close-circle" size={36} color="#5499e8ff" />
                    </TouchableOpacity>
                </View>

                <ScrollView contentContainerStyle={styles.content}>
                    <View style={styles.contentBox}>
                        <Text style={styles.title}>{task.title}</Text>

                        <View style={styles.detailBlock}>
                            <View style={styles.detailBlockHeader}>
                                <Ionicons name="document-text-outline" size={24} color="#4e4e4eff" style={styles.icon} />
                                <Text style={styles.detailBlockTitle}>Description</Text>
                            </View>
                            <Text style={styles.detailText}>{task.description || 'No description provided.'}</Text>
                        </View>

                        <View style={styles.detailBlock}>
                            <View style={styles.detailBlockHeader}>
                                <Ionicons name="calendar-outline" size={24} color="#4e4e4eff" style={styles.icon} />
                                <Text style={styles.detailBlockTitle}>Due Date</Text>
                            </View>
                            <Text style={styles.detailText}>{task.dueDate || 'No date specified.'}</Text>
                        </View>

                        <View style={styles.detailBlock}>
                            <View style={styles.detailBlockHeader}>
                                <Ionicons name="location-outline" size={24} color="#4e4e4eff" style={styles.icon} />
                                <Text style={styles.detailBlockTitle}>Location</Text>
                            </View>
                            <Text style={styles.detailText}>{task.location || 'No location specified.'}</Text>
                        </View>

                        <View style={styles.statusSection}>
                            <Text style={styles.statusHeader}>Change Status:</Text>
                            <View style={styles.statusContainer}>
                                {statuses.map(status => (
                                    <TouchableOpacity 
                                        key={status} 
                                        style={[
                                            styles.statusButton, 
                                            { backgroundColor: getStatusColor(status) },
                                            task.status === status && styles.selectedStatus
                                        ]}
                                        onPress={() => onStatusChange(task.key, status)}
                                    >
                                        <Text style={styles.statusButtonText}>{status}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </Modal>
    );
}

const getStatusColor = (status) => {
    switch (status) {
        case 'Completed': return '#7ed321ff';
        case 'Cancelled': return '#d0021bff';
        case 'In progress': default: return '#f1a224ff';
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
        backgroundColor: 'transparent'
    },
    headerTitle: {
        fontSize: 24,
        color: '#323131ff',
        fontFamily: 'Montserrat_700Bold',
    },
    content: {
        padding: 20,
        backgroundColor: 'transparent',
    },
    contentBox: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000000ff',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 8,
    },
    title: {
        fontSize: 32,
        color: '#3a3939ff',
        marginBottom: 20,
        fontFamily: 'Montserrat_700Bold',
        lineHeight: 40,
    },
    detailBlock: {
        marginBottom: 20,
        padding: 15,
        backgroundColor: '#f8f8f8',
        borderRadius: 12,
    },
    detailBlockHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    detailBlockTitle: {
        fontSize: 16,
        color: '#555555ff',
        fontFamily: 'Montserrat_700Bold',
    },
    icon: {
        marginRight: 10,
    },
    detailText: {
        fontSize: 16,
        color: '#333333ff',
        fontFamily: 'Montserrat_400Regular',
        lineHeight: 24,
        paddingLeft: 34,
    },
    statusSection: {
        marginTop: 20,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
        paddingTop: 20,
    },
    statusHeader: {
        fontSize: 20,
        color: '#353535ff',
        marginBottom: 15,
        textAlign: 'center',
        fontFamily: 'Montserrat_700Bold',
    },
    statusContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: -5,
    },
    statusButton: {
        flex: 1,
        paddingVertical: 5,
        paddingHorizontal: 5,
        borderRadius: 20,
        elevation: 3,
        shadowColor: '#000000ff',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        marginHorizontal: 5,
    },
    statusButtonText: {
        color: 'white',
        fontFamily: 'Montserrat_700Bold',
        textAlign: 'center', 
    },
    selectedStatus: {
        borderWidth: 3,
        borderColor: '#ffffffff',
        transform: [{ scale: 1.05 }],
    },
});