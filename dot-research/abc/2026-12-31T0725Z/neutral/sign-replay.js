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
function exactInventory(P0){const P=P0.map(x=>x.map(BigInt));function det(F,kind){const a=P[F[0]],D=F.slice(1).map(i=>{const x=P[i].map((v,j)=>v-a[j]);if(kind===4)x.push(x.reduce((s,v)=>s+v*v,0n));return x;});const v=kind===4?d4(D):d3(D);return v>0n?1:v<0n?-1:0;}const A=Fs.map(F=>det(F,3)),Q=Ks.map(K=>det(K,4));if(A.includes(0)||Q.includes(0))throw Error("degenerate");return fromSigns(A,Q);}
const [I,J]=S.map(s=>exactInventory(s.P)),diff=I.Q.flatMap((v,i)=>v!==J.Q[i]?[Ks[i]]:[]),adiff=I.A.flatMap((v,i)=>v!==J.A[i]?[Fs[i]]:[]);if(JSON.stringify(diff)!==JSON.stringify([[1,2,6,9,11],[2,6,8,9,11]])||adiff.length)throw Error("wrong literal sign target");console.log(JSON.stringify({diff,adiff,stocks:[I,J].map(X=>({holes:X.holes,b3:X.b3,safeFive:X.H.flatMap((x,i)=>x?[]:[Ks[i]])})),gained:Ts.filter((_,i)=>J.cnt[i]&&!I.cnt[i]),lost:Ts.filter((_,i)=>!J.cnt[i]&&I.cnt[i])},null,2));