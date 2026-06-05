import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../styles/theme';
import { runSecurityScan } from '../services/securityScan';

export default function SecurityScanScreen() {
  const [scanning, setScanning] = useState(false);
  const [results, setResults] = useState(null);

  const startScan = async () => {
    setScanning(true); setResults(null);
    const r = await runSecurityScan();
    setResults(r); setScanning(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Security Scan</Text>
      <TouchableOpacity style={styles.scanBtn} onPress={startScan} disabled={scanning}>
        <Text style={styles.btnText}>{scanning ? 'Scanning...' : 'Start Scan'}</Text>
      </TouchableOpacity>
      {results && (
        <>
          <View style={styles.scoreCard}>
            <Text style={styles.scoreNum}>{results.score}%</Text>
            <Text style={styles.scoreLabel}>Score</Text>
          </View>
          {results.results.map((c,i) => (
            <View key={i} style={[styles.check, {borderLeftColor: c.status === 'pass' ? colors.success : colors.danger}]}>
              <Text style={styles.checkName}>{c.name}</Text>
              <Text style={{color: c.status === 'pass' ? colors.success : colors.danger}}>{c.status === 'pass' ? 'Pass' : 'Fail'}</Text>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, backgroundColor:colors.bg, padding:20},
  heading: {fontSize:24, fontWeight:'bold', color:'#fff', marginBottom:20},
  scanBtn: {backgroundColor:colors.primary, padding:18, borderRadius:12, alignItems:'center'},
  btnText: {color:'#fff', fontWeight:'700', fontSize:16},
  scoreCard: {backgroundColor:colors.surface, borderRadius:12, padding:20, alignItems:'center', marginTop:20, borderWidth:1, borderColor:colors.border},
  scoreNum: {fontSize:40, fontWeight:'bold', color:colors.success},
  scoreLabel: {color:colors.textDim, fontSize:12, textTransform:'uppercase'},
  check: {backgroundColor:colors.surface, padding:15, borderRadius:8, marginTop:10, borderLeftWidth:4, borderWidth:1, borderColor:colors.border},
  checkName: {color:'#fff', fontWeight:'600'},
});
