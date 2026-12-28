// Pure finite exact graded Hankel quotient aggregate control, Node.js.
// Eight prescribed profile systems, two exact L extensions, k=0..3.
// T2,a2 encode twice the rational grade-normal count map. No raw stock.
"use strict";
const Q=32,mod=37;
function mul(a,b){let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&Q)a^=mod;}return r;}
function pow(a,n){let r=1;while(n){if(n&1)r=mul(r,a);a=mul(a,a);n>>=1;}return r;}
for(let a=1;a<Q;a++)if(mul(a,pow(a,Q-2))!==1)throw Error("field");
function det(X){let n=X.length,A=X.map(r=>r.slice()),d=1;for(let j=0;j<n;j++){let p=j;while(p<n&&!A[p][j])p++;if(p===n)return 0;[A[p],A[j]]=[A[j],A[p]];d=mul(d,A[j][j]);let iv=pow(A[j][j],Q-2);for(let k=j+1;k<n;k++){let f=mul(A[k][j],iv);for(let h=j;h<n;h++)A[k][h]^=mul(f,A[j][h]);}}return d;}
function* comb(k,start=0,P=[]){if(P.length===k){yield P.slice();return;}for(let i=start;i<=6-(k-P.length);i++){P.push(i);yield*comb(k,i+1,P);P.pop();}}
const edges=[[[0,1],[1,2]],[[2,3],[3,4]],[[4,5],[5,6]],[[0,3],[1,4]],[[2,4],[3,5]],[[0,2],[1,6]]];
const controls=[
 {name:"disjoint basis rows",B:[[1,1,0,0,1,0],[0,0,1,1,0,1]],T2:[[2,0],[0,2],[2,2],[2,0]],a2:[0,0,0,0],cap:[1,2,2,1],seedId:0},
 {name:"signed rational recovery",B:[[1,1,0,0,1,0],[0,1,1,0,1,1],[0,1,0,0,1,0]],T2:[[2,0,0],[0,2,0],[0,0,2],[2,2,-2],[0,2,-2]],a2:[0,0,0,0,0],cap:[1,2,1,2,1],seedId:1},
 {name:"rank zero",B:[],T2:[],a2:[],cap:[],seedId:2},
 {name:"fractional half-sum",B:[[1,1,0,1,0,0],[1,0,1,1,0,0],[0,1,1,0,0,0]],T2:[[2,0,0],[0,2,0],[0,0,2],[1,1,1]],a2:[0,0,0,0],cap:[2,2,1,2],seedId:3},
 {name:"weighted nonnegative",B:[[2,1,3,0,1,2],[0,2,1,3,0,1]],T2:[[2,0],[0,2],[2,2]],a2:[0,0,0],cap:[3,4,5],seedId:4},
 {name:"cardinality-normalized disjoint",B:[[1,1,0,0,1,0]],T2:[[2],[-2],[0],[2]],a2:[0,2,2,0],cap:[1,2,2,1],seedId:0},
 {name:"signed nonlinear",B:[[-2,1,0,2,-1,0],[1,-1,2,0,-2,1]],T2:[[2,0],[0,2]],a2:[0,0],accept2:s=>s[0]+s[1]===0&&s[0]*s[0]+2*s[1]*s[1]<=16,ext2:s=>s[0]+s[1]===0&&s[0]*s[0]+2*s[1]*s[1]<=64,seedId:6},
 {name:"accept all with two nontrivial resource rows",B:[[1,1,0,0,1,0],[0,0,1,1,0,1]],T2:[[2,0],[0,2],[2,2],[2,0]],a2:[0,0,0,0],accept2:s=>true,ext2:s=>true,seedId:2}
];
function addkey(a,b){return a.map((x,i)=>x+b[i]);}
function inverse(rows,n){const R=rows.slice(),I=Array.from({length:n},(_,i)=>1n<<BigInt(i));for(let j=0;j<n;j++){const bit=1n<<BigInt(j);let p=j;while(p<n&&!(R[p]&bit))p++;if(p===n)throw Error("singular basis");[R[j],R[p]]=[R[p],R[j]];[I[j],I[p]]=[I[p],I[j]];for(let i=0;i<n;i++)if(i!==j&&(R[i]&bit)){R[i]^=R[j];I[i]^=I[j];}}return I;}
function algebra(B,T2,a2,cap,k,accept2,ext2,mode){
 const n=2*k,gens=Array.from({length:6},(_,i)=>[1,...B.map(row=>row[i])]),zero=[0,...B.map(()=>0)];
 function count2(s){return T2.map((row,j)=>a2[j]*s[0]+row.reduce((v,x,i)=>v+x*s[i+1],0));}
 const acc=accept2?s=>accept2(count2(s)):s=>count2(s).every((x,j)=>x%2===0&&x>=0&&x<=2*cap[j]);
 const extacc=ext2?s=>ext2(count2(s)):s=>count2(s).every((x,j)=>x%2===0&&x>=0&&x<=4*cap[j]);
 const P=[new Map([[zero.join(),zero]])];
 for(let j=1;j<=k;j++){const M=new Map();for(const p of P[j-1].values())for(const g of gens){const s=addkey(p,g);M.set(s.join(),s);}P.push(M);}
 const target=new Set([...P[k].values()].filter(acc).map(p=>p.map(x=>2*x).join()));
 function L(s){if(s[0]!==n)return 0;return mode==="target"?Number(target.has(s.join())):Number(extacc(s));}
 for(const p of P[k].values())if(L(p.map(x=>2*x))!==Number(acc(p)))throw Error("invalid extension");
 for(let j=k+1;j<=n;j++){const M=new Map();for(const p of P[k].values())for(const q of P[j-k].values()){const s=addkey(p,q);M.set(s.join(),s);}P.push(M);}
 const grade=[],all=[];
 for(let j=0;j<=n;j++){
   const rows=[...P[j].values()],cols=[...P[n-j].values()],pivot=new Map(),I=[],J=[];
   for(const p of rows){
     let r=0n;for(let c=0;c<cols.length;c++)if(L(addkey(p,cols[c])))r|=1n<<BigInt(c);
     for(const [jj,b] of pivot)if((r>>BigInt(jj))&1n)r^=b;
     if(!r)continue;let c=0;while(!((r>>BigInt(c))&1n))c++;pivot.set(c,r);I.push(p);J.push(cols[c]);
   }
   const M=I.map(p=>J.reduce((r,q,c)=>r|(BigInt(L(addkey(p,q)))<<BigInt(c)),0n)),inv=inverse(M,I.length),offset=all.length;
   grade.push({I,J,inv,offset});all.push(...I);
 }
 function vec(p){if(p[0]>n)return [];const {I,J,inv,offset}=grade[p[0]];let c=0n;for(let j=0;j<J.length;j++)if(L(addkey(p,J[j])))c^=inv[j];let arr=[];for(let j=0;j<I.length;j++)if((c>>BigInt(j))&1n)arr.push(offset+j);return arr;}
 const products=all.map(p=>all.map(q=>vec(addkey(p,q))));
 function add(A,B){const C=new Map(A);for(const[i,x]of B){const y=(C.get(i)||0)^x;if(y)C.set(i,y);else C.delete(i);}return C;}
 function times(A,B){const C=new Map();for(const[i,x]of A)for(const[j,y]of B){const z=mul(x,y);for(const h of products[i][j]){const v=(C.get(h)||0)^z;if(v)C.set(h,v);else C.delete(h);}}return C;}
 const one=new Map(vec(zero).map(i=>[i,1])),nullR=new Map();
 function mon(i,x){return x?new Map(vec(gens[i]).map(j=>[j,x])):new Map();}
 function unitInv(F){
   const c0=new Map([...F].filter(([i])=>all[i][0]===0));if(add(c0,one).size)throw Error("nonunit");
   const R=add(one,F);let out=one,p=one;for(let j=1;j<=n;j++){p=times(p,R);out=add(out,p);}
   if(add(times(F,out),one).size)throw Error("bad inverse");return out;
 }
 function functional(F){let a=0;for(const[i,x]of F)if(L(all[i]))a^=x;return a;}
 return{all,grade,target,one,zero:nullR,mon,add,times,unitInv,functional,acc,half:P.slice(0,k+1).reduce((a,x)=>a+x.size,0),profiles:P.reduce((a,x)=>a+x.size,0)};
}
class UF{constructor(n){this.p=Array.from({length:n},(_,i)=>i)}f(x){while(x!==this.p[x]){this.p[x]=this.p[this.p[x]];x=this.p[x]}return x;}u(a,b){a=this.f(a);b=this.f(b);if(a===b)return false;this.p[b]=a;return true;}}
function ind(S){const u=new UF(7);for(const i of S)for(const e of edges[i])if(!u.u(...e))return false;return true;}
const out=[];
for(const {name,B,T2,a2,cap,seedId,accept2,ext2} of controls){
 const counts=[];
 for(let k=0;k<=3;k++){
   let seed=(123456789+104729*seedId+1009*k)>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed&31;}
   const P=Array.from({length:2*k},()=>Array.from({length:7},rand)),t=Array.from({length:6},rand),U=edges.map(pair=>pair.map(([x,y])=>P.map(row=>row[x]^row[y]))),N=2*k,modes=[];
   for(const mode of ["target","extend"]){
     const R=algebra(B,T2,a2,cap,k,accept2,ext2,mode);let got=0;
     if(R.target.size&&R.all.length){
       const A=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?R.one:R.zero));
       for(let i=0;i<6;i++){const[u,v]=U[i];for(let a=0;a<N;a++)for(let b=0;b<N;b++){const val=mul(t[i],mul(u[a],v[b])^mul(v[a],u[b]));A[a][b]=R.add(A[a][b],R.mon(i,val));}}
       let D=R.one;
       for(let j=0;j<N;j++){const p=A[j][j],ip=R.unitInv(p);D=R.times(D,p);for(let a=j+1;a<N;a++){const f=R.times(A[a][j],ip);for(let b=j+1;b<N;b++)A[a][b]=R.add(A[a][b],R.times(f,A[j][b]));}}
       got=pow(R.functional(D),16);
     }
     let direct=0,feasible=0;
     for(const S of comb(k)){
       const s=[k,...B.map(row=>S.reduce((a,i)=>a+row[i],0))];if(!R.acc(s))continue;
       const M=Array.from({length:N},(_,a)=>S.flatMap(i=>[U[i][0][a],U[i][1][a]]));let val=det(M);for(const i of S)val=mul(val,t[i]);direct^=val;if(ind(S))feasible++;
     }
     if(got!==direct||Boolean(got)!==Boolean(feasible))throw Error("fixed aggregate mismatch "+name+" "+mode+" "+k);
     modes.push({mode,rank:R.all.length,gradeRanks:R.grade.map(x=>x.I.length),half:R.half,allProfiles:R.profiles,targets:R.target.size,got,direct,feasible,yes:got!==0});
   }
   counts.push({k,modes});
 }
 out.push({name,counts});
}
console.log(JSON.stringify(out,null,2));
const all=out.flatMap(x=>x.counts.flatMap(y=>y.modes));
if(all.length!==64||all.filter(x=>!x.targets).length!==6||out.at(-1).counts.at(-1).modes[1].rank!==7)throw Error("unexpected control shape");
