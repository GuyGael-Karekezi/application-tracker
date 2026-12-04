import {readFile} from 'node:fs/promises';
import {safeUrl} from '../site/core.js';
import {pathToFileURL} from 'node:url';
export function validate(data){
  if(data.schemaVersion!==1||!Array.isArray(data.opportunities)||!data.opportunities.length||!Number.isFinite(Date.parse(data.generatedAt)))throw Error('Invalid dataset metadata or empty dataset');
  const allowed=['id','category','organization','title','track','location','workType','deadline','deadlineNotes','pay','sourceStatus','lastChecked','applicationUrl','sourceUrl'];
  const seen=new Set();
  for(const r of data.opportunities){
    for(const key of Object.keys(r))if(!allowed.includes(key))throw Error(`Unexpected / private field: ${key}`);
    if(!/^[IR]\d{3,}$/.test(r.id)||seen.has(r.id))throw Error(`Invalid or duplicate stable ID: ${r.id}`);seen.add(r.id);
    if(!['Industry','Research'].includes(r.category)||!r.title||!r.organization||!r.sourceStatus)throw Error(`Missing required field: ${r.id}`);
    if(!['Remote','Hybrid','On-site','Not stated'].includes(r.workType))throw Error(`Invalid work arrangement: ${r.id}`);
    for(const key of ['deadline','lastChecked'])if(r[key]!==null&&(!/^\d{4}-\d{2}-\d{2}$/.test(r[key])||new Date(r[key]+'T12:00:00Z').toISOString().slice(0,10)!==r[key]))throw Error(`Invalid date: ${r.id}/${key}`);
    for(const key of ['applicationUrl','sourceUrl'])if(r[key]&&safeUrl(r[key])!==r[key])throw Error(`Unsafe or tracked URL: ${r.id}/${key}`);
    if(r.workType==='Remote'&&(/excluded|eligibility unverified/i.test(r.sourceStatus)||!/rwanda|africa|global|worldwide/i.test(r.location)))throw Error(`Unconfirmed remote eligibility: ${r.id}`);
  }
  return data.opportunities.length;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const n=validate(JSON.parse(await readFile(new URL('../site/data/opportunities.json',import.meta.url),'utf8')));console.log(`Validated ${n} public opportunities.`);}
