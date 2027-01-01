
"use strict";
function assert(x,msg="assert"){if(!x)throw Error(msg)}
const B=x=>BigInt(x),abs=x=>x<0n?-x:x,sig=x=>x>0n?1:x<0n?-1:0;
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function comb(n,k){let S=[];function go(i,a){if(a.length===k){S.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);go(j+1,a);a.pop()}}go(0,[]);return S}
function det(M){if(!M.length)return 1n;let A=M.map(x=>x.slice()),n=A.length,sign=1n,old=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&A[p][k]===0n)p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign}let z=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=A[i][j]*z-A[i][k]*A[k][j];assert(t%old===0n);A[i][j]=t/old}for(let i=k+1;i<n;i++)A[i][k]=0n;old=z}return sign*A[n-1][n-1]}
function kerRows(A){return A.map((_,i)=>(i%2?-1n:1n)*det(A.filter((_,j)=>j!==i)))}
function support(A){let n=A[0].length;return Array.from({length:n},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))))}
function key(a){return a.join(",")}
function Pset(n,m){let parts=[];function go(A,blocks){if(!A.length){parts.push(blocks.slice());return}for(let I of comb(A.length-1,m-1)){let S=[A[0],...I.map(i=>A[i+1])];blocks.push(S);go(A.filter(a=>!S.includes(a)),blocks);blocks.pop()}}go(Array.from({length:n},(_,i)=>i),[]);return parts}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function prim(v){let g=v.reduce((s,x)=>gcd(s,x),0n);assert(g>0n);return v.map(x=>x/g)}
function cross(a,b){return a[0]*b[1]-a[1]*b[0]}
function kbig(v){return v.map(String).join(",")}

