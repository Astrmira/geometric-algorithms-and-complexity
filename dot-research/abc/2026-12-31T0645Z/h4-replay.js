const fs=require("fs"),S=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));

const n=16,L=Array.from({length:n},(_,i)=>i),mask=F=>F.reduce((s,i)=>s|(1<<i),0);
function* C(A,k,start=0,p=[]){if(!k){yield p;return;}for(let i=start;i<=A.length-k;i++)yield* C(A,k-1,i+1,[...p,A[i]]);}
const Fs=[...C(L,4)],Ks=[...C(L,5)],Ts=[...C(L,3)],FM=new Map(Fs.map((F,i)=>[mask(F),i])),KM=new Map(Ks.map((F,i)=>[mask(F),i])),TM=new Map(Ts.map((F,i)=>[mask(F),i])),KC=Ks.map(F=>[...C(F,4)].map(S=>[FM.get(mask(S)),F.find(i=>!S.includes(i))])),FT=Fs.map(F=>L.filter(x=>!F.includes(x)).map(y=>[KM.get(mask([...F,y])),y,((F.filter(x=>x>y).length)&1)?-1:1])),to5=Ts.map(T=>[...C(L.filter(i=>!T.includes(i)),2)].map(S=>KM.get(mask([...T,...S]))));
const d3=([a,b,c])=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
function d4([a,b,c,d]){const m=(i,j)=>a[i]*b[j]-a[j]*b[i],z=(i,j)=>c[i]*d[j]-c[j]*d[i];return m(0,1)*z(2,3)-m(0,2)*z(1,3)+m(0,3)*z(1,2)+m(1,2)*z(0,3)-m(1,3)*z(0,2)+m(2,3)*z(0,1);}
const dist2=(a,b)=>a.reduce((s,x,i)=>s+(x-b[i])**2,0);
function dX(P,F,kind){let a=P[F[0]];const B=F.slice(1).map(i=>{const x=P[i].map((v,j)=>v-a[j]);if(kind===4)x.push(x.reduce((s,v)=>s+v*v,0));return x;});return kind===4?d4(B):d3(B);}
const sign=x=>x>0?1:x<0?-1:0;
function contributions(fi,inside){if(inside.length>3)return [];return [...C(Fs[fi],3-inside.length)].map(q=>TM.get(mask([...inside,...q])));}
function inventory(P){const A=Fs.map(F=>sign(dX(P,F,3))),Q=Ks.map(F=>sign(dX(P,F,4))),I=Fs.map((F,i)=>FT[i].filter(([ki,y,s])=>A[i]*Q[ki]*s<0).map(x=>x[1])),contr=I.map((z,i)=>contributions(i,z)),cnt=Ts.map(()=>0);for(const a of contr)for(const t of a)cnt[t]++;const H=Ks.map(()=>0);for(const [t,v] of cnt.entries())if(v)for(const k of to5[t])H[k]++;let holes=H.filter(x=>!x).length,b3=cnt.filter(x=>x).length;return{A,Q,I,contr,cnt,H,holes,b3};}
function evaluateFlip(inv,ki){const d=new Map;for(const [fi,y] of KC[ki]){const I=inv.I[fi];for(const t of inv.contr[fi])d.set(t,(d.get(t)||0)-1);const J=I.includes(y)?I.filter(i=>i!==y):[...I,y];for(const t of contributions(fi,J))d.set(t,(d.get(t)||0)+1);}
 const gained=[],lost=[];for(const [ti,v] of d){const old=inv.cnt[ti],New=old+v;if(old===0&&New>0)gained.push(ti);else if(old>0&&New===0)lost.push(ti);}
 let h=inv.holes;const diff=new Map;for(const t of gained)for(const k of to5[t])diff.set(k,(diff.get(k)||0)+1);for(const t of lost)for(const k of to5[t])diff.set(k,(diff.get(k)||0)-1);for(const [k,v] of diff){const old=inv.H[k];if(old===0&&v>0)h--;else if(old>0&&old+v===0)h++;}
 return {ki,h,gained,lost,b3:inv.b3+gained.length-lost.length};
}
const getPoints=S=>S.P.map(x=>x.map(y=>Number(y)/1e10));

