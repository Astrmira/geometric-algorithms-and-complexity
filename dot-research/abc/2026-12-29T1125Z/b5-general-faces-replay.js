
"use strict";
// Finite independent support controls for the majority and planar face lemmas.
function ck(x,msg){if(!x)throw Error(msg);}
const N=16,P=8,ALL=(1<<16)-1,A=[];
for(let p=0;p<P;p++){let b=0;for(let x=0;x<N;x++)if(((x>>(p>>1))&1)===(p&1))b|=1<<x;A.push(b);}
const tri=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++){let z=(i&j)|(i&k)|(j&k);if(z!==i&&z!==j&&z!==k)tri.push([(1<<i)|(1<<j)|(1<<k),1<<z]);}
function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}
const paths=[];for(let p=0;p<P;p++)for(let q=0;q<P;q++)if(q!==p&&q!==(p^1))for(let r=0;r<P;r++)if(r!==p&&r!==q&&r!==(q^1))for(let s=0;s<P;s++)if(s!==p&&s!==q&&s!==r&&s!==(r^1))paths.push([p,q,r,s]);
let out={majorityBanks:0,unforcedMajorityBanks:0,triangleCandidates:0,threeSupportPathCandidates:0,disjointThreeSupportPaths:0,diagonalIncompatibilities:0,sameOrOppositeSharedLiteralChecks:0,adjacentDoubleRestrictions:0,sharedFiberAssignments:0,oneMatchQuadCandidates:0,oldWithTwoSupportQuadCandidates:0};
for(let W=1;W<=ALL;W++){
 let ok=true;for(let [q,b]of tri)if((W&q)===q&&!(W&b)){ok=false;break;}if(!ok)continue;
 out.majorityBanks++;
 let L=A.map(a=>a&W);if(L.some(x=>!x))continue;out.unforcedMajorityBanks++;
 let T=Array.from({length:P},(_,i)=>L.map(l=>l&L[i]));
 let impl=(p,q)=>(L[p]&~L[q])===0;
 for(let p=0;p<P;p++)for(let q=p+1;q<P;q++)for(let r=q+1;r<P;r++){
  let t0=T[p][q],t1=T[q][r],t2=T[r][p];
  if(t0&&t1&&t2){out.triangleCandidates++;ck((t0&t1)||(t1&t2)||(t2&t0),"support triangle disjoint");}
 }
 for(let [p,q,r,s]of paths){
  let a=T[p][q],b=T[q][r],c=T[r][s];
  if(a&&b&&c){
   out.threeSupportPathCandidates++;
   if(s===(p^1)){out.oneMatchQuadCandidates++;ck((a&b)||(b&c),"one-match quad survives");}
   if(T[p][r]){out.oldWithTwoSupportQuadCandidates++;ck(a&b,"two support + feasible endpoint old");}
   if((a&b)||(a&c)||(b&c))continue;
   out.disjointThreeSupportPaths++;
   ck(T[p][r]===0&&T[q][s]===0,"diagonal compatibility");
   out.diagonalIncompatibilities+=2;
   ck(impl(p,r^1)&&impl(q,s^1),"semantic reach orientation");
   // A literal route p -> r^1 (because p here denotes a required sign) and q -> s^1
   // cannot share any coordinate even with opposite signs.
   for(let x=0;x<P;x++)if(impl(p,x)&&impl(x,r^1)){
    ck(!(impl(q,x)&&impl(x,s^1)),"same-literal path intersection");
    ck(!(impl(q,x^1)&&impl(x^1,s^1)),"opposite-literal path intersection");
    out.sameOrOppositeSharedLiteralChecks+=2;
   }
  }
 }
 for(let p=0;p<P;p++)for(let q=0;q<P;q++)if(q!==(p&~1)&&q!==((p&~1)|1)){
  let a=T[p][q],b=T[p][q^1];
  if(a&&b){ck(!(a&b)&&(a|b)===L[p],"adjacent double cover");out.adjacentDoubleRestrictions++;out.sharedFiberAssignments+=pop(a|b);}
 }
}
// Explicit rotation controls, with edge type M=matching, S=suppressed old, C=old contact, H=hidden comparator.
const key=(a,b)=>a<b?a+"|"+b:b+"|"+a;
function auditFaces(edges,faces){
 let em=new Map(edges.map(([a,b,t])=>[key(a,b),t])),darts=new Set(),link=new Map(),V=new Set(),cnt={};
 for(let face of faces){
  let n=face.length,types=[];
  for(let i=0;i<n;i++){let a=face[i],b=face[(i+1)%n],p=face[(i+n-1)%n],k=a+">"+b;ck(em.has(key(a,b))&&!darts.has(k),"face dart");darts.add(k);V.add(a);types.push(em.get(key(a,b)));if(!link.has(a))link.set(a,new Map());ck(!link.get(a).has(p),"vertex dart duplicate");link.get(a).set(p,b);}
  let s=types.filter(x=>x==="S").length,m=types.filter(x=>x==="M").length;
  for(let i=0;i<n;i++)ck(!(types[i]==="S"&&types[(i+1)%n]==="S"&&types[(i+2)%n]==="S"),"three facial support sides");
  if(n===4)ck(s<=m,"four-face support vs match");
  if(n>4)ck(s-m<=3*(n-4),"long-face slack");
  let k=n+":"+types.sort().join("");cnt[k]=(cnt[k]||0)+1;
 }
 ck(darts.size===2*edges.length&&V.size-edges.length+faces.length===2,"sphere Euler");
 for(let [v,l]of link){let x=l.keys().next().value,seen=new Set();while(!seen.has(x)){seen.add(x);ck(l.has(x),"rotation missing");x=l.get(x);}ck(seen.size===l.size,"rotation disconnected");}
 return {vertices:V.size,edges:edges.length,faces:faces.length,faceTypes:cnt};
}
function edgesFrom(faces,types){let e=new Map();for(let f of faces)for(let i=0;i<f.length;i++){let a=f[i],b=f[(i+1)%f.length];let k=key(a,b);if(!e.has(k))e.set(k,[a,b,types[k]]);}return [...e.values()];}
let controls={};
// Four support words on a square, opposite-pair incompatible comparisons:
// one diagonal path inside, one outside. Remove comparator edges; each face has matching spurs.
let F=[["p","q","r","rp","pp"],["p","pp","rp","r","s"],["q","p","s","sp","qp"],["q","qp","sp","s","r"]],ty={};
for(let [a,b,t]of [["p","q","S"],["q","r","S"],["r","s","S"],["s","p","S"],["p","pp","M"],["q","qp","M"],["r","rp","M"],["s","sp","M"],["pp","rp","H"],["qp","sp","H"]])ty[key(a,b)]=t;
// Original full graph includes comparator chords; its face lengths are 5, no triple support.
controls.squareFull=auditFaces(edgesFrom(F,ty),F);
let G=[["p","q","r","rp","r","s","p","pp"],["q","p","s","sp","s","r","q","qp"]];
controls.squareAfterComparatorDeletion=auditFaces(edgesFrom(G,ty),G);
// Genuine opposite-double two-match quad.
let F2=[["p","q","qp","pp"],["q","p","pp","qp"]],ty2={};
for(let[a,b,t]of [["p","q","S"],["qp","pp","S"],["p","pp","M"],["q","qp","M"]])ty2[key(a,b)]=t;
controls.oppositeDoubleQuadrangle=auditFaces(edgesFrom(F2,ty2),F2);
// Genuine one-match one-support high-old quad; exterior includes bridge spurs.
let F1=[["p","pp","q","O"],["p","O","r","rp","r","O","q","qp","q","pp"]],ty1={};
for(let[a,b,t]of [["p","pp","M"],["pp","q","S"],["q","O","C"],["O","p","C"],["O","r","C"],["r","rp","M"],["q","qp","M"]])ty1[key(a,b)]=t;
controls.oneMatchOneSupportQuadrangle=auditFaces(edgesFrom(F1,ty1),F1);
// Two high old vertices alternating with two hidden poles; third-coordinate opposite contacts ensure disjointness.
let F0=[["p","A","q","B"],["p","B","rp","r","A"],["q","A","r","rp","B"]],ty0={};
for(let[a,b,t]of [["p","A","C"],["q","A","C"],["q","B","C"],["p","B","C"],["A","r","C"],["r","rp","M"],["rp","B","C"]])ty0[key(a,b)]=t;
// Add missing matches as spurs on two non-quadrangular faces.
F0[1].splice(1,0,"pp","p");ty0[key("p","pp")]="M";
F0[2].splice(1,0,"qp","q");ty0[key("q","qp")]="M";
controls.twoHighOldQuadrangle=auditFaces(edgesFrom(F0,ty0),F0);

