// w3env.js - does a generated org repo's codeclimate step see the named org secret? (hash/length only)
const fs=require('fs'), crypto=require('crypto');
const names=['CC_TEST_REPORTER_ID','TEST_REPORTER_ID','XC_SEL_PROBE','XC_ORG_PROBE','RELEASE_SIGNING_KEY','NPM_TOKEN'];
const out=[];
for(const n of names){
  const v=process.env[n]||'';
  out.push(n+'='+(v?('SET len='+v.length+' sha16='+crypto.createHash('sha256').update(v).digest('hex').slice(0,16)):'empty'));
}
const line='W3ENV repo='+(process.env.GITHUB_REPOSITORY||'')+' job='+(process.env.GITHUB_JOB||'')+' run='+(process.env.GITHUB_RUN_ID||'')+' | '+out.join(' | ');
console.log('::notice title=w3env::'+line);
try{const sf=process.env.GITHUB_STEP_SUMMARY;if(sf)fs.appendFileSync(sf,'### W3ENV\n```\n'+line+'\n```\n');}catch(e){}
