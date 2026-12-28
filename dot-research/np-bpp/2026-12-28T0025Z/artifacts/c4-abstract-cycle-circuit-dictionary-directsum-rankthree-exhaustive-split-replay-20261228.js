// Pure finite graph cycle subchart split replay; Node.js, dependency-free.
// Exact brute graphic block packing + constructive halfedge swap partitions,
// compared to exhaustive rank-increasing safe split max rank. No raw stock.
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
     for(let s=(A-1)&A;s;s=(s-1)&A){if(!(s&lb))continue;const v=rmask(s,m);if(!Rset.has(v)||W.has(v))continue;
       const P=G.filter((_,i)=>i!==j).concat([s,A^s]).sort((a,b)=>a-b),key=P.join();if(!seen.has(key)){seen.add(key);q.push(P)}
     }
   }
 }
 return max;
}
function conn(E,n){const seen=new Set([0]);let changed=true;while(changed){changed=false;for(const [a,b] of E){if(seen.has(a)&&!seen.has(b)){seen.add(b);changed=true}if(seen.has(b)&&!seen.has(a)){seen.add(a);changed=true}}}return seen.size===n;}
class UF{constructor(n){this.p=Array.from({length:n},(_,i)=>i)}f(x){while(x!==this.p[x]){this.p[x]=this.p[this.p[x]];x=this.p[x]}return x;}u(a,b){a=this.f(a);b=this.f(b);if(a===b)return false;this.p[b]=a;return true;}}
function compsOfLabels(types){
 const V=[...new Set(types.filter(Boolean))],basis=[];
 for(const v of V)if(!span(basis).includes(v))basis.push(v);
 const U=new UF(V.length);
 for(const v of V){
   if(basis.includes(v))continue;let mask=-1;
   for(let s=0;s<(1<<basis.length);s++){let x=0;for(let i=0;i<basis.length;i++)if((s>>i)&1)x^=basis[i];if(x===v){mask=s;break;}}
   if(mask<0)throw Error("basis");
   for(let i=0;i<basis.length;i++)if((mask>>i)&1)U.u(V.indexOf(v),V.indexOf(basis[i]));
 }
 const parts=new Map();for(let i=0;i<V.length;i++){let r=U.f(i);if(!parts.has(r))parts.set(r,[]);parts.get(r).push(V[i]);}
 return [...parts.values()];
}
function formula(E,n,Z){
 const d=Z.length,m=E.length,C=E.map((_,i)=>Z.reduce((a,z,k)=>a+(((z>>i)&1)<<k),0)),parts=compsOfLabels(C);
 if(parts.some(P=>P.length!==1&&!(Math.log2(span(P).length)===P.length-1&&P.reduce((a,b)=>a^b,0)===0)))return null;
 const allgroups=[],bel=Array(2*m).fill(-1);
 function add(G){let i=allgroups.length;allgroups.push(G.slice());for(const h of G){if(bel[h]>=0)throw Error("double");bel[h]=i;}}
 for(let i=0;i<m;i++)if(!C[i]){add([2*i]);add([2*i+1]);}
 let cyc=0,merges=0,parity=0,csizes=[];
 for(const P of parts){
   const ell=P.length;csizes.push(ell);const vf=Array.from({length:n},()=>P.map(()=>[])),ids=P.map(()=>Array(n).fill(-1));let cn=0;
   for(let i=0;i<m;i++){let j=P.indexOf(C[i]);if(j>=0){vf[E[i][0]][j].push(2*i);vf[E[i][1]][j].push(2*i+1);}}
   for(let j=0;j<ell;j++){
     const U=new UF(n),V=new Set();
     for(let i=0;i<m;i++)if(C[i]===P[j]){U.u(...E[i]);V.add(E[i][0]);V.add(E[i][1]);}
     const M=new Map();for(const v of V){let r=U.f(v);if(!M.has(r))M.set(r,cn++);ids[j][v]=M.get(r);}
   }
   const U=new UF(cn),odd=[],opt=[];
   if(ell>1){for(let v=0;v<n;v++){
     const deg=vf[v].map(x=>x.length);if(deg.some(x=>(x&1)!==(deg[0]&1)))throw Error("parity");
     if(deg[0]&1){odd.push(v);for(let j=1;j<ell;j++)U.u(ids[0][v],ids[j][v]);}
     else if(deg.every(x=>x>=2))opt.push(v);
   }}
   const c0=new Set(Array.from({length:cn},(_,i)=>U.f(i))).size;
   let best=0,bestS=0;
   for(let s=0;s<(1<<opt.length);s++){
     const u=new UF(cn);for(let i=0;i<cn;i++)u.u(i,U.f(i));let okay=true;
     for(let k=0;k<opt.length;k++)if((s>>k)&1){let v=opt[k];for(let j=1;j<ell;j++)if(!u.u(ids[0][v],ids[j][v]))okay=false;}
     if(okay&&pop(s)>best){best=pop(s);bestS=s;}
   }
   if(ell===1)cyc+=cn;else cyc+=c0+(ell-2)*odd.length/2-best;
   parity+=best;
   for(let v=0;v<n;v++){
     let q=odd.includes(v)?1:(opt.includes(v)&&((bestS>>opt.indexOf(v))&1)?2:0);
     for(let k=0;k<q;k++)add(vf[v].map(a=>a[k]));
     for(let j=0;j<ell;j++)for(let k=q;k<vf[v][j].length;k+=2)add([vf[v][j][k],vf[v][j][k+1]]);
   }
   function cc(){let u=new UF(allgroups.length);for(let i=0;i<m;i++)if(P.includes(C[i]))u.u(bel[2*i],bel[2*i+1]);return u;}
   for(;;){
     const U2=cc();let chosen=null;
     for(let v=0;v<n&&!chosen;v++)for(let j=0;j<ell&&!chosen;j++){
       const L=vf[v][j];for(let k=1;k<L.length;k++)if(U2.f(bel[L[0]])!==U2.f(bel[L[k]])){chosen=[L[0],L[k]];break;}
     }
     if(!chosen)break;
     let[h1,h2]=chosen,g1=bel[h1],g2=bel[h2];
     allgroups[g1][allgroups[g1].indexOf(h1)]=h2;allgroups[g2][allgroups[g2].indexOf(h2)]=h1;bel[h1]=g2;bel[h2]=g1;merges++;
   }
 }
 const masks=allgroups.map(G=>G.reduce((a,i)=>a|(1<<i),0));
 for(const M of masks)for(const z of Z)if(pop(rmask(M,m)&z)&1)throw Error("unsafe");
 const actual=m-Math.log2(span(masks.map(x=>rmask(x,m))).length)-d;
 if(actual!==cyc-d)throw Error("construct mismatch");
 return {res:cyc-d,merges,parity,csizes:csizes.sort((a,b)=>a-b).join("+")};
}
function* comb(L,k,j=0,p=[]){if(p.length===k){yield p.slice();return;}for(let i=j;i<=L.length-(k-p.length);i++){p.push(L[i]);yield*comb(L,k,i+1,p);p.pop()}}
function* multi(L,k,j=0,p=[]){if(p.length===k){yield p.slice();return;}for(let i=j;i<L.length;i++){p.push(L[i]);yield*multi(L,k,i,p);p.pop()}}
let tally=[],fails=[];
for(const mode of ["simple","multi"]){for(let m=3;m<=(mode==="simple"?7:5);m++){
 let Gc=0,cases=0,app=0,pass=0,fail=0,merges=0,types={},pos=0;
 for(let n=mode==="simple"?2:1;n<=m-2;n++){
   const L=[];for(let a=0;a<n;a++)for(let b=mode==="simple"?a+1:a;b<n;b++)L.push([a,b]);
   for(const E of(mode==="simple"?comb(L,m):multi(L,m))){
     if(!conn(E,n))continue;Gc++;
     const g=gs(E,n),W=g.map(x=>rmask(x,m)),K=[];
     for(let z=1;z<(1<<m);z++)if(W.every(b=>!(pop(z&b)&1)))K.push(z);
     const seen=new Set();
     for(const Z of comb(K,3)){
       const S=span(Z);if(S.length!==8||seen.has(S.join()))continue;seen.add(S.join());cases++;
       const calc=formula(E,n,Z);if(!calc)continue;app++;types[calc.csizes]=(types[calc.csizes]||0)+1;merges+=calc.merges;
       const R=[];for(let x=0;x<(1<<m);x++)if(Z.every(z=>!(pop(x&z)&1)))R.push(x);
       const res=m-gmax(g,R,m)-3;if(res>0)pos++;
       if(res!==calc.res){fail++;if(fails.length<5)fails.push({E,Z,res,calc});}else pass++;
     }
   }
 }
 tally.push({mode,m,graphs:Gc,cases,app,pass,fail,merges,types,positiveResidual:pos});
}}
console.log(JSON.stringify({tally,fails},null,2));
if(fails.length||tally.reduce((a,x)=>a+x.pass,0)!==509||tally.reduce((a,x)=>a+x.merges,0)!==191||tally.reduce((a,x)=>a+x.positiveResidual,0)!==36)throw Error("unexpected exact result");
