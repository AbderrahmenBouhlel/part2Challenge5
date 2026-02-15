// App.js
import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  TextInput,
  Modal,
  ScrollView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const App = () => {
  const [activeTab, setActiveTab] = useState('patients');
  const [modalVisible, setModalVisible] = useState(false);
  const [patients, setPatients] = useState([
    { id: '1', name: 'Gon Freecss', age: 14, condition: 'Nen exhaustion', lastVisit: '2024-02-15' },
    { id: '2', name: 'Killua Zoldyck', age: 14, condition: 'Godspeed training injury', lastVisit: '2024-02-14' },
    { id: '3', name: 'Kurapika', age: 19, condition: 'Emperor Time strain', lastVisit: '2024-02-13' },
  ]);
  
  const [appointments, setAppointments] = useState([
    { id: '1', patientName: 'Gon Freecss', date: '2024-02-20', time: '10:00', type: 'Follow-up' },
    { id: '2', patientName: 'Biscuit Krueger', date: '2024-02-20', time: '14:30', type: 'Check-up' },
    { id: '3', patientName: 'Hisoka', date: '2024-02-21', time: '09:00', type: 'Emergency' },
  ]);

  const [treatments, setTreatments] = useState([
    { id: '1', patientName: 'Gon Freecss', treatment: 'Nen restoration therapy', progress: 75, startDate: '2024-02-01' },
    { id: '2', patientName: 'Kurapika', treatment: 'Eye strain management', progress: 40, startDate: '2024-02-05' },
    { id: '3', patientName: 'Leorio', treatment: 'Medical training', progress: 90, startDate: '2024-01-15' },
  ]);

  const [newItem, setNewItem] = useState({
    name: '',
    age: '',
    condition: '',
    patientName: '',
    date: '',
    time: '',
    type: '',
    treatment: '',
    progress: '',
  });

  const tabs = [
    { key: 'patients', label: 'Patients', icon: 'people' },
    { key: 'appointments', label: 'Appointments', icon: 'event' },
    { key: 'treatments', label: 'Treatments', icon: 'healing' },
  ];

  const getTodayAppointments = () => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter(apt => apt.date === today);
  };

  const renderPatientItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => alert(`Viewing ${item.name}'s details`)}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardBadge}>Age: {item.age}</Text>
      </View>
      <Text style={styles.cardDetail}>Condition: {item.condition}</Text>
      <Text style={styles.cardFooter}>Last visit: {item.lastVisit}</Text>
    </TouchableOpacity>
  );

  const renderAppointmentItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => alert(`Appointment with ${item.patientName}`)}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.patientName}</Text>
        <Text style={[styles.cardBadge, 
          item.type === 'Emergency' ? styles.emergencyBadge : styles.regularBadge
        ]}>{item.type}</Text>
      </View>
      <Text style={styles.cardDetail}>📅 {item.date} at {item.time}</Text>
    </TouchableOpacity>
  );

  const renderTreatmentItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => alert(`Treatment for ${item.patientName}`)}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.patientName}</Text>
        <Text style={styles.cardBadge}>{item.progress}%</Text>
      </View>
      <Text style={styles.cardDetail}>{item.treatment}</Text>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${item.progress}%` }]} />
      </View>
      <Text style={styles.cardFooter}>Started: {item.startDate}</Text>
    </TouchableOpacity>
  );

  const addNewItem = () => {
    if (activeTab === 'patients' && newItem.name) {
      setPatients([...patients, {
        id: Date.now().toString(),
        name: newItem.name,
        age: parseInt(newItem.age) || 0,
        condition: newItem.condition,
        lastVisit: new Date().toISOString().split('T')[0],
      }]);
    } else if (activeTab === 'appointments' && newItem.patientName) {
      setAppointments([...appointments, {
        id: Date.now().toString(),
        patientName: newItem.patientName,
        date: newItem.date || new Date().toISOString().split('T')[0],
        time: newItem.time || '12:00',
        type: newItem.type || 'Regular',
      }]);
    } else if (activeTab === 'treatments' && newItem.patientName) {
      setTreatments([...treatments, {
        id: Date.now().toString(),
        patientName: newItem.patientName,
        treatment: newItem.treatment,
        progress: parseInt(newItem.progress) || 0,
        startDate: new Date().toISOString().split('T')[0],
      }]);
    }
    
    setModalVisible(false);
    setNewItem({});
  };

  const renderAddForm = () => {
    switch(activeTab) {
      case 'patients':
        return (
          <View>
            <Text style={styles.modalTitle}>Add New Patient</Text>
            <TextInput
              style={styles.input}
              placeholder="Patient Name"
              placeholderTextColor="#999"
              value={newItem.name}
              onChangeText={(text) => setNewItem({...newItem, name: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="Age"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={newItem.age}
              onChangeText={(text) => setNewItem({...newItem, age: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="Condition"
              placeholderTextColor="#999"
              value={newItem.condition}
              onChangeText={(text) => setNewItem({...newItem, condition: text})}
            />
          </View>
        );
      
      case 'appointments':
        return (
          <View>
            <Text style={styles.modalTitle}>Schedule Appointment</Text>
            <TextInput
              style={styles.input}
              placeholder="Patient Name"
              placeholderTextColor="#999"
              value={newItem.patientName}
              onChangeText={(text) => setNewItem({...newItem, patientName: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="Date (YYYY-MM-DD)"
              placeholderTextColor="#999"
              value={newItem.date}
              onChangeText={(text) => setNewItem({...newItem, date: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="Time (HH:MM)"
              placeholderTextColor="#999"
              value={newItem.time}
              onChangeText={(text) => setNewItem({...newItem, time: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="Type (Regular/Emergency)"
              placeholderTextColor="#999"
              value={newItem.type}
              onChangeText={(text) => setNewItem({...newItem, type: text})}
            />
          </View>
        );
      
      case 'treatments':
        return (
          <View>
            <Text style={styles.modalTitle}>Start New Treatment</Text>
            <TextInput
              style={styles.input}
              placeholder="Patient Name"
              placeholderTextColor="#999"
              value={newItem.patientName}
              onChangeText={(text) => setNewItem({...newItem, patientName: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="Treatment Name"
              placeholderTextColor="#999"
              value={newItem.treatment}
              onChangeText={(text) => setNewItem({...newItem, treatment: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="Progress (%)"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={newItem.progress}
              onChangeText={(text) => setNewItem({...newItem, progress: text})}
            />
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a237e" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Leorio's Clinic</Text>
          <Text style={styles.headerSubtitle}>Nen Medical Services</Text>
        </View>
        <TouchableOpacity style={styles.statsButton}>
          <Icon name="medical-services" size={24} color="#ffd700" />
          <Text style={styles.statsText}>{patients.length}</Text>
        </TouchableOpacity>
      </View>

      {/* Today's Summary */}
      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Today's Appointments</Text>
        <Text style={styles.summaryCount}>{getTodayAppointments().length}</Text>
        <Text style={styles.summarySub}>patients scheduled</Text>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabBar}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.activeTab]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Icon name={tab.icon} size={24} color={activeTab === tab.key ? '#ffd700' : '#999'} />
            <Text style={[styles.tabText, activeTab === tab.key && styles.activeTabText]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <View style={styles.content}>
        {activeTab === 'patients' && (
          <FlatList
            data={patients}
            renderItem={renderPatientItem}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
          />
        )}
        
        {activeTab === 'appointments' && (
          <FlatList
            data={appointments}
            renderItem={renderAppointmentItem}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
          />
        )}
        
        {activeTab === 'treatments' && (
          <FlatList
            data={treatments}
            renderItem={renderTreatmentItem}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      {/* Add Button */}
      <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Icon name="add" size={30} color="#fff" />
      </TouchableOpacity>

      {/* Add Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <ScrollView style={styles.modalContent}>
            {renderAddForm()}
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.saveButton} onPress={addNewItem}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0f2e',
  },
  header: {
    backgroundColor: '#1a237e',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#ffd700',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    fontFamily: 'System',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#ffd700',
    marginTop: 4,
  },
  statsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#283593',
    padding: 10,
    borderRadius: 10,
  },
  statsText: {
    color: '#ffd700',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  summary: {
    backgroundColor: '#283593',
    margin: 15,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ffd700',
  },
  summaryTitle: {
    color: '#ffd700',
    fontSize: 16,
    fontWeight: '600',
  },
  summaryCount: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
    marginVertical: 5,
  },
  summarySub: {
    color: '#999',
    fontSize: 14,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#1a237e',
    marginHorizontal: 15,
    borderRadius: 25,
    padding: 5,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: '#283593',
  },
  tabText: {
    color: '#999',
    marginLeft: 5,
    fontSize: 14,
  },
  activeTabText: {
    color: '#ffd700',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 15,
  },
  card: {
    backgroundColor: '#1a237e',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#283593',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardBadge: {
    color: '#ffd700',
    fontSize: 14,
    fontWeight: '600',
  },
  emergencyBadge: {
    color: '#ff4444',
    fontWeight: 'bold',
  },
  regularBadge: {
    color: '#4caf50',
  },
  cardDetail: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 5,
  },
  cardFooter: {
    color: '#666',
    fontSize: 12,
    marginTop: 5,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#283593',
    borderRadius: 4,
    marginVertical: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#ffd700',
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#ffd700',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#1a237e',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  modalTitle: {
    color: '#ffd700',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#283593',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    color: '#fff',
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 30,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f44336',
    borderRadius: 10,
    padding: 15,
    marginRight: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#4caf50',
    borderRadius: 10,
    padding: 15,
    marginLeft: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default App;