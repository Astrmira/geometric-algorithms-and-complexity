"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
const S={partitions:0,noSingletonPartitions:0,orientedPartitions:0,intervalBlocks:0,selfGapCases:0,threeBlockCases:0,alternatingInteriorCases:0,grayPairings:0,simpleGrayCycles:0,grayUniqueGapChecks:0,grayBijections:0,grayCrossingPartitions:0,grayReverseOrSelfObstructions:0,grayThreeBlockObstructions:0,grayAlternatingInteriorObstructions:0,exactThreeStates:0,exactSphereDarts:0};
const range=n=>[...Array(n).keys()];
let memo=new Map([[0,[[]]]]);
function partitions(n){
 if(memo.has(n))return memo.get(n);let out=[];
 // Block of 0 is a chosen subset; all complementary successive intervals
 // carry independent noncrossing partitions.
 for(let mask=0;mask<(1<<(n-1));mask++){
  let B=[0];for(let i=1;i<n;i++)if(mask>>(i-1)&1)B.push(i);let rem=[[]];
  for(let j=0;j<B.length;j++){
   let a=B[j]+1,b=j+1<B.length?B[j+1]:n,C=partitions(b-a),z=[];
   for(let P of rem)for(let Q of C)z.push(P.concat(Q.map(A=>A.map(x=>x+a))));rem=z;
  }for(let P of rem)out.push([B,...P]);
 }memo.set(n,out);return out;
}
function noCross(P,n){
 const owner=[];for(let i=0;i<P.length;i++)for(let j of P[i])owner[j]=i;
 // Noncrossing iff there is no A B A B alternating pair of blocks.
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(owner[a]!==owner[b])for(let c=b+1;c<n;c++)if(owner[c]===owner[a])for(let d=c+1;d<n;d++)if(owner[d]===owner[b])return false;
 return true;
}
function classify(P,s,n){
 ck(P.every(B=>B.length>=2),"singleton partition in classifier");
 let B=P.slice().sort((a,b)=>(a[a.length-1]-a[0])-(b[b.length-1]-b[0]))[0].slice().sort((a,b)=>a-b);
 ck(B[B.length-1]-B[0]===B.length-1,"no interval block");let i=B[0],k=B.length;
 if(s[i+1]===i)return "self";
 // A noncrossing directed cycle follows the polygon order or its reversal.
 ck(s[i]===i+1&&B.every((x,j)=>s[x]===B[(j+1)%k]),"noncyclic orientation");
 if(k===2)throw Error("two block not self");
 if(k===3){ck(s[i+1]===i+2&&s[i+2]===i,"triangle word conflict");return "three";}
 ck(s[i+1]===i+2&&s[i+2]===i+3,"not alternating");
 let e=[i,s[i+1]],f=[i+1,s[i+2]];ck(e[0]<f[0]&&f[0]<e[1]&&e[1]<f[1]&&s[i+1]!==i+1,"crossing/shared distinct");
 return "interior";
}
for(let n=3;n<=11;n++){
 let Ps=partitions(n);S.partitions+=Ps.length;
 for(let P of Ps){ck(noCross(P,n),"generator produced crossing");if(P.some(B=>B.length===1))continue;S.noSingletonPartitions++;
  let s=Array(n);
  function orient(j){
   if(j===P.length){S.orientedPartitions++;S.intervalBlocks++;let c=classify(P,s,n);if(c==="self")S.selfGapCases++;else if(c==="three")S.threeBlockCases++;else S.alternatingInteriorCases++;return;}
   let A=P[j],B=A.length===2?[A]:[A,A.slice().reverse()];for(let C of B){for(let k=0;k<C.length;k++)s[C[k]]=C[(k+1)%C.length];orient(j+1);}
  }orient(0);
 }
}
// Boolean cube Gray cycles using each flip coordinate twice. These have
// unique adjacent conflicts and saturated literal charges but cannot be
// cofacial when n>=4. Canonical paired positions quotient variable names.
for(let k=2;k<=7;k++){
 let n=2*k,d=new Int16Array(k),f=[];
 function rec(seen){
  if(f.length===n){
   S.grayPairings++;let state=0,W=[],V=new Set();for(let x of f){W.push(state);V.add(state);state^=1<<x;}ck(state===0,"Gray not closed");if(V.size!==n)return;S.simpleGrayCycles++;
   let P=[],Q=[];for(let i=0;i<n;i++){let r=f[i],w=W[i],z=W[(i+1)%n];ck((w^z)===(1<<r),"nonunique Gray flip");
    P[i]=2*r+((w>>r)&1);Q[(i+1)%n]=2*r+((z>>r)&1);S.grayUniqueGapChecks++;}
   ck(new Set(P).size===n&&new Set(Q).size===n,"not bijective");S.grayBijections++;
   let s=Q.map(x=>P.indexOf(x)),B=[],left=new Set(range(n));while(left.size){let x=left.values().next().value,a=[];do{a.push(x);ck(left.delete(x),"bad permutation");x=s[x];}while(left.has(x));ck(x===a[0],"cycle overlap");B.push(a);}
   ck(B.every(b=>b.length>=2),"simple Gray fixed point");
   if(!noCross(B,n)){S.grayCrossingPartitions++;return;}
   // Noncrossing block as a set does not alone imply its directed cycle
   // follows boundary order. A noncyclic order would itself cross.
   let valid=B.every(A=>{let b=A.slice().sort((a,b)=>a-b),inc=b.every((x,j)=>s[x]===b[(j+1)%b.length]),dec=b.every((x,j)=>s[x]===b[(j+b.length-1)%b.length]);return inc||dec;});
   if(!valid){S.grayCrossingPartitions++;return;}
   let c=classify(B.map(A=>A.slice().sort((a,b)=>a-b)),s,n);if(c==="self")S.grayReverseOrSelfObstructions++;else if(c==="three")S.grayThreeBlockObstructions++;else S.grayAlternatingInteriorObstructions++;return;
  }
  for(let x=0;x<=seen&&x<k;x++)if(d[x]<2){let neu=x===seen;d[x]++;f.push(x);rec(seen+(neu?1:0));f.pop();d[x]--;}
 }rec(0);
}
// Tight q-n=1 actual three-state chain, with all three old sites cofacial.
const E=[[0,1],[2,3],[1,2],[0,4],[1,5],[2,5],[3,6]],W=[[0],[1,2],[3]],tr=W.map(()=>[]);
for(let b=0;b<4;b++){let P=new Set([b&1,2+((b>>1)&1)]);if(P.has(1)&&P.has(2))continue;S.exactThreeStates++;W.forEach((w,i)=>{if(w.every(x=>!P.has(x)))tr[i].push(b);});}
ck(tr.every(x=>x.length===1)&&new Set(tr.flat()).size===3,"not K3");
const faces=[[1,2,5],[2,1,0,4,0,1,5,2,3,6,3]],ek=(a,b)=>a<b?a+","+b:b+","+a,D=new Set(),ED=new Set(E.map(a=>ek(...a))),rot=new Map();
ck(faces.some(f=>[4,5,6].every(x=>f.includes(x))),"not cofacial");
for(let f of faces)for(let i=0;i<f.length;i++){let u=f[i],v=f[(i+1)%f.length],w=f[(i+2)%f.length];ck(ED.has(ek(u,v))&&!D.has(u+">"+v),"bad face");D.add(u+">"+v);S.exactSphereDarts++;if(!rot.has(v))rot.set(v,new Map());ck(!rot.get(v).has(u),"bad rotation");rot.get(v).set(u,w);}
ck(D.size===2*E.length&&7-E.length+faces.length===2,"Euler");
for(let [v,A]of rot){let z=A.keys().next().value,s=z,c=0;do{z=A.get(z);c++;ck(c<=A.size,"rotation");}while(z!==s);ck(c===A.size,"split rotation");}
console.log(JSON.stringify(S,null,2));