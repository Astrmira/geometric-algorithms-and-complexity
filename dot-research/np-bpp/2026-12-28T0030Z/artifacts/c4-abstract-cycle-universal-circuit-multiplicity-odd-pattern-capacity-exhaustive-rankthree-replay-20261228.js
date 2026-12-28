// Pure finite graph split replay, Node.js without dependencies.
// Enumerate ALL local distinct-type circuits, odd parity patterns and
// capacity-feasible independent graphic blocks, construct actual partitions,
// swap equal-label endpoints to maximize connectivity, compare exhaustive split BFS.
"use strict";
function span(rows){let s=[0];for(const r of rows)if(!s.includes(r))s=s.concat(s.map(x=>x^r));return s.sort((a,b)=>a-b);}
function pop(x){let q=0;for(;x;x&=x-1)q++;return q;}
function rmask(mask,m){let r=0;for(let i=0;i<2*m;i++)if((mask>>i)&1)r^=1<<(i>>1);return r;}
function gs(E,n){const g=Array(n).fill(0);for(let i=0;i<E.length;i++){g[E[i][0]]|=1<<(2*i);g[E[i][1]]|=1<<(2*i+1);}return g.filter(x=>x).sort((a,b)=>a-b);}
function gmax(g,R,m){
 const q=[g],seen=new Set([g.join()]),Rset=new Set(R);let max=-1;
 for(let k=0;k<q.length;k++){
   const G=q[k],W=new Set(span(G.map(x=>rmask(x,m))));let rr=Math.log2(W.size);
   max=Math.max(max,rr);if(W.size===R.length)return rr;
   for(let j=0;j<G.length;j++){const A=G[j],lb=A&-A;
     for(let s=(A-1)&A;s;s=(s-1)&A){
       if(!(s&lb))continue;const v=rmask(s,m);
       if(!Rset.has(v)||W.has(v))continue;
       const P=G.filter((_,i)=>i!==j).concat([s,A^s]).sort((a,b)=>a-b),key=P.join();
       if(!seen.has(key)){seen.add(key);q.push(P)}
     }
   }
 }
 return max;
}
function conn(E,n){const seen=new Set([0]);let changed=true;while(changed){changed=false;for(const [a,b] of E){if(seen.has(a)&&!seen.has(b)){seen.add(b);changed=true}if(seen.has(b)&&!seen.has(a)){seen.add(a);changed=true}}}return seen.size===n;}
class UF{constructor(n,p=null){this.p=p?p.slice():Array.from({length:n},(_,i)=>i)}f(x){while(x!==this.p[x]){this.p[x]=this.p[this.p[x]];x=this.p[x]}return x;}u(a,b){a=this.f(a);b=this.f(b);if(a===b)return false;this.p[b]=a;return true;}}
function* comb(L,k,j=0,p=[]){if(p.length===k){yield p.slice();return;}for(let i=j;i<=L.length-(k-p.length);i++){p.push(L[i]);yield*comb(L,k,i+1,p);p.pop()}}
function* multi(L,k,j=0,p=[]){if(p.length===k){yield p.slice();return;}for(let i=j;i<L.length;i++){p.push(L[i]);yield*multi(L,k,i,p);p.pop()}}
function solveUniversal(E,n,Z){
 const m=E.length,d=Z.length,labels=E.map((_,i)=>Z.reduce((s,z,k)=>s+(((z>>i)&1)<<k),0)),types=[...new Set(labels.filter(Boolean))],q=types.length;
 const C=labels.map(x=>x?types.indexOf(x):-1),H=Array.from({length:n},()=>Array.from({length:q+1},()=>[]));
 for(let i=0;i<m;i++){H[E[i][0]][C[i]+1].push(2*i);H[E[i][1]][C[i]+1].push(2*i+1);}
 const deg=H.map(row=>row.slice(1).map(x=>x.length)),circs=[],patterns=[];
 let cn=0;const id=Array.from({length:q},()=>Array(n).fill(-1));
 for(let c=0;c<q;c++){
   const uf=new UF(n),V=new Set();for(let i=0;i<m;i++)if(C[i]===c){uf.u(...E[i]);V.add(E[i][0]);V.add(E[i][1]);}
   const M=new Map();for(let v of V){let r=uf.f(v);if(!M.has(r))M.set(r,cn++);id[c][v]=M.get(r);}
 }
 let maxLocal=0,maxParity=0;
 for(let v=0;v<n;v++){
   const L=Array.from({length:q},(_,i)=>i).filter(j=>deg[v][j]>0),Cs=[];
   for(let s=1;s<(1<<L.length);s++){
     if(pop(s)<3)continue;const B=L.filter((_,i)=>(s>>i)&1),V=B.map(i=>types[i]);
     if(V.reduce((a,b)=>a^b,0)===0&&Math.log2(span(V).length)===V.length-1)Cs.push(B);
   }
   circs.push(Cs);maxLocal=Math.max(maxLocal,Cs.length);
   const PP=[];
   for(let s=0;s<(1<<Cs.length);s++){
     const left=deg[v].slice();let co=0,ok=true;
     for(let j=0;j<Cs.length;j++)if((s>>j)&1){for(const c of Cs[j]){left[c]--;if(left[c]<0)ok=false;}co+=(Cs[j].length-2)/2;}
     if(ok&&left.every(x=>x%2===0))PP.push({s,cap:left.map(x=>x/2),co});
   }
   if(!PP.length)throw Error("no local pattern");patterns.push(PP);maxParity=Math.max(maxParity,PP.length);
 }
 let min=Infinity,best=null,branches=0,optsMax=0;
 function branch(v,sel){
   if(v<n){for(const p of patterns[v])branch(v+1,sel.concat([p]));return;}
   branches++;
   const uf=new UF(cn),cap=sel.map(x=>x.cap.slice()),optional=[];let cost=0;
   for(let u=0;u<n;u++){
     const {s,co}=sel[u];cost+=co;
     for(let j=0;j<circs[u].length;j++){const L=circs[u][j];
       if((s>>j)&1){for(let k=1;k<L.length;k++)uf.u(id[L[0]][u],id[L[k]][u]);}
       else if(L.every(c=>cap[u][c]>=1))optional.push({u,j,L});
     }
   }
   const c0=new Set(Array.from({length:cn},(_,i)=>uf.f(i))).size;optsMax=Math.max(optsMax,optional.length);
   let opt=-1,chosen=[];
   function pack(k,U,Q){
     if(k===optional.length){if(Q.length>opt){opt=Q.length;chosen=Q.slice();}return;}
     pack(k+1,U,Q);
     const {u,L}=optional[k];if(!L.every(c=>cap[u][c]>0))return;
     const Up=new UF(cn,U.p);let ok=true;for(let j=1;j<L.length;j++)if(!Up.u(id[L[0]][u],id[L[j]][u]))ok=false;
     if(!ok)return;for(const c of L)cap[u][c]--;Q.push(k);pack(k+1,Up,Q);Q.pop();for(const c of L)cap[u][c]++;
   }
   pack(0,uf,[]);
   const value=c0+cost-opt;
   if(value<min){min=value;best={sel:sel.slice(),optional,chosen:chosen.slice()};}
 }
 branch(0,[]);if(!best)throw Error("no best");
 const groups=[],bel=Array(2*m).fill(-1);
 const t=circs.map((Cs,v)=>Cs.map((_,j)=>(best.sel[v].s>>j)&1));
 for(let k of best.chosen){const{u,j}=best.optional[k];t[u][j]=2;}
 function add(G){
   const gi=groups.length;groups.push(G.slice());
   for(const h of G){if(bel[h]>=0)throw Error("double");bel[h]=gi;}
 }
 for(let v=0;v<n;v++){
   for(const h of H[v][0])add([h]);const left=H[v].slice(1).map(x=>x.slice());
   for(let j=0;j<t[v].length;j++)for(let r=0;r<t[v][j];r++)add(circs[v][j].map(c=>left[c].shift()));
   for(const L of left)for(let i=0;i<L.length;i+=2)add([L[i],L[i+1]]);
 }
 function cc(){const u=new UF(groups.length);for(let i=0;i<m;i++)if(C[i]>=0)u.u(bel[2*i],bel[2*i+1]);return u;}
 let swaps=0;
 for(;;){
   const u=cc();let p=null;
   for(let v=0;v<n&&!p;v++)for(let c=1;c<=q&&!p;c++){const L=H[v][c];for(let j=1;j<L.length;j++)if(u.f(bel[L[0]])!==u.f(bel[L[j]])){p=[L[0],L[j]];break;}}
   if(!p)break;const[a,b]=p,i=bel[a],j=bel[b];groups[i][groups[i].indexOf(a)]=b;groups[j][groups[j].indexOf(b)]=a;bel[a]=j;bel[b]=i;swaps++;
 }
 const G=groups.map(g=>g.reduce((a,h)=>a|(1<<h),0));
 for(const x of G)for(const z of Z)if(pop(rmask(x,m)&z)&1)throw Error("unsafe");
 const actual=m-Math.log2(span(G.map(x=>rmask(x,m))).length);if(actual!==min)throw Error("formula vs construction");
 return {res:min-d,swaps,branches,optsMax,maxLocal,maxParity};
}
const tally=[],fails=[];
for(const mode of ["simple","multi"]){for(let m=3;m<=(mode==="simple"?7:5);m++){
 let Gc=0,cases=0,fail=0,swaps=0,branches=0,optsMax=0,maxLocal=0,maxParity=0,positive=0;
 for(let n=mode==="simple"?2:1;n<=m-2;n++){
   const L=[];for(let a=0;a<n;a++)for(let b=mode==="simple"?a+1:a;b<n;b++)L.push([a,b]);
   for(const E of(mode==="simple"?comb(L,m):multi(L,m))){
     if(!conn(E,n))continue;Gc++;
     const g=gs(E,n),W=g.map(x=>rmask(x,m)),K=[];
     for(let z=1;z<(1<<m);z++)if(W.every(b=>!(pop(z&b)&1)))K.push(z);
     const seen=new Set();
     for(const Z of comb(K,3)){
       const S=span(Z);if(S.length!==8||seen.has(S.join()))continue;seen.add(S.join());cases++;
       const calc=solveUniversal(E,n,Z);swaps+=calc.swaps;branches+=calc.branches;optsMax=Math.max(optsMax,calc.optsMax);maxLocal=Math.max(maxLocal,calc.maxLocal);maxParity=Math.max(maxParity,calc.maxParity);
       const R=[];for(let x=0;x<(1<<m);x++)if(Z.every(z=>!(pop(x&z)&1)))R.push(x);
       const res=m-gmax(g,R,m)-3;if(res>0)positive++;
       if(res!==calc.res){fail++;if(fails.length<5)fails.push({E,Z,res,calc});}
     }
   }
 }
 tally.push({mode,m,graphs:Gc,cases,fail,swaps,branches,optsMax,maxLocal,maxParity,positive});
}}
console.log(JSON.stringify({tally,fails},null,2));
if(fails.length||tally.reduce((a,x)=>a+x.cases,0)!==653||tally.reduce((a,x)=>a+x.branches,0)!==680||tally.reduce((a,x)=>a+x.swaps,0)!==191||tally.reduce((a,x)=>a+x.positive,0)!==39)throw Error("unexpected exact result");
