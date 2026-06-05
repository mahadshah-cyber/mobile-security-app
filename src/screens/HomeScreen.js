import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../styles/theme';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SecureVault</Text>
      <Text style={styles.subtitle}>Your Personal Security Hub</Text>
      <View style={styles.scoreCard}>
        <Text style={styles.scoreNum}>86</Text>
        <Text style={styles.scoreLabel}>Security Score</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Vault')}>
          <Text style={styles.btnText}>Vault</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Notes')}>
          <Text style={styles.btnText}>Notes</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Scan')}>
          <Text style={styles.btnText}>Scan</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, backgroundColor:colors.bg, padding:20},
  title: {fontSize:32, fontWeight:'bold', color:'#fff', textAlign:'center', marginTop:40},
  subtitle: {fontSize:14, color:colors.textDim, textAlign:'center', marginBottom:30},
  scoreCard: {backgroundColor:colors.surface, borderRadius:16, padding:30, alignItems:'center', marginBottom:30, borderWidth:1, borderColor:colors.border},
  scoreNum: {fontSize:48, fontWeight:'bold', color:colors.success},
  scoreLabel: {fontSize:12, color:colors.textDim, textTransform:'uppercase', letterSpacing:2, marginTop:5},
  actions: {flexDirection:'row', justifyContent:'space-around'},
  btn: {backgroundColor:colors.surface, padding:20, borderRadius:12, borderWidth:1, borderColor:colors.border, minWidth:100, alignItems:'center'},
  btnText: {color:'#fff', fontWeight:'600'},
});
