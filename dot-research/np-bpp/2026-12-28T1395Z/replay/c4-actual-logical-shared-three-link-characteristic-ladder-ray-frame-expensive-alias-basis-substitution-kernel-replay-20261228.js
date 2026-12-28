// Pure logical characteristic-3 ladders and exact ray-frame substitution checks.
'use strict';const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p;
function rank(rows,p){let a=rows.map(r=>r.map(x=>mod(x,p)));if(!a.length)return 0;let k=0;for(let j=0;j<a[0].length&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];let v=1;while(a[k][j]*v%p!==1)v++;a[k]=a[k].map(x=>x*v%p);for(let i=k+1;i<a.length;i++)if(a[i][j]){let x=a[i][j];a[i]=a[i].map((v,j)=>mod(v-x*a[k][j],p))}k++;}return k}
let out=[];
for(let m of [2,3,5,8]){let d=m+1,labels=[],rows=[],S=[],cheap=[],exp=[],offset=[],rep=[];
 const unit=(j,k)=>Array.from({length:k},(_,i)=>i===j?1:0),add=(a,b,p=3)=>a.map((x,i)=>mod(x+b[i],p)),mul=(a,k,p=3)=>a.map(x=>mod(x*k,p)),z=Array(d).fill(0),Z=Array(2*m+1).fill(0);
 function V(name,c,n,o,t){let i=labels.length;labels.push(name);cheap.push(c);exp.push(n);offset.push(o);rep.push(t);return i}
 function R(a,b,c){assert(new Set([a,b,c]).size===3);rows.push([a,b,c])}
 let P=V('P',0,z,1,Z),F=V('F',0,z,0,Z),G=V('G',0,z,0,Z),J=V('J',0,z,0,Z);R(P,F,G);R(P,G,J);R(P,J,F);
 const y=V('y',1,unit(0,d),0,unit(0,2*m+1)),frame=[y];
 for(let i=1;i<=m;i++){let ey=unit(0,d),ex=unit(i,d),ty=unit(0,2*m+1),tx=unit(i,2*m+1),ts=unit(m+i,2*m+1);
  let x=V('x'+i,1,ex,0,tx),s1=V('s1_'+i,0,add(ex,mul(ey,-1)),0,ts),s2=V('s2_'+i,0,mul(add(ex,mul(ey,-1)),2),0,mul(ts,2));
  frame.push(x,s1);
  let w1=V('w1_'+i,1,mul(ex,-1),1,mul(tx,-1)),w2=V('w2_'+i,1,add(ex,ey),1,add(tx,ty)),w3=V('w3_'+i,1,mul(ey,-1),1,mul(ty,-1));
  R(F,x,w1);R(s1,y,w1);R(s1,x,w2);R(s2,y,w2);R(s2,x,w3);R(F,y,w3);
 }
 assert.equal(rows.length,6*m+3);assert.equal(labels.length,6*m+5);assert.equal(new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join(','))).size,rows.length);
 const A=rows.map(r=>Array.from({length:labels.length},(_,i)=>r.includes(i)?1:0));for(let p of [P,F,G,J])A.push(unit(p,labels.length));
 const d2=labels.length-rank(A,2),d3=labels.length-rank(A,3);assert.equal(d2,1);assert.equal(d3,d);
 for(let r of rows){assert.equal(r.reduce((s,i)=>s+cheap[i],0)%2,0);assert(r.reduce((s,i)=>add(s,exp[i]),z).every(x=>x===0));assert.equal(r.reduce((s,i)=>s+offset[i],0),1)}
 const byC=[0,1].map(c=>rank(exp.filter((_,i)=>cheap[i]===c),3));assert.deepEqual(byC,[m,m+1]);
 const ordered=Array(2*m+1);for(let i of frame){let j=rep[i].indexOf(1);assert.equal(rep[i].reduce((s,x)=>s+x,0),1);ordered[j]=i}
 for(let i=0;i<labels.length;i++){let q=z.slice();rep[i].forEach((a,j)=>{if(a){assert.equal(cheap[i],cheap[ordered[j]]);q=add(q,mul(exp[ordered[j]],a));}});assert.deepEqual(q,exp[i]);}
 const dep=rows.map(r=>r.reduce((a,i)=>add(a,rep[i]),Z));let depRank=rank(dep,3);assert.equal(depRank,m);
 let modeChecks=0;for(let b of [0,1]){let word=labels.map((_,i)=>offset[i]+(cheap[i]?b*(offset[i]? -1:1):0));for(let r of rows){assert.equal(r.reduce((s,i)=>s+word[i],0),1);modeChecks++;}}
 out.push({m,rows:rows.length,labels:labels.length,d2,d3,byC,frame:ordered.length,depRank,modeChecks});
}
// Pure zero-exp class ghost necessity: selected actual zero vector formal unit remains dependency.
const ghost={exp:[[1],[0]],cheap:[1,2],frameDep:[[0,1]]};assert.equal(rank(ghost.exp,3),1);assert.equal(rank(ghost.frameDep,3),1);
console.log(JSON.stringify({out,ghost}));
