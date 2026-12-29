'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)},key=(a,b)=>a<b?a+','+b:b+','+a,eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x)),eset=E=>new Set(E.map(e=>key(...e))),phys=(n,l)=>l<2*n?l>>1:n+l-2*n;
function faceWalk(rot,S=new Set){
 const seen=new Set,faces=[];let E=0;
 for(const[a,L]of rot){E+=L.length;for(const b of L)ok(rot.get(b)?.includes(a),'asymmetric dart')}
 E/=2;for(const[a,L]of rot)for(const b of L){const start=a+','+b;if(seen.has(start))continue;let u=a,v=b,F=[],length=0;
  do{const k=u+','+v;ok(!seen.has(k),'face repeated dart');seen.add(k);length++;if(S.has(v))F.push(v);const L=rot.get(v),i=L.indexOf(u),z=L[(i+L.length-1)%L.length];u=v;v=z}while(u!==a||v!==b);
  faces.push({length,ports:F});
 }
 return{V:rot.size,E,F:faces.length,euler:rot.size-E+faces.length,faces}
}
function canon(L){
 if(!L.length)return'';const W=[];for(let k=0;k<L.length;k++){W.push([...L.slice(k),...L.slice(0,k)].join(','));const R=[...L].reverse();W.push([...R.slice(k),...R.slice(0,k)].join(','))}return W.sort()[0]
}
function glue(A,B,reverse=false){
 const R=new Map([...A].map(([a,L])=>[a,[...L]]));
 for(const[a,l]of B){const L=reverse?[...l].reverse():[...l];if(R.has(a))R.get(a).push(...L);else R.set(a,L)}return R;
}
function squares(n,E){
 const H=Array.from({length:n},()=>new Set);for(const[a,b]of E){H[a].add(b);H[b].add(a)}let d=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let c=0;for(const v of H[a])if(H[b].has(v))c++;d+=c*(c-1)/2}return d/2;
}
function wheel(k,offset,perm){
 const rim=Array.from({length:k},(_,i)=>offset+i),center=offset+k,rot=new Map,base=[];
 for(let i=0;i<k;i++){rot.set(rim[i],[rim[(i+k-1)%k],perm[i],rim[(i+1)%k],center]);rot.set(perm[i],[rim[i]]);base.push([rim[i],rim[(i+1)%k]],[center,rim[i]])}
 rot.set(center,[...rim]);let next=center+1,E=[];
 const contracted=new Map(rim.map((x,i)=>[x,i]));contracted.set(center,k);
 for(const[a,b]of base){const v=next++;E.push([a,v],[v,b]);rot.set(a,rot.get(a).map(x=>x===b?v:x));rot.set(b,rot.get(b).map(x=>x===a?v:x));rot.set(v,[a,b]);contracted.set(v,contracted.get(a))}
 for(let i=0;i<k;i++)E.push([perm[i],rim[i]]);
 const R=faceWalk(rot,new Set(perm));ok(R.euler===2,'wheel piece not plane');const F=R.faces.filter(f=>f.ports.length===k);ok(F.length===1&&canon(F[0].ports)===canon(perm),'wheel exterior order');
 return{rot,E,next,rim,center,contracted,order:F[0].ports};
}
function perms(a){if(!a.length)return[[]];const R=[];for(let i=0;i<a.length;i++)for(const b of perms([...a.slice(0,i),...a.slice(i+1)]))R.push([a[i],...b]);return R}
function wheelOrders(){
 const out=[];for(let k=4;k<=7;k++){
  const P=Array.from({length:k},(_,i)=>i),A=wheel(k,k,P);let count=0,compatible=0,plane=0,nonplane=0,maxGenus=0,faceWalks=0;
  for(const p of perms(P)){
   const B=wheel(k,A.next,p),same=canon(P)===canon(p);const a=faceWalk(glue(A.rot,B.rot)),b=faceWalk(glue(A.rot,B.rot,true));const yes=a.euler===2||b.euler===2;
   ok(same===yes,'wheel cyclic order vs glued Euler mismatch');count++;if(same)compatible++;if(yes)plane++;else nonplane++;
   maxGenus=Math.max(maxGenus,(2-Math.max(a.euler,b.euler))/2);faceWalks+=2;
  }
  ok(compatible===2*k,'cyclic order count');out.push({k,count,compatible,plane,nonplane,faceWalks,maxGenus});
 }return out;
}
function verifyMinor(E,groups,L,R){
 const G=groups.map(a=>new Set(a)),assigned=new Set;
 for(const S of G){for(const v of S){ok(!assigned.has(v),'minor branch overlaps');assigned.add(v)}const q=[...S][0],seen=new Set([q]),Q=[q];for(let k=0;k<Q.length;k++)for(const[a,b]of E){if(a===Q[k]&&S.has(b)&&!seen.has(b)){seen.add(b);Q.push(b)}if(b===Q[k]&&S.has(a)&&!seen.has(a)){seen.add(a);Q.push(a)}}ok(seen.size===S.size,'minor branch disconnected')}
 const E2=new Set;for(const[a,b]of E){const x=G.findIndex(S=>S.has(a)),y=G.findIndex(S=>S.has(b));if(x>=0&&y>=0&&x!==y)E2.add(key(x,y))}
 for(const a of L)for(const b of R)ok(E2.has(key(a,b)),'missing K33 branch edge');
 return{groups,L,R,crossEdges:L.length*R.length}
}
function wheelCounter(){
 const P=[0,1,2,3],A=wheel(4,4,P),B=wheel(4,A.next,[0,2,1,3]),n=B.next,E=[...A.E,...B.E];
 ok(n===30&&E.length===40&&squares(n,E)===0,'wheel demand control inventory wrong');
 const map=new Map([...A.contracted].map(([x,v])=>[x,v]));for(const[x,v]of B.contracted)map.set(x,v+5);for(let i=0;i<4;i++)map.set(i,i);
 const actual=E.filter(([a,b])=>map.get(a)!==map.get(b)).map(([a,b])=>[map.get(a),map.get(b)]),uniq=[...eset(actual)].map(s=>s.split(',').map(Number));
 ok(uniq.length===20,'wheel suppression wrong');const M=verifyMinor(uniq,[[2,3],[5,9],[7],[0,1,4],[6],[8]],[0,1,2],[3,4,5]);
 return{n,edges:E.length,squares:0,orderA:A.order,orderB:B.order,minor:M,gluedEuler:[faceWalk(glue(A.rot,B.rot)).euler,faceWalk(glue(A.rot,B.rot,true)).euler]}
}
function project(n,t,w){
 const N=2*(n+t),g=Array.from({length:N},()=>[]),E=new Set;
 for(const[a,b]of w){g[a].push(b^1);g[b].push(a^1)}
 for(let a=0;a<n;a++){const Q=[2*a],S=new Set(Q);for(let k=0;k<Q.length;k++)for(const v of g[Q[k]])if(!S.has(v)){S.add(v);Q.push(v)}ok(!S.has(2*a+1),'old self reach');for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return E;
}
function finiteSurcharge(){
 const n=12,pa=[0,1,2,3],pb=[0,2,1,3],E=[],w=[],A=new Map,B=new Map,Su=new Set(pa);
 for(let i=0;i<4;i++){E.push([4+i,4+(i+1)%4],[8+i,8+(i+1)%4],[pa[i],4+i],[pb[i],8+i]);
  B.set(8+i,[8+(i+3)%4,pb[i],8+(i+1)%4]);B.set(pb[i],[8+i]);A.set(4+i,[pa[i],n+(i%2===0?1:0)]);A.set(pa[i],[4+i]);
  w.push([2*(8+i),2*(8+(i+1)%4)],[2*pa[i],2*(4+i)],[2*pb[i],2*(8+i)],[2*(4+i),2*n+(i%2===0?1:0)])
 }
 ok(squares(n,E)===2,'square port example crossed squares');
 const map=v=>v<4?v:v<8?v-4:v-4,uniq=[...eset(E.filter(([a,b])=>map(a)!==map(b)).map(([a,b])=>[map(a),map(b)]))].map(s=>s.split(',').map(Number));
 const minor=verifyMinor(uniq,[[1,6],[3],[4],[0],[2,5],[7]],[0,1,2],[3,4,5]);
 let rot=null,maskFound=-1,orderA=null,orderB=null;
 A.set(n,[5,7,n+1]);A.set(n+1,[4,6,n]);
 const Bface=faceWalk(B,Su).faces.find(f=>f.ports.length===4);ok(Bface,'B coface absent');
 for(let m=0;m<4;m++){
  const Ar=new Map([...A].map(([a,L])=>[a,[...L]]));if(m&1)Ar.set(n,[...Ar.get(n)].reverse());if(m&2)Ar.set(n+1,[...Ar.get(n+1)].reverse());
  const F=faceWalk(Ar,Su);ok(F.euler===2&&F.faces.length===1,'A split tree not plane');
  if(canon(F.faces[0].ports)!==canon(Bface.ports))continue;
  for(const rev of[false,true]){const G=glue(Ar,B,rev),R=faceWalk(G);if(R.euler===2){rot=G;maskFound=m;orderA=F.faces[0].ports;orderB=Bface.ports;break}}
  if(rot)break;
 }
 ok(rot&&eq(project(n,1,w),eset(E)),'one-pair ordered gluing failed');
 const actualE=eset(w.map(e=>e.map(l=>phys(n,l))));actualE.add(key(n,n+1));
 for(const[a,L]of rot)for(const b of L)ok(actualE.has(key(a,b)),'nonphysical rotation edge');
 const R=faceWalk(rot);ok(R.E===actualE.size&&R.V===n+2&&R.euler===2,'wrong paid plane graph');
 return{n,demandEdges:E.length,squares:2,ordinaryLocalCosts:[0,0],globalOpt:1,orderA,orderB,maskFound,actual:{V:R.V,E:R.E,F:R.F,euler:R.euler},zeroPairMinor:minor};
}
function multiplicity(){
 const cases=[];for(let k=3;k<=6;k++)for(let r=3;r<=6;r++){
  const E=[],G=[],L=Array.from({length:k},(_,i)=>i);let n=k;
  for(let i=0;i<r;i++){const c=n++,privateSet=[c];for(let s=0;s<k;s++){const a=n++;E.push([s,a],[a,c]);privateSet.push(a)}G.push(privateSet)}
  ok(squares(n,E)===0,'crossed square in star-arm graph');
  for(let i=0;i<r;i++)for(const s of L)ok(E.some(([a,b])=>a===s&&G[i].includes(b)),'missing separator neighbor');
  verifyMinor(E,[...L.slice(0,3).map(x=>[x]),...G.slice(0,3)],[0,1,2],[3,4,5]);cases.push({k,r,n,edges:E.length,minor:true})
 }return cases;
}
function run(){return{wheelOrders:wheelOrders(),wheelCounter:wheelCounter(),finiteSurcharge:finiteSurcharge(),multiplicity:multiplicity()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
