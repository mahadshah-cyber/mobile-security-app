import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, FlatList, Alert, Modal } from 'react-native';
import { colors } from '../styles/theme';
import { saveEncrypted, loadEncrypted, KEYS } from '../services/secureStorage';

export default function VaultScreen() {
  const [items, setItems] = useState([]);
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState({name:'', value:''});

  useEffect(() => { if (unlocked) loadItems(); }, [unlocked]);

  const loadItems = async () => { const d = await loadEncrypted(KEYS.VAULT, pin); if (d) setItems(d); };
  const saveItems = async (newItems) => { await saveEncrypted(KEYS.VAULT, newItems, pin); setItems(newItems); };

  const addItem = () => {
    if (!newItem.name) return;
    saveItems([...items, {id:Date.now().toString(), name:newItem.name, value:newItem.value}]);
    setNewItem({name:'', value:''}); setShowAdd(false);
  };

  if (!unlocked) {
    return (
      <View style={styles.container}>
        <Text style={styles.lockIcon}>Locked</Text>
        <TextInput style={styles.input} placeholder="Enter PIN" placeholderTextColor="#555" secureTextEntry value={pin} onChangeText={setPin} />
        <TouchableOpacity style={styles.primaryBtn} onPress={() => { if (pin) setUnlocked(true); }}>
          <Text style={styles.btnText}>Unlock</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Secure Vault</Text>
      <FlatList data={items} keyExtractor={i => i.id} renderItem={({item}) => (
        <View style={styles.item}><Text style={styles.itemName}>{item.name}</Text><Text style={styles.itemVal}>******</Text></View>
      )} ListEmptyComponent={<Text style={{color:colors.textDim, textAlign:'center', marginTop:40}}>Empty</Text>} />
      <TouchableOpacity style={styles.addBtn} onPress={() => setShowAdd(true)}><Text style={styles.btnText}>+ Add</Text></TouchableOpacity>
      <Modal visible={showAdd} transparent>
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <TextInput placeholder="Name" value={newItem.name} onChangeText={t => setNewItem({...newItem, name:t})} style={styles.input} />
            <TextInput placeholder="Value" value={newItem.value} onChangeText={t => setNewItem({...newItem, value:t})} style={styles.input} />
            <TouchableOpacity onPress={addItem} style={styles.primaryBtn}><Text style={styles.btnText}>Save</Text></TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, backgroundColor:colors.bg, padding:20},
  lockIcon: {fontSize:40, textAlign:'center', marginTop:60, marginBottom:20, color:'#fff'},
  heading: {fontSize:24, fontWeight:'bold', color:'#fff', marginBottom:20},
  input: {backgroundColor:colors.surface, borderRadius:8, padding:15, color:'#fff', marginBottom:15, borderWidth:1, borderColor:colors.border},
  primaryBtn: {backgroundColor:colors.primary, padding:15, borderRadius:8, alignItems:'center'},
  btnText: {color:'#fff', fontWeight:'600'},
  item: {flexDirection:'row', justifyContent:'space-between', backgroundColor:colors.surface, padding:15, borderRadius:8, marginBottom:8, borderWidth:1, borderColor:colors.border},
  itemName: {color:'#fff', fontWeight:'600'},
  itemVal: {color:colors.textDim},
  addBtn: {backgroundColor:colors.accent, padding:15, borderRadius:8, alignItems:'center', marginTop:10},
  modal: {flex:1, justifyContent:'center', backgroundColor:'rgba(0,0,0,0.7)', padding:20},
  modalContent: {backgroundColor:colors.surface, borderRadius:12, padding:20},
});