function fromSigns(A,Q){const I=Fs.map((F,i)=>FT[i].filter(([ki,y,s])=>A[i]*Q[ki]*s<0).map(x=>x[1])),contr=I.map((z,i)=>contributions(i,z)),cnt=Ts.map(()=>0);for(const a of contr)for(const t of a)cnt[t]++;const H=Ks.map(()=>0);for(const [t,v] of cnt.entries())if(v)for(const k of to5[t])H[k]++;return {A,Q,I,contr,cnt,H,holes:H.filter(x=>!x).length,b3:cnt.filter(x=>x).length};}
function flipped(I,R){const A=I.A.slice(),Q=I.Q.slice();for(const i of R)if(i<Ks.length)Q[i]*=-1;else A[i-Ks.length]*=-1;return fromSigns(A,Q);}

const N=n+1, ALL=L.concat(n),B=Ks.concat(Fs.map(F=>[...F,n])),BM=new Map(B.map((F,i)=>[mask(F),i])),m=B.length,relCount=680680,rel=new Int32Array(relCount*6),edgesPer=660,adj=new Int32Array(m*edgesPer),deg=new Int32Array(m),bad=new Int32Array(m);
let at=0;for(const S of C(ALL,3)){const U=ALL.filter(i=>!S.includes(i)),s=mask(S);for(const [a,b,c,d] of C(U,4)){
 const ids=[[a,b],[c,d],[a,c],[b,d],[a,d],[b,c]].map(T=>BM.get(s|mask(T)));
 for(let j=0;j<6;j++){rel[at*6+j]=ids[j];adj[ids[j]*edgesPer+deg[ids[j]]++]=at;}at++;
}}
if(at!==relCount||deg.some(x=>x!==edgesPer))throw Error("relation counts "+at+" "+deg[0]);
function exactInventory(P0){const P=P0.map(x=>x.map(BigInt));function det(F,kind){const a=P[F[0]],D=F.slice(1).map(i=>{const x=P[i].map((v,j)=>v-a[j]);if(kind===4)x.push(x.reduce((s,v)=>s+v*v,0n));return x;});const v=kind===4?d4(D):d3(D);return v>0n?1:v<0n?-1:0;}const A=Fs.map(F=>det(F,3)),Q=Ks.map(K=>det(K,4));if(A.includes(0)||Q.includes(0))throw Error("degenerate");return fromSigns(A,Q);}
function checkFinal(I,R){const original=[...I.Q,...I.A],A=new Set(R),rs=new Set;for(const k of R)for(let i=0;i<edgesPer;i++)rs.add(adj[k*edgesPer+i]);const s=k=>original[k]*(A.has(k)?-1:1);for(const r of rs){const j=r*6,x=s(rel[j])*s(rel[j+1]),y=-s(rel[j+2])*s(rel[j+3]),z=s(rel[j+4])*s(rel[j+5]);if(x===y&&y===z)return false;}return true;}