function allFacets(P){
 const F=[];for(let I of comb(P.length,4)){let c=support(I.map(i=>P[i]));if(c.every(x=>x===0n))continue;
 let o=P.filter((_,i)=>!I.includes(i)).map(r=>dot(c,r));if(o.every(x=>x>0n)||o.every(x=>x<0n))F.push(I);
 }return F
}
function rank(A){
 if(!A.length||!A[0].length)return 0;
 A=A.map(a=>a.map(BigInt));let m=A.length,n=A[0].length,r=0;
 for(let j=0;j<n&&r<m;j++){
  let i=r;while(i<m&&!A[i][j])i++;if(i===m)continue;
  [A[i],A[r]]=[A[r],A[i]];let z=A[r][j];
  for(let k=r+1;k<m;k++)if(A[k][j]){
    let w=A[k][j],g=gcd(z,w),zz=z/g,ww=w/g;
    for(let l=j;l<n;l++)A[k][l]=zz*A[k][l]-ww*A[r][l];
    let h=A[k].slice(j+1).reduce((s,x)=>gcd(s,x),0n);if(h>1n)for(let l=j+1;l<n;l++)A[k][l]/=h;
  }r++;
 }return r
}
function zeros(a,b){return Array.from({length:a},()=>Array(b).fill(0))}
function qrank(S,DA,DB,ra,rb,ea,eb,ta,tb){
 let M=[];
 for(let i=0;i<ea;i++)M.push([...S[i],...DA[i]]);
 for(let i=0;i<tb;i++)M.push([...DB.map(row=>row[i]),...Array(ta).fill(0)]);
 let r=rank(M)-ra-rb;assert(r>=0);return r;
}
function edge(a,b){return a<b?a+","+b:b+","+a}
function faceList(F,k){return [...new Set(F.flatMap(T=>comb(T.length,k).map(I=>key(I.map(i=>T[i])))))].map(x=>x.split(",").map(Number))}
function components(V,E){
 let G=new Map(V.map(v=>[v,[]]));for(let [a,b] of E){G.get(a).push(b);G.get(b).push(a)}
 let used=new Set(),c=0;for(let a of V)if(!used.has(a)){c++;used.add(a);let Q=[a];for(let i=0;i<Q.length;i++)for(let b of G.get(Q[i]))if(!used.has(b)){used.add(b);Q.push(b)}}
 return c
}
function incidence(E,T){let map=new Map(E.map((x,i)=>[key(x),i])),D=zeros(E.length,T.length);
 for(let j=0;j<T.length;j++){let [a,b,c]=T[j];D[map.get(edge(a,b))][j]++;D[map.get(edge(a,c))][j]--;D[map.get(edge(b,c))][j]++}
 return D;
}
function section(n,F,E,T,A){
 let a=new Set(A),B=Array.from({length:n},(_,i)=>i).filter(i=>!a.has(i)),ib=new Set(B),faces=[],M=new Map(),V=new Set(),Vlinks=new Map();
 let EA=E.filter(e=>e.every(i=>a.has(i))),EB=E.filter(e=>e.every(i=>ib.has(i)));
 let TA=T.filter(e=>e.every(i=>a.has(i))),TB=T.filter(e=>e.every(i=>ib.has(i)));
 let eA=new Map(EA.map((e,i)=>[key(e),i])),eB=new Map(EB.map((e,i)=>[key(e),i]));
 let heavyA=[],heavyB=[],occA=Array(EA.length).fill(0),occB=Array(EB.length).fill(0);
 for(let q of F){
  let AA=q.filter(i=>a.has(i)),BB=q.filter(i=>ib.has(i));if(!AA.length||!BB.length)continue;
  let C=AA.length===3?AA.map(i=>i*n+BB[0]):BB.length===3?BB.map(i=>AA[0]*n+i):[AA[0]*n+BB[0],AA[1]*n+BB[0],AA[1]*n+BB[1],AA[0]*n+BB[1]];
  let idx=faces.length;faces.push({C,AA,BB,s:0});
  for(let j=0;j<C.length;j++){let u=C[j],v=C[(j+1)%C.length],e=edge(u,v);V.add(u);let L=M.get(e)||[];L.push({f:idx,d:u<v?1:-1});M.set(e,L);let Q=Vlinks.get(u)||[];Q.push([C[(j+C.length-1)%C.length],v]);Vlinks.set(u,Q);}
  if(AA.length===3){heavyA.push(AA);for(let I of comb(3,2))occA[eA.get(key(I.map(i=>AA[i]))) ]++}
  if(BB.length===3){heavyB.push(BB);for(let I of comb(3,2))occB[eB.get(key(I.map(i=>BB[i]))) ]++}
 }
 assert(faces.length>0&&[...M.values()].every(L=>L.length===2));
 for(let [v,L] of Vlinks){let W=[...new Set(L.flat())];assert(components(W,L)===1);assert(W.every(w=>L.filter(e=>e.includes(w)).length===2),"link cycle")}
 let adj=faces.map(()=>[]);for(let L of M.values()){let [x,y]=L;adj[x.f].push([y.f,-x.d*y.d]);adj[y.f].push([x.f,-x.d*y.d]);}
 let r=0,g=0,componentGenera=[];
 for(let i=0;i<faces.length;i++)if(!faces[i].s){r++;faces[i].s=1;let Q=[i],verts=new Set(),edges=new Set();for(let h=0;h<Q.length;h++){let j=Q[h],f=faces[j];for(let k=0;k<f.C.length;k++){verts.add(f.C[k]);edges.add(edge(f.C[k],f.C[(k+1)%f.C.length]))}
  for(let [k,d] of adj[j]){let want=f.s*d;if(!faces[k].s){faces[k].s=want;Q.push(k)}else assert(faces[k].s===want)}
 }let chi=verts.size-edges.size+Q.length;assert(chi%2===0&&chi<=2);let z=1-chi/2;g+=z;componentGenera.push(z);}
 assert(2*r-2*g===V.size-M.size+faces.length);
 const uniq=A=>[...new Set(A.map(key))].map(x=>x.split(",").map(Number));
 let HA=uniq(heavyA),HB=uniq(heavyB),DA=incidence(EA,TA),DB=incidence(EB,TB),DHA=incidence(EA,HA),DHB=incidence(EB,HB);
 let ra=rank(DA),rb=rank(DB),rha=rank(DHA),rhb=rank(DHB),ca=components(A,EA),cb=components(B,EB);
 let ba=EA.length-A.length+ca-ra,bb=EB.length-B.length+cb-rb;
 assert(ba===g&&bb===g&&r===ca+cb-1,"genus Betti");
 assert(occA.every(x=>x%2===0)&&occB.every(x=>x%2===0),"even heavy incidence");
 const flux=zeros(n,n),S=zeros(EA.length,EB.length),boundaryA=Array(EA.length).fill(0),boundaryB=Array(EB.length).fill(0);
 let m22=0,mClosed22=0;
 for(let f of faces){let {AA,BB,s}=f;
   if(AA.length===2){let ia=eA.get(key(AA)),ib=eB.get(key(BB));assert(S[ia][ib]===0);S[ia][ib]=s;m22++;
     for(let i=0;i<2;i++)for(let j=0;j<2;j++)flux[AA[i]][BB[j]]+=s*((i+j)%2?-1:1);
     if(!occA[ia]&&!occB[ib]){mClosed22++;assert(g>0,"sphere closed ribbon crosses");}
   }else{
     let Q=AA.length===3?AA:BB,idx=AA.length===3?eA:eB,bd=AA.length===3?boundaryA:boundaryB;
     let [x,y,z]=Q;bd[idx.get(edge(x,y))]+=s;bd[idx.get(edge(x,z))]-=s;bd[idx.get(edge(y,z))]+=s;
   }
 }
 assert(flux.every(R=>R.every(x=>x===0)),"vertex flux zero");
 assert(boundaryA.every(x=>x===0)&&boundaryB.every(x=>x===0),"heavy oriented triangle chain cycle");
 let rs=rank(S),closed=rank(S.filter((_,i)=>!occA[i]).map(R=>R.filter((_,j)=>!occB[j])));
 let localRank=qrank(S,DHA,DHB,rha,rhb,EA.length,EB.length,HA.length,HB.length),fullRank=qrank(S,DA,DB,ra,rb,EA.length,EB.length,TA.length,TB.length);
 assert(closed<=g&&localRank<=2*g&&fullRank===g,"rank duality");
 assert(rs<=rha+rhb+2*g&&rs<=EA.length-A.length+ca+EB.length-B.length+cb,"rank flux bound");
 let Mtri=heavyA.length+heavyB.length,pairs=occA.filter(x=>x>0).length+occB.filter(x=>x>0).length;
 assert(2*pairs<=3*Mtri);if(g===0)assert(mClosed22===0);
 return {r,g,sectionVertices:V.size,sectionEdges:M.size,sectionFaces:faces.length,m22,mClosed22,Mtri,pairs,rs,closed,localRank,fullRank,ga:ba,gb:bb};
}
let seed=772917;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function poly(n,mode){for(let tries=1;;tries++){let P=mode==="shadow"?Array.from({length:n},(_,i)=>[1n,B(i),B(i*i),B(rnd()%100003)-50001n,B(rnd()%100019)-50009n]):Array.from({length:n},()=>{let v=Array.from({length:3},()=>B(rnd()%101)-50n),q=dot(v,v);return [q+1n,...v.map(x=>2n*x),q-1n]});
 if(comb(n,5).every(I=>det(I.map(i=>P[i]))!==0n))return P;assert(tries<50);
}}
function analyze(P,mode,onlyA=null){
 let n=P.length,F=allFacets(P),E=faceList(F,2),T=faceList(F,3);
 assert(T.every(I=>F.filter(Q=>I.every(i=>Q.includes(i))).length===2));assert(F.length===E.length-n);
 let R={mode,n,facets:F.length,partitions:0,genusCounts:{},totalS2:0,totalClosed:0,totalMtri:0,totalPairs:0,maxG:0,maxLocalRank:0,maxClosedRank:0,maxR:0,multiComponents:0,nonzeroExact:0,maxGap:0};
 function check(A){let s=section(n,F,E,T,A);R.partitions++;R.genusCounts[s.g]=(R.genusCounts[s.g]||0)+1;R.totalS2+=s.m22;R.totalClosed+=s.mClosed22;R.totalMtri+=s.Mtri;R.totalPairs+=s.pairs;R.maxG=Math.max(R.maxG,s.g);R.maxLocalRank=Math.max(R.maxLocalRank,s.localRank);R.maxClosedRank=Math.max(R.maxClosedRank,s.closed);R.maxR=Math.max(R.maxR,s.r);if(s.r>1)R.multiComponents++;if(s.fullRank>0)R.nonzeroExact++;R.maxGap=Math.max(R.maxGap,s.localRank-s.fullRank);return s;}
 if(onlyA!==null)R.special=check(onlyA);
 else for(let mask=1;mask<(1<<n)-1;mask+=2){let A=Array.from({length:n},(_,i)=>i).filter(i=>(mask>>i)&1);check(A);}
 R.coords=P.map(r=>r.map(String));return R;
}

