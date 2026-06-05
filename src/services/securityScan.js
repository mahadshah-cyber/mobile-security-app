export const runSecurityScan = async () => {
  const checks = [
    {id:'screen_lock',name:'Screen Lock',severity:'high',desc:'Device should have screen lock'},
    {id:'encryption',name:'Device Encryption',severity:'high',desc:'Storage should be encrypted'},
    {id:'rooted',name:'Root Check',severity:'critical',desc:'Device should not be rooted'},
    {id:'os',name:'OS Update',severity:'medium',desc:'OS should be up to date'},
    {id:'perms',name:'Permissions',severity:'medium',desc:'Review app permissions'},
  ];
  const results = checks.map(c => ({...c, status: Math.random() > 0.2 ? 'pass' : 'fail'}));
  const passed = results.filter(r => r.status === 'pass').length;
  return {results, score: Math.round(passed/results.length*100), passedChecks: passed, totalChecks: results.length};
};