function targetRepair(I,budget){
 const original=Int8Array.from([...I.Q,...I.A]),signs=Int8Array.from(original),invalid=new Set,mark=new Uint8Array(m),fixed=new Uint8Array(m),flips=[];
 const totals={targets:0,branches:0,initialCandidates:0,rejectedPacking:0,rejectedNoChoice:0,rejectedBudget:0,solutions:0},sol=[],hist={},seen=new Set,scoreHist={},expanded=new Set,improved=[],allValid=[],circuitMask=Array.from({length:Fs.length},(_,fi)=>[Ks.length+fi,...FT[fi].map(x=>x[0])]);
 function badrel(r){const j=r*6,x=signs[rel[j]]*signs[rel[j+1]],y=-signs[rel[j+2]]*signs[rel[j+3]],z=signs[rel[j+4]]*signs[rel[j+5]];return x===y&&y===z;}
 function toggle(v){signs[v]*=-1;for(let t=0,base=v*edgesPer;t<edgesPer;t++){const r=adj[base+t];if(badrel(r))invalid.add(r);else invalid.delete(r);}}
 function add(v){mark[v]=1;flips.push(v);toggle(v);}
 function remove(v){toggle(v);mark[v]=0;flips.pop();}
 function possible(r){const j=r*6,A=[];for(let i=0;i<6;i++){const v=rel[j+i];if(!mark[v]&&!fixed[v])A.push(v);}return A;}
 
 function key(R){return R.slice().sort((a,b)=>a-b).join(",");}
 function record(R){const k=key(R);if(seen.has(k))return null;seen.add(k);const J=flipped(I,R);scoreHist[J.holes]=(scoreHist[J.holes]||0)+1;allValid.push({R:[...R],h:J.holes,b:J.b3});if(J.holes<I.holes)improved.push({R:[...R],h:J.holes,b:J.b3,sets:R.map(i=>B[i])});return J;}
 function finish(left){const R=[...flips],k=key(R);if(expanded.has(k))return;expanded.add(k);totals.solutions++;const J=record(R)||flipped(I,R);if(R.length<2)throw Error("single useful gain unexpected");
 }
 function dfs(left){
  totals.branches++;
  if(!invalid.size){finish(left);return;}
  if(!left){totals.rejectedBudget++;return null;}
  let min=null;const disjoint=new Set;let pack=0;
  // Any violating relation requires at least one unselected change among its six bases.
  for(const r of invalid){const A=possible(r);if(!A.length){totals.rejectedNoChoice++;return null;}if(min===null||A.length<min.length)min=A;
   if(!A.some(v=>disjoint.has(v))){for(const v of A)disjoint.add(v);pack++;if(pack>left){totals.rejectedPacking++;return null;}}
  }
  for(const v of min){add(v);dfs(left-1);remove(v);}return;
 }
 const U=[...new Set(I.H.flatMap((h,i)=>!h?[...C(Ks[i],3)].map(T=>TM.get(mask(T))):[]))];
 outer:for(const ti of U){totals.targets++;const T=Ts[ti];for(let fi=0;fi<Fs.length;fi++){const F=Fs[fi],old=I.I[fi],z=L.filter(i=>!F.includes(i)),w=z.filter(i=>old.includes(i)!==T.includes(i));for(const a of [0,1]){
  const W=a?z.filter(i=>!w.includes(i)):w,R=[...(a?[Ks.length+fi]:[]),...W.map(y=>KM.get(mask([...F,y])))];if(R.length>budget)continue;
  totals.initialCandidates++;hist[R.length]=(hist[R.length]||0)+1;
  for(const v of circuitMask[fi])fixed[v]=1;
  for(const v of R)add(v);
  dfs(budget-R.length);
  while(flips.length)remove(flips.at(-1));
  for(const v of circuitMask[fi])fixed[v]=0;
  if(invalid.size)throw Error("undo invalid");
  
 }}}
 return {budget,totals,hist,scoreHist,improved,allValid,expanded:[...expanded]};
}