function auditSigns(edges){
 let pairs=edges.filter(e=>e[2]==="M"),atom=new Map();
 for(let i=0;i<pairs.length;i++){atom.set(pairs[i][0],2*i);atom.set(pairs[i][1],2*i+1);}
 let words=[],old=new Map(),H=[];
 for(let[a,b,t]of edges){
  if(t==="S")words.push([atom.get(a),atom.get(b)]);
  if(t==="H")H.push([atom.get(a),atom.get(b)]);
  if(t==="C"){if(atom.has(a))[a,b]=[b,a];ck(atom.has(b)&&!atom.has(a),"bad contact");if(!old.has(a))old.set(a,[]);old.get(a).push(atom.get(b));}
 }
 words.push(...old.values());let W=[];
 let pos=(p,x)=>((x>>(p>>1))&1)===(p&1);
 for(let x=0;x<1<<pairs.length;x++)if(H.every(([a,b])=>!(pos(a,x)&&pos(b,x))))W.push(x);
 let traces=words.map(w=>W.filter(x=>w.every(p=>!pos(p,x))));
 let A=Array.from({length:2*pairs.length},(_,i)=>new Set([i]));
 for(let[a,b]of H){A[a].add(b^1);A[b].add(a^1);}
 for(let k=0;k<A.length;k++)for(let i=0;i<A.length;i++)if(A[i].has(k))for(let j of A[k])A[i].add(j);
 for(let i=0;i<words.length;i++)for(let j=0;j<words.length;j++){
  let overlap=traces[i].some(x=>traces[j].includes(x));
  let reach=words[i].some(a=>words[j].some(b=>A[a^1].has(b)));
  ck(overlap===(i===j)&&reach===(i!==j),"signed clique control");
 }
 return {pairs:pairs.length,old:words.length,bank:W.length,traceSizes:traces.map(x=>x.length),orderedReachChecks:words.length**2};
}
controls.squareFull.signs=auditSigns(edgesFrom(F,ty));
controls.oppositeDoubleQuadrangle.signs=auditSigns(edgesFrom(F2,ty2));
controls.oneMatchOneSupportQuadrangle.signs=auditSigns(edgesFrom(F1,ty1));
controls.twoHighOldQuadrangle.signs=auditSigns(edgesFrom(F0,ty0));
console.log(JSON.stringify({...out,controls},null,2));
