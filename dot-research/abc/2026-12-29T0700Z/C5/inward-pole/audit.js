
function audit(Z) {
const require=(c,s)=>{if(!c)throw Error(s)};
const A=x=>x<0n?-x:x;
const P=Z.P.map(p=>{let [x,y]=p.map(BigInt),q=x*x+y*y;return [2n*x,2n*y,q-1n,q+1n]});
const bitcount=m=>{let n=0;while(m){n+=m&1;m>>=1}return n}
const M=BigInt(Z.M), masks=[[],[]];
let strictDiskSigns=0,radialSigns=0,radonCoordinates=0;
let pairSets=0,tripleSets=0,wrappedFives=0;
require(P.length===9 && M>=2n,"bad configuration");
for(let k=0;k<2;k++)for(const [mask0,score] of Object.entries(k?Z.triples:Z.pairs)){
 const mask=Number(mask0), [a,b,c,d]=score.map(BigInt);
 require(d>0n && A(c+d)<M-1n,"invalid universal bound");
 const l=[a,b,-c-d,c-d];
 require(bitcount(mask)===2+k,"bad mask size");let found=0;
 for(let i=0;i<P.length;i++){
  const s=l.reduce((t,x,j)=>t+x*P[i][j],0n);
  require(s!==0n,"sphere tie"); if(s>0n)found|=1<<i;strictDiskSigns++;
 }
 require(found===mask,"wrong lifted disk mask");masks[k].push(mask);
 // Each probe uses a rational ball of F(x)=1-||x||²+alpha L(x)>0.
 for(const Q of [M,M*10n**3n,M*10n**12n,M*10n**100n]){
  // At old unit points, clear the positive denominator of alpha.
  const K=k?1n:4n*Q*(d+A(c+d)+1n); // alpha=1/K.
  let full=0;
  for(let i=0;i<P.length;i++){
   const N=P[i][3],X=P[i].slice(0,3);
   require(X.reduce((t,x)=>t+x*x,0n)===N*N,"point not on unit sphere");
   // Multiply the power score by K*N²; recompute affine and quadratic terms.
   const s=K*(N*N-X.reduce((t,x)=>t+x*x,0n))+l.slice(0,3).reduce((t,x,j)=>t+x*X[j]*N,0n)+l[3]*N*N;
   require(s!==0n,"power tie"); if(s>0n)full|=1<<i;radialSigns++;
  }
  const q=Q-1n, s=K*(Q*Q-q*q)+l[2]*q*Q+l[3]*Q*Q;
  require(s!==0n,"new point tie");if(s>0n)full|=1<<9;radialSigns++;
  require(full===(mask|(k?0:1<<9)),"wrong finite ball trace");
  const rad=4n*K*K+4n*K*l[3]+l.slice(0,3).reduce((t,x)=>t+x*x,0n);
  require(rad>0n,"nonpositive radius");
 }
}
for(let m=0;m<1<<9;m++){
 if(bitcount(m)===4){require(masks[0].some(t=>(t&m)===t),"uncovered four");pairSets++}
 if(bitcount(m)===5){require(masks[1].some(t=>(t&m)===t),"uncovered five");tripleSets++}
}
for(let m=0;m<1<<10;m++)if(bitcount(m)===5){
 require(masks[1].some(t=>(t&m)===t)||(m&512)&&masks[0].some(t=>(t&m)===t),"uncovered full five");wrappedFives++;
}
const F=Z.safe4.reduce((m,i)=>m|1<<i,0), seen=new Set;
require(bitcount(F)===4,"bad safe four");
for(const C of Z.radon){
 const t=C.t.reduce((m,i)=>m|1<<i,0), W=C.w.map(BigInt);
 require((t&F)===t&&bitcount(t)===3&&!seen.has(t),"wrong Radon target");seen.add(t);
 require(W.some(x=>x>0n)&&W.some(x=>x<0n),"one-sided relation");
 require(C.I.every((i,j)=>W[j]===0n||(W[j]>0n)===Boolean(t&(1<<i))),"wrong Radon signs");
 for(let h=0;h<4;h++){require(W.reduce((u,w,j)=>u+w*P[C.I[j]][h],0n)===0n,"nonzero Radon coordinate");radonCoordinates++}
}
require(seen.size===4,"Radon coverage incomplete");
return {pairCount:masks[0].length,tripleCount:masks[1].length,strictDiskSigns,pairSets,tripleSets,wrappedFives,radialSigns,radonCoordinates,probeDenominators:[M,M*10n**3n,M*10n**12n,M*10n**100n].map(String)};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(JSON.parse(require("fs").readFileSync(process.argv[2]||"certificate.json","utf8"))),null,2));