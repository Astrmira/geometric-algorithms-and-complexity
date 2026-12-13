const fs=require('fs'),crypto=require('crypto');
const root=__dirname+'/../';
const read=(path,hash)=>{
 const b=fs.readFileSync(root+path);
 const h=crypto.createHash('sha256').update(b).digest('hex');
 if(h!==hash)throw Error('unexpected source '+path);
 return b.toString();
};
const base=read('c7-all-324-endpoint/verify.cjs','bd56dd20735d6bba7b9bcf5e373aa0872fbfc099512672f35205dfcedddfbfba');
const audit=read('c7-516-exact-layout/all-fast.cjs','6fa32656e3022a7b48c0b276bc41528eb3ecb0a37645c49437df46150f9c3a3e');
const changed=base.replace('if(M.size!==135',`
 const move=[0n,8n,0n,8n,0n,8n];
 let moved=0;
 for(let k=0;k<27;k++){
   const p=M.get(54+k), right=p[2]===D;
   const s=move[right?3+u[k][2]:u[k][0]];
   if(s){p[2]+=s*(D/E)*(right?1n:-1n);moved++;}
 }
 if(moved!==15) throw Error('unexpected moved count '+moved);
 if(M.size!==135`);
if(changed===base)throw Error('no patch');
eval(changed+'\n'+audit);
