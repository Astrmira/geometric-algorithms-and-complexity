// Pure finite GF(32) coefficient/interpolation check. Node.js, no dependencies.
// Four prescribed resource systems, k=0..3, fixed seeds, direct determinant sum.
// T2 means twice the exact rational recovery matrix T (integer count check).
"use strict";
const Q=32,mod=37;
function mul(a,b){let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&Q)a^=mod;}return r;}
function pow(a,n){let r=1;while(n){if(n&1)r=mul(r,a);a=mul(a,a);n>>=1;}return r;}
function inv(a){if(!a)throw Error("zero inverse");return pow(a,Q-2);}
for(let a=1;a<Q;a++)if(mul(a,inv(a))!==1)throw Error("field");
function det(X){
 const n=X.length,A=X.map(r=>r.slice());let d=1;
 for(let j=0;j<n;j++){
   let p=j;while(p<n&&!A[p][j])p++;if(p===n)return 0;if(p!==j)[A[p],A[j]]=[A[j],A[p]];
   let a=A[j][j];d=mul(d,a);let b=inv(a);
   for(let k=j+1;k<n;k++){let f=mul(A[k][j],b);for(let h=j;h<n;h++)A[k][h]^=mul(f,A[j][h]);}
 }
 return d;
}
function convolve(a,b){const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]^=mul(a[i],b[j]);return c;}
function lagrange(k){
 return Array.from({length:k+1},(_,j)=>{
   let p=[1],d=1;for(let h=0;h<=k;h++)if(h!==j){p=convolve(p,[h,1]);d=mul(d,j^h);}
   return p.map(x=>mul(x,inv(d)));
 });
}
function tuples(n,k){if(!n)return [[]];const T=[];for(let i=0;i<=k;i++)for(const a of tuples(n-1,k))T.push([i,...a]);return T;}
function* comb(k,start=0,P=[]){if(P.length===k){yield P.slice();return;}for(let i=start;i<=6-(k-P.length);i++){P.push(i);yield*comb(k,i+1,P);P.pop();}}
const edges=[[[0,1],[1,2]],[[2,3],[3,4]],[[4,5],[5,6]],[[0,3],[1,4]],[[2,4],[3,5]],[[0,2],[1,6]]];
class UF{constructor(n){this.p=Array.from({length:n},(_,i)=>i)}f(x){while(x!==this.p[x]){this.p[x]=this.p[this.p[x]];x=this.p[x]}return x;}u(a,b){a=this.f(a);b=this.f(b);if(a===b)return false;this.p[b]=a;return true;}}
function ind(S){const u=new UF(7);for(let i of S)for(const e of edges[i])if(!u.u(...e))return false;return true;}
const controls=[
 {name:"disjoint basis rows",B:[[1,1,0,0,1,0],[0,0,1,1,0,1]],T2:[[2,0],[0,2],[2,2],[2,0]],cap:[1,2,2,1]},
 {name:"signed rational recovery",B:[[1,1,0,0,1,0],[0,1,1,0,1,1],[0,1,0,0,1,0]],T2:[[2,0,0],[0,2,0],[0,0,2],[2,2,-2],[0,2,-2]],cap:[1,2,1,2,1]},
 {name:"rank zero",B:[],T2:[],cap:[]},
 {name:"fractional half-sum",B:[[1,1,0,1,0,0],[1,0,1,1,0,0],[0,1,1,0,0,0]],T2:[[2,0,0],[0,2,0],[0,0,2],[1,1,1]],cap:[2,2,1,2]}
];
const reports=[];
for(let ci=0;ci<controls.length;ci++){
 const {name,B,T2,cap}=controls[ci],r=B.length;
 const A2=T2.map(row=>Array.from({length:6},(_,i)=>row.reduce((s,x,j)=>s+x*B[j][i],0)));
 if(A2.some(row=>row.some(x=>x!==0&&x!==2)))throw Error("resource row not binary");
 const rep={name,r,counts:[]};
 for(let k=0;k<=3;k++){
   let seed=(123456789+104729*ci+1009*k)>>>0;
   function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed&31;}
   const P=Array.from({length:2*k},()=>Array.from({length:7},rand)),t=Array.from({length:6},rand);
   const U=edges.map(pair=>pair.map(([a,b])=>P.map(row=>row[a]^row[b])));
   const grid=tuples(r,k),L=lagrange(k),coef=new Map(),direct=new Map();
   for(const a of grid){coef.set(a.join(),0);direct.set(a.join(),0);}
   for(const y of grid){
     const M=Array.from({length:2*k},()=>Array(2*k).fill(0));
     for(let i=0;i<6;i++){
       let x=t[i];for(let j=0;j<r;j++)if(B[j][i])x=mul(x,y[j]);const[u,v]=U[i];
       for(let a=0;a<2*k;a++)for(let b=0;b<2*k;b++)M[a][b]^=mul(x,mul(u[a],v[b])^mul(v[a],u[b]));
     }
     const f=pow(det(M),16); // Pfaffian = unique characteristic-two square root
     for(const s of grid){let c=f;for(let j=0;j<r;j++)c=mul(c,L[y[j]][s[j]]);coef.set(s.join(),coef.get(s.join())^c);}
   }
   let trueFeasible=0,independent=0;
   function count2(s){return T2.map(row=>row.reduce((v,a,i)=>v+a*s[i],0));}
   function feasible(s){return count2(s).every((x,j)=>x%2===0&&x>=0&&x<=2*cap[j]);}
   for(const S of comb(k)){
     const M=Array.from({length:2*k},(_,row)=>S.flatMap(i=>[U[i][0][row],U[i][1][row]]));
     let val=det(M);for(let i of S)val=mul(val,t[i]);
     const sigma=B.map(row=>S.reduce((s,i)=>s+row[i],0));direct.set(sigma.join(),direct.get(sigma.join())^val);
     if(ind(S)){independent++;if(feasible(sigma))trueFeasible++;}
   }
   let nonzero=0,yes=false,mismatch=0,halfCells=0;
   for(const s of grid){
     const v=coef.get(s.join());if(v!==direct.get(s.join()))mismatch++;
     if(count2(s).some(x=>x%2!==0)){halfCells++;if(v)throw Error("noninteger coefficient");}
     if(v){nonzero++;if(feasible(s))yes=true;}
   }
   if(yes!==Boolean(trueFeasible))throw Error("fixed-control decision mismatch");
   rep.counts.push({k,grid:grid.length,independent,trueFeasible,nonzero,yes,mismatch,halfCells});
 }
 reports.push(rep);
}
console.log(JSON.stringify({reports,edges,controls},null,2));
const A=reports.flatMap(r=>r.counts);
if(A.reduce((s,x)=>s+x.grid,0)!==234||A.reduce((s,x)=>s+x.halfCells,0)!==49||A.some(x=>x.mismatch))throw Error("unexpected exact control");
