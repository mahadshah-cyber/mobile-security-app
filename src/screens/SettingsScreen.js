import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, TextInput } from 'react-native';
import { colors } from '../styles/theme';

export default function SettingsScreen() {
  const [autoLock, setAutoLock] = useState(true);
  const [pin, setPin] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Settings</Text>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security</Text>
        <View style={styles.row}><Text>Auto-Lock</Text><Switch value={autoLock} onValueChange={setAutoLock} /></View>
        <View style={styles.row}><Text>Biometric Auth</Text><Switch value={false} /></View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Vault PIN</Text>
        <TextInput style={styles.input} placeholder="Set PIN" placeholderTextColor="#555" secureTextEntry value={pin} onChangeText={setPin} />
        <TouchableOpacity style={styles.btn}><Text style={styles.btnText}>Save PIN</Text></TouchableOpacity>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={{color:colors.textDim, fontSize:12}}>SecureVault v1.0.0</Text>
        <Text style={{color:colors.textDim, fontSize:12}}>AES-256 Encrypted</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, backgroundColor:colors.bg, padding:20},
  heading: {fontSize:24, fontWeight:'bold', color:'#fff', marginBottom:20},
  section: {backgroundColor:colors.surface, borderRadius:12, padding:15, marginBottom:15, borderWidth:1, borderColor:colors.border},
  sectionTitle: {color:'#fff', fontWeight:'600', marginBottom:10},
  row: {flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:10},
  input: {backgroundColor:colors.bg, borderRadius:8, padding:12, color:'#fff', marginBottom:10, borderWidth:1, borderColor:colors.border},
  btn: {backgroundColor:colors.primary, padding:12, borderRadius:8, alignItems:'center'},
  btnText: {color:'#fff', fontWeight:'600'},
});
