// Exact target-divisor monoid coefficient ring from half-depth profiles.
// Node.js no deps. Same six fixed cap/normalized controls + signed nonlinear.
// T2,a2 encode twice the exact rational count map.
"use strict";
const Q=32,mod=37;
function mul(a,b){let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&Q)a^=mod;}return r;}
function pow(a,n){let r=1;while(n){if(n&1)r=mul(r,a);a=mul(a,a);n>>=1;}return r;}
for(let a=1;a<Q;a++)if(mul(a,pow(a,Q-2))!==1)throw Error("field");
function det(X){let n=X.length,A=X.map(r=>r.slice()),d=1;for(let j=0;j<n;j++){let p=j;while(p<n&&!A[p][j])p++;if(p===n)return 0;[A[p],A[j]]=[A[j],A[p]];d=mul(d,A[j][j]);let inv=pow(A[j][j],Q-2);for(let k=j+1;k<n;k++){let f=mul(A[k][j],inv);for(let h=j;h<n;h++)A[k][h]^=mul(f,A[j][h]);}}return d;}
function* comb(k,start=0,P=[]){if(P.length===k){yield P.slice();return;}for(let i=start;i<=6-(k-P.length);i++){P.push(i);yield*comb(k,i+1,P);P.pop();}}
const edges=[[[0,1],[1,2]],[[2,3],[3,4]],[[4,5],[5,6]],[[0,3],[1,4]],[[2,4],[3,5]],[[0,2],[1,6]]];
const controls=[
 {name:"disjoint basis rows",B:[[1,1,0,0,1,0],[0,0,1,1,0,1]],T2:[[2,0],[0,2],[2,2],[2,0]],a2:[0,0,0,0],cap:[1,2,2,1],seedId:0,prune:true},
 {name:"signed rational recovery",B:[[1,1,0,0,1,0],[0,1,1,0,1,1],[0,1,0,0,1,0]],T2:[[2,0,0],[0,2,0],[0,0,2],[2,2,-2],[0,2,-2]],a2:[0,0,0,0,0],cap:[1,2,1,2,1],seedId:1,prune:true},
 {name:"rank zero",B:[],T2:[],a2:[],cap:[],seedId:2,prune:true},
 {name:"fractional half-sum",B:[[1,1,0,1,0,0],[1,0,1,1,0,0],[0,1,1,0,0,0]],T2:[[2,0,0],[0,2,0],[0,0,2],[1,1,1]],a2:[0,0,0,0],cap:[2,2,1,2],seedId:3,prune:true},
 {name:"weighted",B:[[2,1,3,0,1,2],[0,2,1,3,0,1]],T2:[[2,0],[0,2],[2,2]],a2:[0,0,0],cap:[3,4,5],seedId:4,prune:true},
 {name:"cardinality-normalized disjoint",B:[[1,1,0,0,1,0]],T2:[[2],[-2],[0],[2]],a2:[0,2,2,0],cap:[1,2,2,1],seedId:0,prune:true},
 {name:"signed nonlinear exact profile",B:[[-2,1,0,2,-1,0],[1,-1,2,0,-2,1]],T2:[[2,0],[0,2]],a2:[0,0],accept2:s=>s[0]+s[1]===0&&s[0]*s[0]+2*s[1]*s[1]<=16,seedId:6,prune:false}
];
function addkey(a,b){return a.map((x,i)=>x+b[i]);}
function subkey(a,b){return a.map((x,i)=>x-b[i]);}
function divisorRing(B,T2,a2,cap,k,accept2,prune){
 const n=2*k,gens=Array.from({length:6},(_,i)=>[1,...B.map(row=>row[i])]);
 function count2(s){return T2.map((row,j)=>a2[j]*s[0]+row.reduce((v,x,i)=>v+x*s[i+1],0));}
 const acc=accept2?s=>accept2(count2(s)):s=>count2(s).every((x,j)=>x%2===0&&x>=0&&x<=2*cap[j]);
 const bound=s=>!prune||count2(s).every((x,j)=>x%2===0&&x>=0&&x<=4*cap[j]);
 if(prune&&gens.some(g=>count2(g).some(x=>x<0||x%2)))throw Error("unsafe cap prune");
 const zero=[0,...B.map(()=>0)],P=[new Map([[zero.join(),zero]])];
 for(let j=1;j<=k;j++){
   const M=new Map();for(const p of P[j-1].values())for(const g of gens){const s=addkey(p,g);if(bound(s))M.set(s.join(),s);}
   P.push(M);
 }
 const targets=[...P[k].values()].filter(acc).map(s=>s.map(x=>2*x)),basisMap=new Map();
 for(const t of targets){
   for(let j=0;j<=k;j++)for(const p of P[j].values()){
     const q=subkey(t,p);let okay=false;
     for(const x of P[k].values())if(P[k-j].has(subkey(q,x).join())){okay=true;break;}
     if(okay)basisMap.set(p.join(),p);
   }
   for(let j=0;j<k;j++)for(const q of P[j].values()){
     const p=subkey(t,q);let okay=false;
     for(const x of P[k].values())if(P[k-j].has(subkey(p,x).join())){okay=true;break;}
     if(okay)basisMap.set(p.join(),p);
   }
 }
 const basis=[...basisMap.values()].sort((x,y)=>x[0]-y[0]),map=new Map(basis.map((p,i)=>[p.join(),i]));
 if(targets.length&&basis[0].join()!==zero.join())throw Error("identity missing");
 function add(A,B){const C=new Map(A);for(const[i,x]of B){const y=(C.get(i)||0)^x;if(y)C.set(i,y);else C.delete(i);}return C;}
 function times(A,B){const C=new Map();for(const[i,x]of A)for(const[j,y]of B){const h=map.get(addkey(basis[i],basis[j]).join());if(h===undefined)continue;const v=(C.get(h)||0)^mul(x,y);if(v)C.set(h,v);else C.delete(h);}return C;}
 const one=new Map([[0,1]]),zeroR=new Map();
 function mon(i,x){const j=map.get(gens[i].join());return j===undefined||!x?new Map():new Map([[j,x]]);}
 function unitInv(P){if(P.get(0)!==1||[...P.keys()].some(i=>i!==0&&basis[i][0]===0))throw Error("nonunit pivot");const R=add(one,P);let out=one,p=one;for(let j=1;j<=n;j++){p=times(p,R);out=add(out,p);}const chk=times(P,out);if(chk.size!==1||chk.get(0)!==1)throw Error("inverse");return out;}
 return{targets,basis,map,half:P.reduce((x,s)=>x+s.size,0),acc,add,times,one,zero:zeroR,mon,unitInv};
}
class UF{constructor(n){this.p=Array.from({length:n},(_,i)=>i)}f(x){while(x!==this.p[x]){this.p[x]=this.p[this.p[x]];x=this.p[x]}return x;}u(a,b){a=this.f(a);b=this.f(b);if(a===b)return false;this.p[b]=a;return true;}}
function ind(S){const u=new UF(7);for(const i of S)for(const e of edges[i])if(!u.u(...e))return false;return true;}
const out=[];
for(const {name,B,T2,a2,cap,seedId,accept2,prune} of controls){
 const counts=[];
 for(let k=0;k<=3;k++){
   let seed=(123456789+104729*seedId+1009*k)>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed&31;}
   const P=Array.from({length:2*k},()=>Array.from({length:7},rand)),t=Array.from({length:6},rand),U=edges.map(pair=>pair.map(([x,y])=>P.map(row=>row[x]^row[y]))),N=2*k,R=divisorRing(B,T2,a2,cap,k,accept2,prune);
   let D=new Map();
   if(R.targets.length){
     const A=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?R.one:R.zero));
     for(let i=0;i<6;i++){const[u,v]=U[i];for(let aa=0;aa<N;aa++)for(let b=0;b<N;b++){const val=mul(t[i],mul(u[aa],v[b])^mul(v[aa],u[b]));A[aa][b]=R.add(A[aa][b],R.mon(i,val));}}
     D=R.one;for(let j=0;j<N;j++){const p=A[j][j],ip=R.unitInv(p);D=R.times(D,p);for(let aa=j+1;aa<N;aa++){const f=R.times(A[aa][j],ip);for(let b=j+1;b<N;b++)A[aa][b]=R.add(A[aa][b],R.times(f,A[j][b]));}}
   }
   const profiles=R.targets.map(s=>s.map(x=>x/2)),direct=new Map(profiles.map(s=>[s.join(),0]));let actualFeasible=0;
   for(const S of comb(k)){
     const M=Array.from({length:N},(_,aa)=>S.flatMap(i=>[U[i][0][aa],U[i][1][aa]]));
     let v=det(M);for(const i of S)v=mul(v,t[i]);const s=[k,...B.map(row=>S.reduce((a,i)=>a+row[i],0))];
     if(R.acc(s)&&ind(S))actualFeasible++;if(direct.has(s.join()))direct.set(s.join(),direct.get(s.join())^v);
   }
   let mismatch=0,nonzero=0;for(const s of profiles){
     const ix=R.map.get(s.map(x=>2*x).join());if(ix===undefined)throw Error("missing target");
     const v=pow(D.get(ix)||0,16);if(v!==direct.get(s.join()))mismatch++;if(v)nonzero++;
   }
   if(Boolean(nonzero)!==Boolean(actualFeasible))throw Error("fixed-control decision mismatch");
   counts.push({k,halfStates:R.half,divisorStates:R.basis.length,profiles:profiles.length,actualFeasible,nonzero,yes:nonzero>0,mismatch});
 }
 out.push({name,counts});
}
console.log(JSON.stringify(out,null,2));
if(out.flatMap(x=>x.counts).reduce((a,x)=>a+x.profiles,0)!==71||out.flatMap(x=>x.counts).some(x=>x.mismatch))throw Error("unexpected exact control");
