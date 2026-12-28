// Exact cap-truncated characteristic-two determinant prefix coefficients.
// Same four fixed projection/marker schedules as previous full-grid controls;
// fifth nonnegative weighted resource stock. Node.js, no dependencies, no raw data.
"use strict";
const Q=32,mod=37;
function mul(a,b){let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&Q)a^=mod;}return r;}
function pow(a,n){let r=1;while(n){if(n&1)r=mul(r,a);a=mul(a,a);n>>=1;}return r;}
for(let a=1;a<Q;a++)if(mul(a,pow(a,Q-2))!==1)throw Error("field modulus");
function det(X){let n=X.length,A=X.map(r=>r.slice()),d=1;for(let j=0;j<n;j++){let p=j;while(p<n&&!A[p][j])p++;if(p===n)return 0;[A[p],A[j]]=[A[j],A[p]];d=mul(d,A[j][j]);let inv=pow(A[j][j],Q-2);for(let k=j+1;k<n;k++){let f=mul(A[k][j],inv);for(let h=j;h<n;h++)A[k][h]^=mul(f,A[j][h]);}}return d;}
function tuples(c,j=0,p=[]){if(j===c.length)return [p.slice()];const T=[];for(let i=0;i<=c[j];i++){p.push(i);T.push(...tuples(c,j+1,p));p.pop()}return T;}
function* comb(k,start=0,P=[]){if(P.length===k){yield P.slice();return;}for(let i=start;i<=6-(k-P.length);i++){P.push(i);yield*comb(k,i+1,P);P.pop();}}
function ring(c,N){
 const dims=[N+1,...c.map(t=>2*t+1)],base=[],exps=[];let D=1;
 for(const t of dims){base.push(D);D*=t;}
 for(let i=0;i<D;i++){let x=i;exps.push(dims.map(t=>{let a=x%t;x=Math.floor(x/t);return a;}));}
 function idx(x){return x.reduce((a,y,i)=>a+y*base[i],0);}
 function add(A,B){const C=new Map(A);for(const [i,x] of B){const y=(C.get(i)||0)^x;if(y)C.set(i,y);else C.delete(i);}return C;}
 function times(A,B){const C=new Map();for(const [i,x] of A)for(const [j,y] of B){
   const z=exps[i].map((t,k)=>t+exps[j][k]);if(z.some((t,k)=>t>=dims[k]))continue;
   const h=idx(z),v=(C.get(h)||0)^mul(x,y);if(v)C.set(h,v);else C.delete(h);
 }return C;}
 const one=new Map([[0,1]]),zero=new Map();
 function mon(ex,a){if(!a||ex.some((t,j)=>t>=dims[j]))return new Map();return new Map([[idx(ex),a]]);}
 function unitInv(P){
   if(P.get(0)!==1||[...P.keys()].some(i=>i!==0&&exps[i][0]===0))throw Error("nonunit pivot");
   const R=add(one,P);let out=one,p=one;
   for(let j=1;j<=N;j++){p=times(p,R);out=add(out,p);}
   const chk=times(P,out);if(chk.size!==1||chk.get(0)!==1)throw Error("inverse");
   return out;
 }
 return {D,idx,add,times,one,zero,mon,unitInv};
}
const edges=[[[0,1],[1,2]],[[2,3],[3,4]],[[4,5],[5,6]],[[0,3],[1,4]],[[2,4],[3,5]],[[0,2],[1,6]]];
const controls=[
 {name:"disjoint basis rows",B:[[1,1,0,0,1,0],[0,0,1,1,0,1]],T2:[[2,0],[0,2],[2,2],[2,0]],cap:[1,2,2,1]},
 {name:"signed rational recovery",B:[[1,1,0,1-1,1,0],[0,1,1,0,1,1],[0,1,0,0,1,0]],T2:[[2,0,0],[0,2,0],[0,0,2],[2,2,-2],[0,2,-2]],cap:[1,2,1,2,1]},
 {name:"rank zero",B:[],T2:[],cap:[]},
 {name:"fractional half-sum",B:[[1,1,0,1,0,0],[1,0,1,1,0,0],[0,1,1,0,0,0]],T2:[[2,0,0],[0,2,0],[0,0,2],[1,1,1]],cap:[2,2,1,2]},
 {name:"weighted nonnegative",B:[[2,1,3,0,1,2],[0,2,1,3,0,1]],T2:[[2,0],[0,2],[2,2]],cap:[3,4,5]}
];
class UF{constructor(n){this.p=Array.from({length:n},(_,i)=>i)}f(x){while(x!==this.p[x]){this.p[x]=this.p[this.p[x]];x=this.p[x]}return x;}u(a,b){a=this.f(a);b=this.f(b);if(a===b)return false;this.p[b]=a;return true;}}
function ind(S){const u=new UF(7);for(const i of S)for(const e of edges[i])if(!u.u(...e))return false;return true;}
const out=[];
for(let ci=0;ci<controls.length;ci++){
 const {name,B,T2,cap}=controls[ci],r=B.length;let counts=[];
 function feasible(s){return T2.every((row,j)=>{const v=row.reduce((a,x,i)=>a+x*s[i],0);return v>=0&&v%2===0&&v<=2*cap[j];});}
 for(let k=0;k<=3;k++){
   let seed=(123456789+104729*ci+1009*k)>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed&31;}
   const P=Array.from({length:2*k},()=>Array.from({length:7},rand)),t=Array.from({length:6},rand),U=edges.map(pair=>pair.map(([a,b])=>P.map(row=>row[a]^row[b]))),N=2*k;
   const caps=B.map((row,j)=>Math.min(cap[j],k*Math.max(...row))),R=ring(caps,N);
   const A=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?R.one:R.zero));
   for(let i=0;i<6;i++){
     const[u,v]=U[i],ex=[1,...B.map(row=>row[i])];
     for(let a=0;a<N;a++)for(let b=0;b<N;b++){
       const val=mul(t[i],mul(u[a],v[b])^mul(v[a],u[b]));
       A[a][b]=R.add(A[a][b],R.mon(ex,val));
     }
   }
   let D=R.one;
   for(let j=0;j<N;j++){
     const p=A[j][j],ip=R.unitInv(p);D=R.times(D,p);
     for(let a=j+1;a<N;a++){const f=R.times(A[a][j],ip);for(let b=j+1;b<N;b++)A[a][b]=R.add(A[a][b],R.times(f,A[j][b]));}
   }
   const grid=tuples(caps),direct=new Map(grid.map(s=>[s.join(),0]));let actualFeasible=0;
   for(const S of comb(k)){
     const M=Array.from({length:N},(_,a)=>S.flatMap(i=>[U[i][0][a],U[i][1][a]]));let v=det(M);
     for(const i of S)v=mul(v,t[i]);
     const sigma=B.map(row=>S.reduce((s,i)=>s+row[i],0));
     if(direct.has(sigma.join()))direct.set(sigma.join(),direct.get(sigma.join())^v);
     if(ind(S)&&feasible(sigma))actualFeasible++;
   }
   let mismatch=0,nonzero=0,yes=false;
   for(const s of grid){
     const sq=D.get(R.idx([N,...s.map(x=>2*x)]))||0,v=pow(sq,16);
     if(v!==direct.get(s.join()))mismatch++;if(v){nonzero++;if(feasible(s))yes=true;}
   }
   if(yes!==Boolean(actualFeasible))throw Error("fixed control decision mismatch");
   counts.push({k,caps,ringDimension:R.D,profiles:grid.length,nonzero,actualFeasible,yes,mismatch});
 }
 out.push({name,counts});
}
console.log(JSON.stringify(out,null,2));
if(out.flatMap(x=>x.counts).some(x=>x.mismatch)||out.flatMap(x=>x.counts).reduce((a,x)=>a+x.profiles,0)!==156)throw Error("unexpected exact coefficient result");
