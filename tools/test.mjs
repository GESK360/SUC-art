import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {cfg,read,write} from './catalog.mjs';
const root=path.resolve('.temp');
fs.mkdirSync(root,{recursive:true});
const cwd=fs.mkdtempSync(path.join(root,'studio-test-'));
const run=(file,...args)=>execFileSync(process.execPath,[path.resolve('tools/'+file+'.mjs'),...args],{cwd,stdio:['ignore','pipe','pipe'],encoding:'utf8'});
const cli=(...args)=>run('studio',...args);
async function mockPortrait(out){
 const svg=Buffer.from('<svg width="480" height="850" xmlns="http://www.w3.org/2000/svg"><circle cx="240" cy="180" r="90" fill="#5e6ad2"/><rect x="160" y="270" width="160" height="460" rx="40" fill="#7c87e8"/></svg>');
 await sharp(svg).png().toFile(out);
}
async function mockBust(color){
 const svg=Buffer.from(`<svg width="320" height="320" xmlns="http://www.w3.org/2000/svg"><circle cx="160" cy="115" r="70" fill="${color}"/><rect x="132" y="170" width="56" height="100" fill="${color}"/><path d="M68 320 C68 215 252 215 252 320 Z" fill="${color}"/></svg>`);
 return sharp(svg).png().toBuffer();
}
try{
 write(cwd+'/design.json',{...cfg,episodes:[]});
 fs.mkdirSync(cwd+'/tools');
 fs.copyFileSync('tools/gallery.html',cwd+'/tools/gallery.html');
 const hero='sora',name='小空';
 const bust=await mockBust('#6c5ce7');
 for(const look of ['rain','summer']){
  const folder=cwd+'/characters/'+hero+'/'+look;
  cli('new',hero,look,name,look==='rain'?'雨衣':'夏装','自定义');
  const r=read(folder+'/recipe.json');
  if(look==='summer'){r.layout='3x2+3x2';r.size=1024;r.emotions[3]='期待'}
  write(folder+'/recipe.json',r);
  cli('prompts',hero,look);
  await mockPortrait(cwd+'/approved.png');
  run('collect',hero,look,'portrait','approved.png');
  assert(fs.statSync(folder+'/refs/upper.png').size>0);
  if(look==='rain'){
   const layers=[];
   for(let j=0;j<12;j++)layers.push({input:bust,left:(j%4)*340+10,top:Math.floor(j/4)*340+10});
   await sharp({create:{width:1360,height:1020,channels:4,background:'#00000000'}}).composite(layers).png().toFile(cwd+'/atlas.png');
   assert.throws(()=>run('collect',hero,look,'portrait',cwd+'/atlas.png'),/已有不同图片/);
  }else for(const key of ['A','B']){
   const layers=[];
   for(let j=0;j<6;j++)layers.push({input:bust,left:(j%3)*340+10,top:Math.floor(j/3)*340+10});
   await sharp({create:{width:1020,height:680,channels:4,background:'#00000000'}}).composite(layers).png().toFile(cwd+'/'+key+'.png');
  }
  run('collect',hero,look,'expressions',...(look==='rain'?['atlas.png']:['A.png','B.png']));
  const p=read(folder+'/output.json');
  assert.equal(p.items.length,12);
  assert.equal(p.items[3].expression,r.emotions[3]);
  assert.equal(p.role,name);
 }
 console.log(run('verify'));
 const bad=cwd+'/characters/sora/summer/B.png';
 await sharp({create:{width:1020,height:680,channels:4,background:'#00000000'}}).png().toFile(bad);
 assert.throws(()=>cli('make',hero,'summer'),/第 1 格主体异常/);
 assert.throws(()=>cli('new','..','bad','X','bad'),/角色编号/);
 console.log('独立测试通过，覆盖新角色、两套服装、两种排版、空格报错和路径校验');
}finally{
 if(path.dirname(cwd)===root&&path.basename(cwd).startsWith('studio-test-')){
  const remove=dir=>{
   for(const f of fs.readdirSync(dir,{withFileTypes:true})){
    const full=path.join(dir,f.name);
    if(f.isDirectory()&&!f.isSymbolicLink())remove(full);else fs.unlinkSync(full);
   }
   fs.rmdirSync(dir);
  };
  remove(cwd);
 }
}
