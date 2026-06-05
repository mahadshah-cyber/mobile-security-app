import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { colors } from '../styles/theme';
import { saveEncrypted, loadEncrypted, KEYS } from '../services/secureStorage';

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => { if (unlocked) loadNotes(); }, [unlocked]);
  const loadNotes = async () => { const d = await loadEncrypted(KEYS.NOTES, 'default'); if (d) setNotes(d); };

  if (!unlocked) {
    return (
      <View style={styles.container}>
        <Text style={styles.lockIcon}>Locked</Text>
        <TouchableOpacity style={styles.primaryBtn} onPress={() => setUnlocked(true)}>
          <Text style={styles.btnText}>Unlock</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Encrypted Notes</Text>
      <FlatList data={notes} keyExtractor={n => n.id} renderItem={({item}) => (
        <View style={styles.note}><Text style={styles.noteTitle}>{item.title}</Text><Text style={styles.notePreview}>{item.content?.substring(0,80)}...</Text></View>
      )} ListEmptyComponent={<Text style={{color:colors.textDim, textAlign:'center', marginTop:40}}>No notes</Text>} />
      <TouchableOpacity style={styles.addBtn}><Text style={styles.btnText}>+ New Note</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, backgroundColor:colors.bg, padding:20},
  lockIcon: {fontSize:40, textAlign:'center', marginTop:60, color:'#fff'},
  heading: {fontSize:24, fontWeight:'bold', color:'#fff', marginBottom:20},
  primaryBtn: {backgroundColor:colors.primary, padding:15, borderRadius:8, alignItems:'center', marginTop:20},
  btnText: {color:'#fff', fontWeight:'600'},
  note: {backgroundColor:colors.surface, padding:15, borderRadius:8, marginBottom:8, borderWidth:1, borderColor:colors.border},
  noteTitle: {color:'#fff', fontWeight:'600', fontSize:16},
  notePreview: {color:colors.textDim, fontSize:12, marginTop:4},
  addBtn: {backgroundColor:colors.accent, padding:15, borderRadius:8, alignItems:'center', marginTop:10},
});
