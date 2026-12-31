'use strict';
// Deterministic exact planar rotation and row-bank replay. No dependencies; node replay.js.
const ck=(v,s)=>{if(!v)throw Error(s||'assert')};
function make(K,k) { ck(k===1);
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
 for(let i=0;i<r;i++){
   let m=K[i]-1,pre='k'+i+'_',a=[],A=[],b=pre+'b',B=pre+'B',v=[];
   for(let j=0;j<m;j++){a.push(pre+'a'+j);A.push(pre+'A'+j);pair(a[j],A[j]);v.push(a[j],A[j])}
   pair(b,B);v.push(b,B);for(let j=1;j<m;j++){clauses.push([A[j-1],a[j]]);terms.push([a[j],A[j-1]])}
   terms.push([a[0],B],[b,A[m-1]]);
   let neg=[A[m-1],B],pos=[a[0],b],op;
   if(i===0){F.push(v,[...v].reverse());op=v;mods.push({m,a,A,b,B,neg,pos,inside:op,outside:F[1]})}
   else {
     let prev=mods[i-1],h=bridge(prev.inside,...prev.pos,...neg);
     let u=neg[0],w=neg[1],ii=v.indexOf(u),jj=v.indexOf(w),pa=[],pb=[];
     for(let z=(ii+1)%v.length;z!==jj;z=(z+1)%v.length)pa.push(v[z]);
     for(let z=(jj+1)%v.length;z!==ii;z=(z+1)%v.length)pb.push(v[z]);pb.reverse();
     let fa=cut(h,u,w,pa);let fb=cut(fa[0],u,w,pb);
     op=fb.find(f=>f.length===v.length&&v.every(t=>f.includes(t)));ck(op);
     mods.push({m,a,A,b,B,neg,pos,inside:op})}
 }
 const dName=j=>['d'+j,'D'+j];const free=[]; // the first one or two bits belong to connected endpoint modules
 function qend(f,P,pre,dj){
   let [p,q]=P,x=pre+'x',X=pre+'X',y=pre+'y',Y=pre+'Y';pair(x,X);pair(y,Y);let h=bridge(f,p,q,X,Y);
   let ab=cut(h,X,Y,[]);clauses.push([X,Y]);let [df,DF]=dName(dj);
   // Two parallel X-to-Y paths via x, d, y are drawn by first creating a long arm, then branching x-to-y.
   let c=cut(ab[0],X,Y,[x,df,y]);let d=cut(c[0],x,y,[DF]);let mid=d.find(z=>has(z,df,DF));ck(mid);cut(mid,df,DF,[]);
   terms.push([x,df],[x,DF],[y,df],[y,DF]);free.push([df,DF]);
 }
 if(k>0)qend(mods[0].outside,mods[0].neg,'L',0);else endmod(mods[0].outside,mods[0].neg,'L');
 if(k>1)qend(mods[r-1].inside,mods[r-1].pos,'R',1);else endmod(mods[r-1].inside,mods[r-1].pos,'R');
 for(let j=0;j<Math.min(k,2);j++)pair(...free[j]);
 for(let j=2;j<k;j++){let [d,D]=dName(j);pair(d,D);clauses.push(['LX',d]);let h=F.find(f=>f.includes('LX')),i=h.indexOf('LX');h.splice(i+1,0,d,D,d,'LX');}
 const choice=F.flatMap(h=>mods[0].neg.flatMap(p=>['d0','D0'].filter(d=>has(h,p,d)).map(d=>[h,p,d])));ck(choice.length>0);
 const [ff,anchor,ds]=choice[0];cut(ff,anchor,ds,[]);clauses.push([anchor,ds]);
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
 const kc=Math.min(k,2),t=pairs.length,n=terms.length;ck(n===t-k+2+Math.min(k,2));
 let status=new Set(),hits=Array(n).fill(0),exists=new Set(),physical=0,holes=0;
 function checkRow(bits,kind,wantHole){
    let on=p=>{let [j,b]=idx.get(p);return bits[j]===b};if(!clauses.every(([p,q])=>on(p)||on(q)))return false;
    let z=[];for(let j=0;j<n;j++)if(terms[j].every(on))z.push(j);
    ck(z.length===(wantHole?0:1),'word count '+kind);if(z.length)hits[z[0]]++;else holes++;
    let enc=bits.join('');ck(!status.has(enc),'duplicate row');status.add(enc);physical++;return true;
 }
 function classbits(i,suffix,b){return [...Array.from({length:K[i]-1},(_,j)=>+(j>=K[i]-1-suffix)),b]}
 function visit(xs,kind,prefix){
    for(let basic=0;basic<(1<<k);basic++)for(let mask=0;mask<16;mask++){let abcd=Array.from({length:4},(_,j)=>mask>>j&1), connectedD=Array.from({length:k},(_,j)=>basic>>j&1),bits=xs.concat(abcd,connectedD);let accepted=checkRow(bits,kind,kind==='U'&&mask===0);
      let want=mask===0||(kind==='U'&&((prefix===0&&mask<4&&!(k>0&&mask===3))||(prefix===r&&mask%4===0&&!(k>1&&mask===12))));if((mask&1)!==0&&k>2&&basic>>2!==(1<<(k-2))-1)want=false;let [ai,ab]=idx.get(anchor),[di,db]=idx.get(ds);want=want&&(bits[ai]===ab||bits[di]===db);ck(accepted===want,'end gate');}
 }
 for(let i=0;i<=r;i++)visit(K.flatMap((k,j)=>classbits(j,j<i?k-1:0,+(j<i))),'U',i);
 for(let i=0;i<r;i++)for(let s=0;s<K[i];s++)for(let b=0;b<2;b++){
  if(s===0&&!b||s===K[i]-1&&b)continue;
  visit(K.flatMap((k,j)=>classbits(j,j<i?k-1:j===i?s:0,j<i?1:j===i?b:0)),'partial',-1)}
 ck(holes===r+2&&hits.every(x=>x>0),'counts'); // r+1 rows in one layer, one row in the other.
 // Check original coordinate truth support remains distinct up to complement across the enumerated legal rows.
 const A=[...status];const ss=new Set;for(let i=0;i<t;i++){let s=A.map(z=>z[i]).join(''),c=s.replace(/[01]/g,z=>z==='0'?'1':'0');ck(s.includes('0')&&s.includes('1')&&!ss.has(s)&&!ss.has(c),'global support');ss.add(s);}
 let brute=0;if(t<=15){
  for(let mask=0;mask<2**t;mask++){
    let on=p=>{let [j,b]=idx.get(p);return (mask>>j&1)===b};let legal=clauses.every(([p,q])=>on(p)||on(q));
    if(legal){brute++;let bs=pairs.map((_,j)=>mask>>j&1).join('');ck(status.has(bs),'missed row')}
  }ck(brute===physical);
 }
 return {K,k,t,n,holes,physical,connectedRowsChecked:physical,brute,components:1,V:rot.size,E:edges.size,darts,forbid:[anchor,ds]};
}
function replay(){
 let K=[],seen=new Set;const add=x=>{let s=x.join(',');if(!seen.has(s)){K.push(x);seen.add(s)}};
 for(let r=1;r<=4;r++){let gen=a=>{if(a.length===r)add(a);else for(let k=2;k<=4;k++)gen([...a,k])};gen([])}
 for(let k of [5,6,7,8,9,10,11,17,32,48,64])add([k]);
 for(let r of [5,8,12,17,24,32,48,64]){add(Array(r).fill(2));add(Array.from({length:r},(_,i)=>2+(3*i+i*i)%5))}
 let S=[];for(let i=0;i<K.length;i++)for(let k of [1])S.push(make(K[i],k));let j=(k)=>S.reduce((a,b)=>a+b[k],0);return {stocks:S.length,fullBruteStocks:S.filter(v=>v.brute>0).length,totalBruteAccepted:j('brute'),connectedLegalRowsEnumerated:j('connectedRowsChecked'),allLogicalLegalRows:j('physical'),allDarts:j('darts'),oldTraces:S.reduce((v,s)=>v+s.n,0),maxT:Math.max(...S.map(s=>s.t)),maxHoles:Math.max(...S.map(s=>s.holes)),sample:S.filter((_,i)=>i===0||i===8||i===S.length-2||i===S.length-1)};
}
console.log(JSON.stringify(replay()));