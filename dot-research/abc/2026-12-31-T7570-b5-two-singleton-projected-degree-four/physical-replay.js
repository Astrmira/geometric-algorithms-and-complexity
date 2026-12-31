'use strict';
// Deterministic exact planar rotation and row-bank replay. No dependencies; node replay.js.
const ck=(v,s)=>{if(!v)throw Error(s||'assert')};
function make(K,leaf) {
 let r=4,pairs=[],clauses=[],terms=[],F=[],mods=[],mode=[],idx=new Map();
 const pair=(x,X)=>{ck(!idx.has(x)&&!idx.has(X));idx.set(x,[pairs.length,1]);idx.set(X,[pairs.length,0]);pairs.push([x,X])};
 const has=(f,p,q)=>f.includes(p)&&f.includes(q);
 function cut(f,p,q,path) {
   ck(F.includes(f)&&p!==q&&has(f,p,q));let i=f.indexOf(p),j=f.indexOf(q),a=[],b=[];
   for(let z=i;;z=(z+1)%f.length){a.push(f[z]);if(z===j)break}
   for(let z=j;;z=(z+1)%f.length){b.push(f[z]);if(z===i)break}
   a.push(...[...path].reverse());b.push(...path);F.splice(F.indexOf(f),1,a,b);return [a,b];}
 function bridge(f,p,q,X,Y) {
   let l=cut(f,p,q,[X]);let b=cut(l[0],p,q,[Y]);let mid=b.find(h=>has(h,X,Y));ck(mid&&mid.length===4);
   clauses.push([p,X],[q,X],[p,Y],[q,Y]);return mid;
 }
 function endmod(f,P,pre){
   let [p,q]=P, x=pre+'x',X=pre+'X',y=pre+'y',Y=pre+'Y';pair(x,X);pair(y,Y);let g=bridge(f,p,q,X,Y);
   let a=cut(g,X,Y,[x]);let b=cut(a[0],X,Y,[y]);let h=b.find(z=>has(z,x,y));ck(h);
   cut(h,x,y,[]);terms.push([x,y],[x,Y],[X,y]);
 }

 pair('d0','D0');pair('d1','D1');const U=['d0','D0','d1','D1'];F.push([U[0],U[1],U[2]],[U[0],U[3],U[1]],[U[0],U[2],U[3]],[U[1],U[3],U[2]]);
 let selected=[];
 function replaceEdge(p,q,X,Y){
   let h=F.find(f=>f.some((v,i)=>v===p&&f[(i+1)%f.length]===q)),g=F.find(f=>f.some((v,i)=>v===q&&f[(i+1)%f.length]===p));ck(h&&g&&h!==g);
   h.splice(h.indexOf(p)+1,0,X);g.splice(g.indexOf(q)+1,0,Y);let mid=[q,X,p,Y];F.push(mid);clauses.push([p,X],[q,X],[p,Y],[q,Y]);return mid;
 }
 for(let i=0;i<4;i++){
   let p=i&1?'d0':'D0',q=i&2?'d1':'D1',m=K[i]-1,pre='k'+i+'_',a=[],A=[],b=pre+'b',B=pre+'B',v=[];
   for(let j=0;j<m;j++){a.push(pre+'a'+j);A.push(pre+'A'+j);pair(a[j],A[j]);v.push(a[j],A[j])}
   pair(b,B);v.push(b,B);for(let j=1;j<m;j++){clauses.push([A[j-1],a[j]]);terms.push([a[j],A[j-1]])}
   terms.push([a[0],B],[b,A[m-1]]);
   let neg=[A[m-1],B],pos=[a[0],b],h=replaceEdge(p,q,...neg),u=neg[0],w=neg[1],ii=v.indexOf(u),jj=v.indexOf(w),pa=[],pb=[];
   for(let z=(ii+1)%v.length;z!==jj;z=(z+1)%v.length)pa.push(v[z]);
   for(let z=(jj+1)%v.length;z!==ii;z=(z+1)%v.length)pb.push(v[z]);pb.reverse();
   let fa=cut(h,u,w,pa);let fb=cut(fa[0],u,w,pb),op=fb.find(f=>f.length===v.length&&v.every(t=>f.includes(t)));ck(op);mods.push({m,a,A,b,B,neg,pos,inside:op});
 }
 if(leaf)for(let i=0;i<4;i++)endmod(mods[i].inside,mods[i].pos,'L'+i);
 const ce=new Set(clauses.map(x=>[...x].sort().join('|')));
 for(let i=0;i<terms.length;i++){
   let [p,q]=terms[i],z='o'+i;
   if(ce.has([p,q].sort().join('|'))){let h=F.find(f=>f.some((t,j)=>t===p&&f[(j+1)%f.length]===q));ck(h);cut(h,p,q,[z]);}
   else {let hits=0;for(let f of F){for(let j=0;j<f.length;j++){let x=f[j],y=f[(j+1)%f.length];if(x===p&&y===q||x===q&&y===p){f.splice(j+1,0,z);hits++;break}}}ck(hits===2)}
 }
 let edges=new Set(),rot=new Map();
 function ed(p,q){let k=[p,q].sort().join('|');ck(!edges.has(k),'duplicate edge');edges.add(k);}
 for(let [p,q]of [...pairs,...clauses])ed(p,q);
 for(let i=0;i<terms.length;i++)for(let p of terms[i])ed(p,'o'+i);
 for(let f of F)for(let i=0;i<f.length;i++){let p=f[(i+f.length-1)%f.length],v=f[i],q=f[(i+1)%f.length];ck(edges.has([v,q].sort().join('|')));if(!rot.has(v))rot.set(v,new Map());let m=rot.get(v);ck(!m.has(p));m.set(p,q)}
 let darts=0;for(let [v,m]of rot){let p=m.keys().next().value,q=p,seen=new Set;do{ck(m.has(q)&&!seen.has(q));seen.add(q);q=m.get(q)}while(q!==p);ck(seen.size===m.size,'link');darts+=m.size}
 let visits=new Set(),nf=0;for(let [p,m]of rot)for(let q of m.keys()){let start=p+'>'+q;if(visits.has(start))continue;let x=p,y=q;do{let k=x+'>'+y;ck(!visits.has(k));visits.add(k);let z=rot.get(y).get(x);ck(z!==undefined);x=y;y=z}while(x+'>'+y!==start);nf++}
 ck(nf===F.length&&darts===2*edges.size&&rot.size-edges.size+nf===2,'euler');

 const t=pairs.length,n=terms.length;ck(n===t+(leaf?2:-2));let seen=new Set,counts=Array(n).fill(0),holeRows=new Set;
 function legalRow(bits,wantHole){
  let on=p=>{let [j,b]=idx.get(p);return bits[j]===b};ck(clauses.every(([p,q])=>on(p)||on(q)),'legal');
  let z=terms.flatMap((w,i)=>w.every(on)?[i]:[]);ck(z.length===(wantHole?0:1),'old count');for(let i of z)counts[i]++;
  let enc=bits.join('');ck(!seen.has(enc));seen.add(enc);if(wantHole)holeRows.add(enc);
 }
 for(let z=0;z<4;z++)for(let j=0;j<K[z];j++)for(let b=0;b<2;b++){
   let chosen=[z&1,z>>1],uniform0=j===0&&!b,uniform1=j===K[z]-1&&b;
   for(let i=0;i<4;i++)chosen.push(...Array.from({length:K[i]-1},(_,l)=>+(i===z&&l>=K[i]-1-j)),+(i===z&&b));
   for(let k=0;k<(leaf&&uniform1?4:1);k++){
      let bits=chosen.slice();if(leaf)for(let i=0;i<4;i++)bits.push(+(i===z&&Boolean(k&1)),+(i===z&&Boolean(k&2)));
      legalRow(bits,k===0&&(uniform0||uniform1));
   }
 }
 ck(seen.size===2*K.reduce((a,b)=>a+b,0)+(leaf?12:0)&&holeRows.size===8&&counts.every(c=>c>0),'rows');
 const rows=[...seen],supports=new Set;
 for(let i=0;i<t;i++){let s=rows.map(z=>z[i]).join(''),co=s.replace(/[01]/g,x=>x==='1'?'0':'1');ck(s.includes('0')&&s.includes('1')&&!supports.has(s)&&!supports.has(co));supports.add(s)}
 // Recover actual uncovered macro bank by support quotient, verify split into two singleton classes,
 // four tight classes, and projected edges exactly a 4-star, each leaf only one singleton assignment.
 let uncovered=[...holeRows],groups={};for(let i=0;i<t;i++){let s=uncovered.map(z=>z[i]).join(''),co=s.replace(/[01]/g,x=>x==='1'?'0':'1');if(!s.includes('0')||!s.includes('1'))continue;let key=s<co?s:co;(groups[key]??=[]).push(i)}
 let cg=Object.values(groups);ck(cg.length===6&&cg.filter(v=>v.length===1).length===2&&cg.filter(v=>v.length>1).map(v=>v.length).join(',')===K.join(','));
 let P=[...new Set(uncovered.map(row=>cg.filter(v=>v.length>1).map(v=>row[v[0]]).join('')))];ck(P.length===5&&P.includes('0000')&&P.filter(z=>z.split('').filter(x=>x==='1').length===1).length===4);
 let brute=0;
 if(t<=20){
   let test=clauses.map(c=>{let [[i,b],[j,d]]=c.map(p=>idx.get(p));return [(1<<i)|(1<<j),((1-b)<<i)|((1-d)<<j)]});
   for(let mask=0;mask<2**t;mask++){let ok=true;for(let [m,z]of test)if((mask&m)===z){ok=false;break}if(ok){brute++;let bs=Array.from({length:t},(_,i)=>mask>>i&1).join('');ck(seen.has(bs))}}
   ck(brute===seen.size);
 }
 return {K,leaf,t,n,rows:seen.size,holes:holeRows.size,brute,darts:2*edges.size,V:rot.size,E:edges.size,F:nf};
}
function run(){
 let K=[];for(let a=2;a<=4;a++)for(let b=2;b<=4;b++)for(let c=2;c<=4;c++)for(let d=2;d<=4;d++)K.push([a,b,c,d]);
 K.push([2,6,21,33],[2,5,17,32],[10,12,15,17],[64,128,32,8],[30,40,50,60]);
 let S=K.flatMap(k=>[false,true].map(v=>make(k,v))),sum=k=>S.reduce((s,p)=>s+p[k],0);
 return {stocks:S.length,sharp:S.filter(s=>s.leaf).length,brute:S.filter(s=>s.brute).length,bruteAccepted:sum('brute'),acceptedRows:sum('rows'),darts:sum('darts'),maxT:Math.max(...S.map(s=>s.t)),samples:S.filter((_,i)=>i<2||i>=S.length-4)};
}
console.log(JSON.stringify(run()));