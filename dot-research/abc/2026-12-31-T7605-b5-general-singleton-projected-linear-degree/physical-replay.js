'use strict';
// Deterministic exact planar rotation and row-bank replay. No dependencies; node replay.js.
const ck=(v,s)=>{if(!v)throw Error(s||'assert')};
function make(K,leaf) {
 let r=K.length,pairs=[],clauses=[],terms=[],F=[],mods=[],mode=[],idx=new Map();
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

 ck(r>=2);const k=r-1,S=[],s=[];for(let i=0;i<k;i++){s.push('d'+i);S.push('D'+i);pair(s[i],S[i]);if(i)clauses.push([s[i-1],S[i]])}
 let chain=[];for(let i=0;i<k;i++)chain.push(S[i],s[i]);let BASE=[chain.concat(chain.slice(1,-1).reverse())];F=BASE;
 function insertEdge(module,p,q){
   let exterior=module.find(f=>f.some((v,i)=>v===q&&f[(i+1)%f.length]===p));ck(exterior);
   let i0=exterior.indexOf(p),path=[];for(let i=(i0+1)%exterior.length;exterior[i]!==q;i=(i+1)%exterior.length)path.push(exterior[i]);
   let host=BASE.find(f=>f.some((v,i)=>v===p&&f[(i+1)%f.length]===q));ck(host);let j=host.findIndex((v,i)=>v===p&&host[(i+1)%host.length]===q);
   host.splice(j+1,0,...path);BASE.push(...module.filter(f=>f!==exterior));
 }
 function insertVertex(module,p){
   let exterior=module.find(f=>f.includes(p));ck(exterior);let i=exterior.indexOf(p),path=[];for(let z=1;z<=exterior.length;z++)path.push(exterior[(i+z)%exterior.length]);
   let host=BASE.find(f=>f.includes(p));ck(host);host.splice(host.indexOf(p)+1,0,...path);BASE.push(...module.filter(f=>f!==exterior));
 }
 for(let i=0;i<r;i++){
   let m=K[i]-1,pre='k'+i+'_',a=[],A=[],b=pre+'b',B=pre+'B',v=[];
   for(let j=0;j<m;j++){a.push(pre+'a'+j);A.push(pre+'A'+j);pair(a[j],A[j]);v.push(a[j],A[j])}
   pair(b,B);v.push(b,B);for(let j=1;j<m;j++){clauses.push([A[j-1],a[j]]);terms.push([a[j],A[j-1]])}
   terms.push([a[0],B],[b,A[m-1]]);
   let [X,Y]=[A[m-1],B],pos=[a[0],b],op;
   if(i===0||i===r-1){
     let p=i===0?S[0]:s[k-1];F=[v,[...v].reverse()];cut(F[1],X,Y,[p]);clauses.push([p,X],[p,Y]);op=v;
     if(leaf)endmod(op,pos,'L'+i);insertVertex(F,p);
   }else{
     let p=s[i-1],q=S[i];F=[[p,q,X],[q,p,Y],[p,X,q,Y]];clauses.push([p,X],[p,Y],[q,X],[q,Y]);
     let h=F[2],ii=v.indexOf(X),jj=v.indexOf(Y),pa=[],pb=[];
     for(let z=(ii+1)%v.length;z!==jj;z=(z+1)%v.length)pa.push(v[z]);for(let z=(jj+1)%v.length;z!==ii;z=(z+1)%v.length)pb.push(v[z]);pb.reverse();
     let fa=cut(h,X,Y,pa);let fb=cut(fa[0],X,Y,pb);op=fb.find(f=>f.length===v.length&&v.every(t=>f.includes(t)));ck(op);
     if(leaf)endmod(op,pos,'L'+i);insertEdge(F,p,q);
   }
 }
 // NOTE leaf pairs interleave class pairs when built. Encode all actual row bits by name-to-index.
 F=BASE;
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

 const t=pairs.length,n=terms.length;ck(n===t+(leaf?1:-k));let seen=new Set,counts=Array(n).fill(0),holeRows=new Set;
 function legalRow(bits,wantHole){
  let on=p=>{let [j,b]=idx.get(p);return bits[j]===b};ck(clauses.every(([p,q])=>on(p)||on(q)),'legal');
  let z=terms.flatMap((w,i)=>w.every(on)?[i]:[]);ck(z.length===(wantHole?0:1),'old count');for(let i of z)counts[i]++;
  let enc=bits.join('');ck(!seen.has(enc));seen.add(enc);if(wantHole)holeRows.add(enc);
 }
 for(let z=0;z<r;z++)for(let j=0;j<K[z];j++)for(let b=0;b<2;b++){
   let chosen=Array(t).fill(0),set=(p,v)=>{let [i,sign]=idx.get(p);ck(sign===1);chosen[i]=v};
   for(let i=0;i<k;i++)set(s[i],+(i<z));let uniform0=j===0&&!b,uniform1=j===K[z]-1&&b;
   for(let h=0;h<K[z]-1;h++)set('k'+z+'_a'+h,+(h>=K[z]-1-j));set('k'+z+'_b',b);
   for(let q=0;q<(leaf&&uniform1?4:1);q++){
      if(leaf){set('L'+z+'x',+(Boolean(q&1)));set('L'+z+'y',+(Boolean(q&2)))}
      legalRow(chosen,q===0&&(uniform0||uniform1));
   }
 }
 ck(seen.size===2*K.reduce((a,b)=>a+b,0)+(leaf?3*r:0)&&holeRows.size===2*r&&counts.every(c=>c>0),'rows');
 const rows=[...seen],supports=new Set;
 for(let i=0;i<t;i++){let s=rows.map(z=>z[i]).join(''),co=s.replace(/[01]/g,x=>x==='1'?'0':'1');ck(s.includes('0')&&s.includes('1')&&!supports.has(s)&&!supports.has(co));supports.add(s)}
 let uncovered=[...holeRows],groups={};for(let i=0;i<t;i++){let s=uncovered.map(z=>z[i]).join(''),co=s.replace(/[01]/g,x=>x==='1'?'0':'1');if(!s.includes('0')||!s.includes('1'))continue;let key=s<co?s:co;(groups[key]??=[]).push(i)}
 let cg=Object.values(groups);ck(cg.length===k+r&&cg.filter(v=>v.length===1).length===k&&cg.filter(v=>v.length>1).map(v=>v.length).join(',')===K.join(','));
 let P=[...new Set(uncovered.map(row=>cg.filter(v=>v.length>1).map(v=>row[v[0]]).join('')))];ck(P.length===r+1&&P.includes('0'.repeat(r))&&P.filter(z=>z.split('').filter(x=>x==='1').length===1).length===r);
 let brute=0;
 if(t<=18){
   let test=clauses.map(c=>{let [[i,b],[j,d]]=c.map(p=>idx.get(p));return [(1<<i)|(1<<j),((1-b)<<i)|((1-d)<<j)]});
   for(let mask=0;mask<2**t;mask++){let ok=true;for(let [m,z]of test)if((mask&m)===z){ok=false;break}if(ok){brute++;let bs=Array.from({length:t},(_,i)=>mask>>i&1).join('');ck(seen.has(bs))}}
   ck(brute===seen.size);
 }
 return {k,leaf,t,n,rows:seen.size,holes:holeRows.size,degree:r,brute,darts:2*edges.size,V:rot.size,E:edges.size,F:nf};
}
function run(){
 let K=[];for(let r=2;r<=4;r++){let gen=a=>{if(a.length===r)K.push(a);else for(let k=2;k<=4;k++)gen([...a,k])};gen([])}
 for(let r of [5,7,10,17,24,33,48,65,100]){K.push(Array(r).fill(2),Array.from({length:r},(_,i)=>2+(i*i+3*i)%7));}
 let S=K.flatMap(k=>[false,true].map(v=>make(k,v))),sum=k=>S.reduce((s,p)=>s+p[k],0);
 return {stocks:S.length,brute:S.filter(s=>s.brute).length,bruteAccepted:sum('brute'),acceptedRows:sum('rows'),darts:sum('darts'),maxT:Math.max(...S.map(s=>s.t)),samples:S.filter((_,i)=>i<2||i>=S.length-4)};
}
console.log(JSON.stringify(run()));