function scoreSupport(I,R){
 const touched=new Map;
 for(const k of R){if(k<Ks.length){for(const [fi,y] of KC[k])touched.set(fi,(touched.get(fi)||0)^(1<<y));}
 else{const fi=k-Ks.length,maskOutside=mask(L.filter(y=>!Fs[fi].includes(y)));touched.set(fi,(touched.get(fi)||0)^maskOutside);}}
 const d=new Map;
 for(const [fi,x] of touched){const J=L.filter(y=>(mask(I.I[fi])^x)&(1<<y));for(const ti of I.contr[fi])d.set(ti,(d.get(ti)||0)-1);for(const ti of contributions(fi,J))d.set(ti,(d.get(ti)||0)+1);}
 let h=I.holes,b=I.b3,useful=false;const diff=new Map;
 for(const [ti,v] of d){const old=I.cnt[ti],now=old+v;if(!old&&now){b++;for(const k of to5[ti]){diff.set(k,(diff.get(k)||0)+1);if(!I.H[k])useful=true;}}
 else if(old&&!now){b--;for(const k of to5[ti])diff.set(k,(diff.get(k)||0)-1);}}
 for(const [k,v] of diff){if(!I.H[k]&&v>0)h--;else if(I.H[k]&&I.H[k]+v===0)h++;}
 return {h,b,useful};
}
function gpState(J){
 const Z=Int8Array.from([...J.Q,...J.A]),bad1=new Int32Array(m);
 const P=Array.from({length:m},()=>null);
 function minority(r,w){const j=r*6,x=Z[rel[j]]*Z[rel[j+1]],y=-Z[rel[j+2]]*Z[rel[j+3]],z=Z[rel[j+4]]*Z[rel[j+5]];if(x===y&&y===z)throw Error("not GP");const f=x===y?j+4:x===z?j+2:j;bad1[rel[f]]+=w;bad1[rel[f+1]]+=w;return f;}
 for(let r=0;r<at;r++){const f=minority(r,1),j=r*6,V=Array.from(rel.slice(j,j+6));for(const v of [rel[f],rel[f+1]]){const Q=V.filter(w=>w!==v);P[v]=P[v]===null?Q:P[v].filter(w=>Q.includes(w));}}
 function flip(v){if(bad1[v])throw Error("invalid single mutation");const j=v*edgesPer;for(let t=0;t<edgesPer;t++)minority(adj[j+t],-1);Z[v]*=-1;for(let t=0;t<edgesPer;t++)minority(adj[j+t],1);}
 return{bad:bad1,flip,P};
}
function fullExtendFast(I,roots,budget){
 const key=R=>R.slice().sort((a,b)=>a-b).join(","),seen=new Set,improved=[],hist={},usefulHist={},records=[],counts={roots:0,legalSingle:0,legalDoublePath:0,nonseqCandidates:0,nonseqValid:0,distinct:0,independentScoreChecks:0};
 function record(R){const k=key(R);if(seen.has(k))return;seen.add(k);const {h,b,useful}=scoreSupport(I,R);counts.distinct++;hist[h]=(hist[h]||0)+1;if(useful)usefulHist[h]=(usefulHist[h]||0)+1;
  if(h<I.holes||counts.distinct%127===0){const J=flipped(I,R);if(J.holes!==h||J.b3!==b||!checkFinal(I,R))throw Error("independent direct replay mismatch");counts.independentScoreChecks++;}
  if(h<I.holes)improved.push({R:[...R],h,b,sets:R.map(i=>B[i])});records.push({R:[...R],h,b,useful});
 }
 for(const R0 of roots){counts.roots++;const J=flipped(I,R0);record(R0);if(R0.length===budget)continue;
  const S=gpState(J),baseSet=new Set(R0),d1=[];for(let v=0;v<m;v++)if(!S.bad[v]&&!baseSet.has(v))d1.push(v);
  for(const v of d1){record([...R0,v]);counts.legalSingle++;if(R0.length+1===budget)continue;
   S.flip(v);for(let w=0;w<m;w++)if(!S.bad[w]&&v!==w&&!baseSet.has(w)){record([...R0,v,w]);counts.legalDoublePath++;}S.flip(v);
  }
  if(R0.length+2===budget)for(let v=0;v<m;v++)if(S.P[v]!==null&&!baseSet.has(v)){for(const w of S.P[v])if(w>v&&S.P[w]!==null&&!baseSet.has(w)&&S.P[w].includes(v)){counts.nonseqCandidates++;const R=[...R0,v,w];if(!checkFinal(I,R))continue;counts.nonseqValid++;record(R);}}
  if(typeof notify!=="undefined")notify({root:counts.roots,distinct:counts.distinct,improved:improved.length});
 }
 return {budget,counts,hist,usefulHist,improved,records};
}

const I=exactInventory(S.P);if(I.holes!==13||I.b3!==209)throw Error("seed trace counts");const A4=targetRepair(I,4),B4=fullExtendFast(I,A4.expanded.map(x=>x.split(",").map(Number)),4);console.log(JSON.stringify({terminal:A4,complete:B4},null,2));