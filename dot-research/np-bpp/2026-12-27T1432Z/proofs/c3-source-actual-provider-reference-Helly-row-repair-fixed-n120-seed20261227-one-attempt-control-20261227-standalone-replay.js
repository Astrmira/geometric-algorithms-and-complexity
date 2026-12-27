// Predeclared exact same raw n120 fixture; K20 / node cap300000. NodeJS standalone.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const rawPath=process.argv[2]||path.join(__dirname,'c3-source-actual-same-sign-conflict-color-matching-global-pair-propagation-fixed-n120-seed20261227-control-20261227-raw-source.json');
const raw=JSON.parse(fs.readFileSync(rawPath,'utf8'));
const hash=crypto.createHash('sha256').update(JSON.stringify(raw.rows)).digest('hex');if(hash!=='17654e8f23178bd16045f0d122e07f723a9d73d5ccf3128034e1ef296ea6f906')throw Error('fixed raw hash mismatch');
const run=(rows=>{
"use strict";
const n=120,m=200,K=20,CAP=300000;if(rows.length!==m)throw Error("fixed raw");
const vOf=l=>l>>1,sOf=l=>l&1;
const ref=rows.map(r=>{const i=r.findIndex(l=>sOf(l)===1);return i<0?0:i});
const sel=ref.slice(),changed=new Uint8Array(m);
let nodes=0,maxDepth=0,cutoff=false,answer=null;
const firstNeg=new Int16Array(n),firstPos=new Int16Array(n);
function visit(depth){
 if(cutoff||answer)return;
 if(nodes>=CAP){cutoff=true;return}
 nodes++;maxDepth=Math.max(maxDepth,depth);
 firstNeg.fill(-1);firstPos.fill(-1);
 for(let r=0;r<m;r++){const lit=rows[r][sel[r]],v=vOf(lit);const a=sOf(lit)?firstPos:firstNeg;if(a[v]<0)a[v]=r}
 let v0=-1;for(let v=0;v<n;v++)if(firstNeg[v]>=0&&firstPos[v]>=0){v0=v;break}
 if(v0<0){
   const w=Array.from({length:n},(_,v)=>firstNeg[v]>=0?0:1);
   const bad=rows.map((r,i)=>r.some(l=>w[vOf(l)]===sOf(l))?-1:i).filter(i=>i>=0);
   if(bad.length)throw Error("physical backfill");
   const diff=Array.from({length:m},(_,r)=>r).filter(r=>sel[r]!==ref[r]);
   if(diff.length!==depth)throw Error("depth");
   answer={w,selected:sel.slice(),changedRows:diff.map(r=>({r,old:rows[r][ref[r]],new:rows[r][sel[r]]})),changedCount:depth,rootDistanceFromMajority:w.filter(x=>!x).length,actualUnsatisfied:bad.length};
   return;
 }
 if(depth===K)return;
 const pair=[firstNeg[v0],firstPos[v0]].sort((a,b)=>a-b);
 for(const r of pair){if(changed[r])continue;const old=sel[r];changed[r]=1;
   for(let j=0;j<3;j++){if(j===old)continue;sel[r]=j;visit(depth+1);if(answer||cutoff)break}
   sel[r]=old;changed[r]=0;if(answer||cutoff)break;
 }
}
const referenceBad=rows.filter(r=>r.every(l=>sOf(l)===0)).length;
visit(0);
return {n,m,K,CAP,policy:"raw first majority-true literal else first; smallest conflicting root, earliest row each sign, ascending row branches, raw alternative order, no repeat",referenceBad,reference:ref,nodes,maxDepth,cutoff,status:answer?"YES":(cutoff?"UNKNOWN_CAP":"UNKNOWN_BOUNDED_K"),answer};
});
const result=run(raw.rows);result.rawRowsSha256=hash;console.log(JSON.stringify(result,null,2));
