// Pure finite graph/cycle-code replay; Node.js without dependencies.
// Brute parity items, explicit halfedge construction and same-color swaps,
// independently compare complete successful-split-state optimum. No raw stock.
"use strict";
function span(rows){let s=[0];for(const r of rows)if(!s.includes(r))s=s.concat(s.map(x=>x^r));return s.sort((a,b)=>a-b);}
function pop(x){let q=0;for(;x;x&=x-1)q++;return q;}
function maskRow(mask,m){let r=0;for(let i=0;i<2*m;i++)if((mask>>i)&1)r^=1<<(i>>1);return r;}
function origGroups(E,n){const g=Array(n).fill(0);for(let i=0;i<E.length;i++){g[E[i][0]]|=1<<(2*i);g[E[i][1]]|=1<<(2*i+1);}return g.filter(x=>x).sort((a,b)=>a-b);}
function greedyMaxRank(g,R,m){
 const q=[g],seen=new Set([g.join()]),Rset=new Set(R);let max=-1;
 for(let k=0;k<q.length;k++){
   const G=q[k],W=new Set(span(G.map(x=>maskRow(x,m))));let rr=Math.log2(W.size);
   max=Math.max(max,rr);if(W.size===R.length)return rr;
   for(let j=0;j<G.length;j++){const A=G[j],lb=A&-A;
     for(let s=(A-1)&A;s;s=(s-1)&A){
       if(!(s&lb))continue;const v=maskRow(s,m);
       if(!Rset.has(v)||W.has(v))continue;
       const P=G.filter((_,i)=>i!==j).concat([s,A^s]).sort((a,b)=>a-b),key=P.join();
       if(!seen.has(key)){seen.add(key);q.push(P)}
     }
   }
 }
 return max;
}
function connected(E,n){
 const seen=new Set([0]);let changed=true;
 while(changed){changed=false;for(const [a,b] of E){
   if(seen.has(a)&&!seen.has(b)){seen.add(b);changed=true}
   if(seen.has(b)&&!seen.has(a)){seen.add(a);changed=true}
 }}
 return seen.size===n;
}
class UF{
 constructor(n){this.p=Array.from({length:n},(_,i)=>i)}
 f(x){while(x!==this.p[x]){this.p[x]=this.p[this.p[x]];x=this.p[x]}return x;}
 u(a,b){a=this.f(a);b=this.f(b);if(a===b)return false;this.p[b]=a;return true;}
}
function exactFormulaAndConstruct(E,n,z,w){
 const m=E.length,C=E.map((_,i)=>((z>>i)&1)+2*((w>>i)&1));
 const vf=Array.from({length:n},()=>Array.from({length:4},()=>[]));
 for(let i=0;i<m;i++){vf[E[i][0]][C[i]].push(2*i);vf[E[i][1]][C[i]].push(2*i+1);}
 let cn=0;const ids=Array.from({length:4},()=>Array(n).fill(-1));
 for(let c=1;c<=3;c++){
   const U=new UF(n),V=new Set();
   for(let i=0;i<m;i++)if(C[i]===c){U.u(...E[i]);V.add(E[i][0]);V.add(E[i][1]);}
   const M=new Map();
   for(const v of V){const r=U.f(v);if(!M.has(r))M.set(r,cn++);ids[c][v]=M.get(r)}
 }
 const U=new UF(cn),odd=[],opt=[];
 for(let v=0;v<n;v++){
   const deg=vf[v].slice(1).map(x=>x.length);
   if(deg.map(x=>x&1).some(x=>x!==(deg[0]&1)))throw Error("noncycle");
   if(deg[0]&1){odd.push(v);U.u(ids[1][v],ids[2][v]);U.u(ids[1][v],ids[3][v]);}
   else if(deg.every(d=>d>=2))opt.push(v);
 }
 const C0=new Set(Array.from({length:cn},(_,i)=>U.f(i))).size;
 let best=-1,bestS=0;
 for(let s=0;s<(1<<opt.length);s++){
   const u=new UF(cn);for(let i=0;i<cn;i++)u.u(i,U.f(i));
   let okay=true;
   for(let j=0;j<opt.length;j++)if((s>>j)&1){
     const v=opt[j];if(!u.u(ids[1][v],ids[2][v])||!u.u(ids[1][v],ids[3][v])){okay=false;break;}
   }
   if(okay&&pop(s)>best){best=pop(s);bestS=s;}
 }
 const predicted=C0+odd.length/2-best-2;
 const ng=[],belongs=Array(2*m).fill(-1);
 function add(G){
   const id=ng.length;ng.push(G.slice());
   for(const h of G){if(belongs[h]!==-1)throw Error("double");belongs[h]=id;}
 }
 for(let v=0;v<n;v++){
   const q=odd.includes(v)?1:(opt.includes(v)&&((bestS>>opt.indexOf(v))&1)?2:0);
   for(const x of vf[v][0])add([x]);
   for(let j=0;j<q;j++)add([vf[v][1][j],vf[v][2][j],vf[v][3][j]]);
   for(let c=1;c<=3;c++)for(let j=q;j<vf[v][c].length;j+=2)add([vf[v][c][j],vf[v][c][j+1]]);
 }
 function currentComp(){const uf=new UF(ng.length);for(let i=0;i<m;i++)if(C[i])uf.u(belongs[2*i],belongs[2*i+1]);return uf;}
 let merges=0;
 while(true){
   const uf=currentComp();let chosen=null;
   for(let v=0;v<n&&!chosen;v++)for(let c=1;c<=3&&!chosen;c++){
     const hs=vf[v][c];for(let i=1;i<hs.length;i++)if(uf.f(belongs[hs[0]])!==uf.f(belongs[hs[i]])){chosen=[hs[0],hs[i]];break;}
   }
   if(!chosen)break;
   const [h1,h2]=chosen,g1=belongs[h1],g2=belongs[h2];
   ng[g1][ng[g1].indexOf(h1)]=h2;ng[g2][ng[g2].indexOf(h2)]=h1;belongs[h1]=g2;belongs[h2]=g1;merges++;
   const after=currentComp();if(after.f(g1)!==after.f(g2))throw Error("merge failed");
   if(merges>2*m)throw Error("merge loop");
 }
 const g=ng.map(L=>L.reduce((s,i)=>s|(1<<i),0));
 for(const G of g)if((pop(maskRow(G,m)&z)&1)||(pop(maskRow(G,m)&w)&1))throw Error("unsafe");
 const actual=m-Math.log2(span(g.map(x=>maskRow(x,m))).length)-2;
 if(actual!==predicted)throw Error("formula vs construction");
 return {predicted,actual,merges,optional:opt.length,parity:best};
}
function* comb(L,k,j=0,p=[]){if(p.length===k){yield p.slice();return;}for(let i=j;i<=L.length-(k-p.length);i++){p.push(L[i]);yield*comb(L,k,i+1,p);p.pop()}}
function* multicomb(L,k,j=0,p=[]){if(p.length===k){yield p.slice();return;}for(let i=j;i<L.length;i++){p.push(L[i]);yield*multicomb(L,k,i,p);p.pop()}}
const tally=[],mismatch=[];let maxRes=0,totalMerges=0,positive=0;
for(const mode of ["simple","multi"]){
 const limit=mode==="simple"?7:5;
 for(let m=1;m<=limit;m++){
   let Gcount=0,cases=0,pass=0,fail=0,merges=0,pos=0;
   for(let n=mode==="simple"?2:1;n<=m-1;n++){
     const L=[];for(let a=0;a<n;a++)for(let b=mode==="simple"?a+1:a;b<n;b++)L.push([a,b]);
     for(const E of (mode==="simple"?comb(L,m):multicomb(L,m))){
       if(!connected(E,n))continue;Gcount++;
       const g=origGroups(E,n),W=g.map(x=>maskRow(x,m)),K=[];
       for(let z=1;z<(1<<m);z++)if(W.every(b=>!(pop(z&b)&1)))K.push(z);
       const seen=new Set();
       for(let a=0;a<K.length;a++)for(let b=a+1;b<K.length;b++){
         const z=K[a],w=K[b],key=[z,w,z^w].sort((a,b)=>a-b).join();
         if(seen.has(key))continue;seen.add(key);cases++;
         const R=[];for(let x=0;x<(1<<m);x++)if(!(pop(x&z)&1)&&!(pop(x&w)&1))R.push(x);
         const trueRes=m-greedyMaxRank(g,R,m)-2,calc=exactFormulaAndConstruct(E,n,z,w);
         merges+=calc.merges;maxRes=Math.max(maxRes,trueRes);if(trueRes>0)pos++;
         if(calc.predicted!==trueRes){fail++;if(mismatch.length<5)mismatch.push({mode,m,n,E,z,w,trueRes,calc});}else pass++;
       }
     }
   }
   totalMerges+=merges;positive+=pos;tally.push({mode,m,graphs:Gcount,cases,pass,fail,merges,positiveResidual:pos});
 }
}
console.log(JSON.stringify({tally,mismatch,totalMerges,positive,maxRes},null,2));
if(mismatch.length||tally.reduce((a,x)=>a+x.cases,0)!==9064||totalMerges!==776||positive!==335||maxRes!==2)throw Error("unexpected exact result");