function avg(P){
 let den=P.reduce((d,r)=>d*r[0],1n),num=Array.from({length:4},(_,j)=>P.reduce((s,r)=>s+r[j+1]*(den/r[0]),0n));
 return prim([den*B(P.length),...num]);
}
function midpoint(p,q){return prim([2n*p[0]*q[0],...p.slice(1).map((x,i)=>x*q[0]+q[i+1]*p[0])])}
function beyond(p,o,D){return prim([D*p[0]*o[0],...p.slice(1).map((x,i)=>(D+1n)*x*o[0]-o[i+1]*p[0])])}
function orientedNormals(P,F,o){
 return F.map(I=>{let c=support(I.map(i=>P[i]));assert(c.some(x=>x!==0n));if(dot(c,o)<0n)c=c.map(x=>-x);assert(dot(c,o)>0n);
 assert(P.every((q,i)=>I.includes(i)?dot(c,q)===0n:dot(c,q)>0n),"strict actual support");
 return prim(c)});
}
function stellarEdge(P,F,o,e,N){
 let x=midpoint(P[e[0]],P[e[1]]),D=2n,halves=1,y,vis=F.map(I=>e.every(i=>I.includes(i)));
 assert(vis.some(x=>x));
 for(;;){y=beyond(x,o,D);if(N.every((c,j)=>vis[j]?dot(c,y)<0n:dot(c,y)>0n))break;D*=2n;halves++;assert(halves<100000);}
 let u=P.length;P.push(y);let NF=[];
 for(let j=0;j<F.length;j++)if(vis[j]){for(let p of e)NF.push(F[j].filter(i=>i!==p).concat(u).sort((x,y)=>x-y));}else NF.push(F[j]);
 assert(new Set(NF.map(key)).size===NF.length);
 return {F:NF,N:orientedNormals(P,NF,o),halves,v:u};
}
function collar(k){
 let n=2*k,P=Array.from({length:n},(_,i)=>[1n,B(i),B(i*i),B(i)**3n,B(i)**4n]),F=allFacets(P),o=avg(P),N=orientedNormals(P,F,o),A0=Array.from({length:k},(_,i)=>2*i),B0=Array.from({length:k},(_,i)=>2*i+1),Aset=new Set(A0),Bset=new Set(B0),C=[],D=[],steps=[];
 let X=faceList(F,2).filter(e=>Aset.has(e[0])!==Aset.has(e[1]));
 for(let e of X){let r=stellarEdge(P,F,o,e,N);F=r.F;N=r.N;C.push(r.v);steps.push({e,v:r.v,halves:r.halves});}
 let Cset=new Set(C),Y=faceList(F,2).filter(e=>(Cset.has(e[0])&&Bset.has(e[1]))||(Cset.has(e[1])&&Bset.has(e[0])));
 for(let e of Y){let r=stellarEdge(P,F,o,e,N);F=r.F;N=r.N;D.push(r.v);steps.push({e,v:r.v,halves:r.halves});}
 let E=faceList(F,2),T=faceList(F,3);assert(T.every(I=>F.filter(Q=>I.every(i=>Q.includes(i))).length===2));assert(F.length===E.length-P.length);
 let A=A0.concat(C),R=section(P.length,F,E,T,A),g=(k-1)*(k-2)/2;
 assert(R.g===g&&R.fullRank===g&&R.localRank===2*g,"sharp local quotient");
 let maxBits=Math.max(...P.flat().map(x=>abs(x).toString(2).length));
 return {k,vertices:P.length,facets:F.length,C:C.length,D:D.length,maxBits,steps,R,coords:P.map(r=>r.map(String)),facetLabels:F};
}
let result=[collar(3),collar(4)];
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
