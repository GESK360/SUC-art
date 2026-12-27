import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const script=html.split('<script>')[1].split('</script>')[0];
new vm.Script(script);
const data=JSON.parse(script.split('const data=')[1].split(';\nconst {entries')[0]);
const {entries}=data;
const controls=script.slice(script.indexOf('const defaults='),script.indexOf('function sync()'));
const hasExpressions=entries.some(p=>p.items.length>0);
const hasAvatars=entries.some(p=>p.square||p.circle);
const {match,open,change,defaults}=vm.runInNewContext(controls+`
function draw(){}
({defaults,match,open(hash){location.hash=hash;read();return filtered(entries,state)},
change(k,v){change(k,v);return filtered(entries,state)}})`,{
 data,entries,hasExpressions,hasAvatars,location:{},URLSearchParams,roles:[...new Set(entries.map(p=>p.role))],
 values:(list,k)=>list.map(p=>p[k])
});
assert.equal(defaults.view,hasExpressions?'pair':'portraits');
const seasons=['春季','夏季','秋季','冬季'];
const collection=seasons.flatMap(theme=>entries.filter(p=>p.theme===theme));
for(const p of entries){
 assert.equal(match(p,{theme:'@seasons'}),seasons.includes(p.theme));
 assert.equal(match(p,{theme:'@custom'}),p.dir.startsWith('characters/')&&(!p.number||p.number==='00')&&p.theme!=='原版'&&!seasons.includes(p.theme));
 const baseQuery={role:p.role,theme:p.theme,outfit:p.outfit,emotion:''};
 assert(match(p,baseQuery));
 assert(!match(p,{...baseQuery,role:p.role+'!'}));
 for(const f of p.items){
  const query={role:p.role,theme:p.theme,outfit:p.outfit,emotion:f.expression};
  assert(match(p,query));
  assert(!match(p,{...query,role:p.role+'!'}));
 }
}
for(const theme of ['@seasons',...seasons])assert(html.includes('data-season="'+theme+'"'));
assert.deepEqual(open(''),entries.filter(p=>!defaults.outfit||p.outfit===defaults.outfit));
for(const p of entries){
 open('');
 assert.deepEqual(change('role',p.role),entries.filter(f=>f.role===p.role&&(!defaults.outfit||f.outfit===defaults.outfit)));
 assert.deepEqual(open('#role='+encodeURIComponent(p.role)),entries.filter(f=>f.role===p.role&&(!defaults.outfit||f.outfit===defaults.outfit)));
}
const series=entries.filter(p=>p.number&&p.number!=='00');
if(series.length){
 assert.deepEqual(new Set(open('#theme=@episodes')),new Set(series));
 for(const p of series){
  const same=series.filter(x=>x.number===p.number);
  assert.deepEqual(new Set(open('#theme=@ep-'+p.number)),new Set(same));
  assert(change('role',p.role).includes(p));
  assert(change('outfit',p.outfit).includes(p));
  assert(change('emotion',p.items[0].expression).includes(p));
 }
 const elevator=series.filter(p=>['14A','14B'].includes(p.number));
 if(elevator.length)assert.deepEqual(new Set(open('#theme=@ep-14')),new Set(elevator));
}
if(collection.length){
 const all=open('#theme=@seasons');
 assert.deepEqual(all.map(p=>p.theme),collection.map(p=>p.theme));
 assert.deepEqual(new Set(all),new Set(collection));
 for(const p of collection){
  open('');
  assert.deepEqual(change('theme','@seasons'),all);
  assert.deepEqual(change('role',p.role),all.filter(f=>f.role===p.role));
  assert.deepEqual(change('theme',p.theme),all.filter(f=>f.role===p.role&&f.theme===p.theme));
  assert(change('outfit',p.outfit).includes(p));
  if(p.items.length)assert(change('emotion',p.items[0].expression).includes(p));
  assert.deepEqual(open('#outfit=&theme='+encodeURIComponent(p.theme)),all.filter(f=>f.theme===p.theme));
 }
}
for(const id of ['episodes','episode','library','guide','viewer','prev','next','reset','home','save','cards','filters','seasons','raw','manual','docs','browse','repo','total','count','close','large','position','caption'])assert(html.includes('id="'+id+'"'),id);
console.log('已验证离线图集、默认视图、分集、四季及角色与服装的组合筛选');
