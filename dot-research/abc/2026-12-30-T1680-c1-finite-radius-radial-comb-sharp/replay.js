"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const bitlen=x=>abs(x).toString(2).length,mn=(x,y)=>x.cmp(y)<=0?x:y;
let rnd=78412432;const rng=n=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return (rnd>>>5)%n};
function* comb(n,k,s=0,a=[]){if(k===0){yield a.slice();return}for(let i=s;i<=n-k;i++){a.push(i);yield* comb(n,k-1,i+1,a);a.pop()}}
let exactDetChecks=0,nestedInclusionChecks=0,nestedCoverageChecks=0;
function det(M){let a=M.map(r=>r.slice()),n=a.length,s=1n,d=1n;if(n===0)return 1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&a[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[a[i],a[k]]=[a[k],a[i]];s=-s}let p=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let z=a[i][j]*p-a[i][k]*a[k][j];A(z%d===0n,'exact Bareiss divisor');a[i][j]=z/d}a[i][k]=0n;}d=p;}return s*a[n-1][n-1]}
function rows(cent){let D=1n;for(let a of cent)for(let x of a)if(x.b>D)D=x.b;let U=[];for(let a of cent){let z=a.map(x=>{A(D%x.b===0n,'common dyadic denominator');return x.a*(D/x.b)});U.push([D*D,z[0]*D,z[1]*D,z[2]*D,z.reduce((s,x)=>s+x*x,0n)])}return {U,D};}
function generic(cent){let {U}=rows(cent);for(let ix of comb(U.length,4)){exactDetChecks++;if(det(ix.map(i=>U[i].slice(0,4)))===0n)return false}for(let ix of comb(U.length,5)){exactDetChecks++;if(det(ix.map(i=>U[i]))===0n)return false}return true}
function bitCount(x){let c=0;while(x){x&=x-1;c++}return c}


const res={allHemisphereRays:0,strictHemisphereSigns:0,reverseFixedRadiusQueries:0,reverseFixedRadiusPowers:0,unitDirectionChecks:0,sampledPhysicalQueries:0,sampledPhysicalPowers:0,fixedRadiusSuffixChecks:0,rankTreeSplitChecks:0,rankTreeDecompositionChecks:0,copyLowerPhysicalQueries:0,copyLowerPhysicalPowers:0,sharedRadiusChecks:0,copyIsolationChecks:0,copyTransversalChecks:0,banks:[],copy:null};
function planarBank(n,mode){
 for(let at=0;at<30;at++){let P=Array.from({length:n},(_,i)=>mode===0?v(rng(401)-200,rng(401)-200):v(i+1,(i+1)*(i+1)));if(mode===1)for(let i=n-1;i>0;i--){let j=rng(i+1);[P[i],P[j]]=[P[j],P[i]]}
  if(P.some((a,i)=>P.some((b,j)=>i!==j&&a[0].eq(b[0]))))continue;let ok=true;for(let ix of comb(n,3)){let a=P[ix[0]],b=P[ix[1]],c=P[ix[2]];if(b[0].sub(a[0]).mul(c[1].sub(a[1])).eq(b[1].sub(a[1]).mul(c[0].sub(a[0])))){ok=false;break}}if(ok)return P;
 }throw Error('generic planar bank unavailable')
}
function hemispheres(D){
 let n=D.length,H=new Map(),FULL=(1<<n)-1;
 for(let [i,j] of comb(n,2)){let c=cross(D[i],D[j]);A(!norm(c).eq(0),'generic hemisphere ray');let aa=norm(D[i]),bb=dot(D[i],D[j]),cc=norm(D[j]),dd=aa.mul(cc).sub(bb.pow(2));A(dd.cmp(0)>0,'positive Gram determinant');
   for(let sg of [-1,1])for(let si of [-1,1])for(let sj of [-1,1]){let ray=scale(c,q(sg)),w=add(scale(D[i],cc.mul(si).sub(bb.mul(sj)).div(dd)),scale(D[j],aa.mul(sj).sub(bb.mul(si)).div(dd))),g=add(ray,scale(w,dyad(24))),mask=0;A(dot(w,D[i]).eq(si)&&dot(w,D[j]).eq(sj),'exact two boundary direction perturbation');
    for(let k=0;k<n;k++){let x=dot(g,D[k]),base=dot(ray,D[k]);A(x.cmp(0)!==0&&(k===i?x.cmp(0)===si:k===j?x.cmp(0)===sj:x.cmp(0)===base.cmp(0)),'strict hemisphere ray side perturbation exact');res.strictHemisphereSigns++;if(x.cmp(0)<0)mask|=1<<k}
    if(!H.has(mask))H.set(mask,g);res.allHemisphereRays++;
   }
 }
 A(H.size===n*(n-1)+2,'complete generic origin hemisphere traces');return H
}


const UC=new Map();
function isqrt(n){if(n<2n)return n;let x=1n<<B(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function rationalUnit(g,D){
 let key=g.map(x=>x.str()).join(',');if(UC.has(key))return UC.get(key);let sg=g[2].cmp(0)<0?-1:1,G=scale(g,q(sg)),N=norm(G);
 for(let K of [60,100,160]){let den=1n<<B(K),L=q(isqrt((N.a<<(2n*B(K)))/N.b),den),r=L.add(G[2]),P=G.slice(0,2).map(x=>{let a=x.div(r);return q((a.a*den)/a.b,den)}),dd=q(1).add(norm(P)),u=scale(v(P[0].mul(2).div(dd),P[1].mul(2).div(dd),q(2).div(dd).sub(1)),q(sg));
 if(norm(u).eq(1)&&D.every(x=>dot(x,u).cmp(0)===dot(x,g).cmp(0))){res.unitDirectionChecks++;UC.set(key,u);return u;}}
 throw Error('exact rational unit direction preserves all intended strict signs');
}
function ball(g,s,a,b,D){
 let u=rationalUnit(g,D),radius=s.pow(2*a-1),z=s.pow(2*b+1).div(2),c=scale(u,radius.add(z).neg()),B0=scale(c,q(-2)),D0=norm(c).sub(radius.pow(2));A(D0.eq(s.pow(2*(a+b)).add(s.pow(4*b+2).div(4)))&&D0.cmp(0)>0,'exact same prescribed radius and varying rational centre');return {c,radius,B0,D0};
}
for(let [n,mode] of [[7,0],[8,1]]){
 let P=planarBank(n,mode),D=P.map(a=>v(...a,1)),s=dyad(96),stock=D.map((d,i)=>scale(d,s.pow(2*(i+1)))),H=hemispheres(D),Ms=q(1);for(let d of D)Ms=max(Ms,d.reduce((a,z)=>a.add(z.abs()),q(0)));
 // Use m=1 (all directions have final coordinate one) in the conservative fixed-radius boundary.
 let radByStart=new Map();for(let [m,g] of H)for(let a=1;a<=n;a++)for(let b=a;b<=n;b++){
   let Q=ball(g,s,a,b,D),I=((1<<(b-a+1))-1)<<(a-1),expected=I&m,r0=Q.radius.str();if(radByStart.has(a))A(radByStart.get(a)===r0,'all right-end and direction choices share exact radius by start');else radByStart.set(a,r0);
   for(let i=0;i<n;i++){let pw=norm(stock[i]).add(dot(stock[i],Q.B0)).add(Q.D0);if(res.reverseFixedRadiusQueries%137===0)A(pw.eq(d2(stock[i],Q.c).sub(Q.radius.pow(2))),'actual centre-radius physical power check');
    A(pw.cmp(0)!==0&&(pw.cmp(0)<0)===!!(expected&(1<<i)),'same fixed radius reverse physical interval trace with strict signs n='+n+' a='+a+' b='+b+' i='+i+' expected='+!!(expected&(1<<i))+' actual='+pw.cmp(0));res.reverseFixedRadiusPowers++}
   res.reverseFixedRadiusQueries++;
 }
 let actualRadCount=new Set(radByStart.values()).size;A(actualRadCount===n,'one distinct exact radius per left start');
 // Additional physical fixed-radius queries, not just reverse-constructed desired traces.
 let units=[...H.values()].slice(0,Math.min(12,H.size)).map(g=>rationalUnit(g,D)),tested=0;
 for(let l=1;l<=n;l++)for(let u of units)for(let j of [0,1,2,4,8,16]){
  let R0=s.pow(2*l-1),delta=j===0?q(0):R0.mul(s.pow(j)),c=scale(u,R0.add(delta).neg()),B0=scale(c,q(-2)),D0=norm(c).sub(R0.pow(2)),mask=0;for(let i=0;i<n;i++){let pw=norm(stock[i]).add(dot(B0,stock[i])).add(D0);A(pw.eq(d2(stock[i],c).sub(R0.pow(2))),'exact sampled same-radius true-ball power');if(pw.cmp(0)<0)mask|=1<<i;res.sampledPhysicalPowers++}
  res.sampledPhysicalQueries++;if(bitCount(mask)<2)continue;
  let ell=0;while(ell<n&&s.pow(2*(ell+1)).cmp(R0.mul(4))>0)ell++;A(ell<n&&(mask&((1<<ell)-1))===0,'actual multi-hit fixed-radius ball misses every earlier scale');
  let tail=mask&~(1<<ell);A(tail!==0,'at most one boundary label removed');let last=n-1;while(!(tail&(1<<last)))last--;
  let I=((1<<(last-ell))-1)<<(ell+1);A([...H.keys()].some(m=>(m&I)===tail),'remaining actual fixed-radius trace exactly one hemisphere prefix of fixed suffix');res.fixedRadiusSuffixChecks++;tested++;
 }
 res.banks.push({n,mode,hemispheres:H.size,distinctRadii:actualRadCount,testedMultiHitSuffixes:tested});
}
// Exact combinatorial split tree by allowed left starts.
for(let N of [31,64,95])for(let starts of [[1],[2,7,18],[0,1,4,8,11,14,19,24],[4,5,6,7,8,9,10,11,12,13,14,15]]){
 starts=starts.filter(a=>a<N);let nodes=0,depth=0;function tree(lo,hi,S,d){nodes++;depth=Math.max(depth,d);if(S.length<2)return {lo,hi,S};let mid=S[Math.floor(S.length/2)];return {lo,hi,S,mid,left:tree(lo,mid-1,S.filter(x=>x<mid),d+1),right:tree(mid,hi,S.filter(x=>x>=mid),d+1)}}
 let T=tree(0,N-1,starts,0);A(nodes===2*starts.length-1&&depth<=Math.ceil(Math.log2(starts.length)),'balanced candidate-start split tree node/depth count');res.rankTreeSplitChecks++;
 for(let a of starts)for(let b=a;b<N;b++){
  let v=T;while(v.mid!==undefined&&((b<v.mid)||(a>=v.mid)))v=b<v.mid?v.left:v.right;
  if(v.mid===undefined){A(v.S.length===1&&v.S[0]===a&&b<=v.hi,'leaf interval anchored at unique allowed start');}
  else{A(a<v.mid&&b>=v.mid&&v.left.hi===v.mid-1&&v.right.lo===v.mid&&a>=v.left.lo&&b<=v.right.hi,'crossing interval decomposes exactly into left suffix plus right prefix');}
  res.rankTreeDecompositionChecks++;
 }
}
// Interleaved copies preserve exactly the same left-start radius list.
let baseY=[3,1,5,2,6,4],nb=baseY.length,copies=4,w=2,D=[],meta=[],coord=[];
for(let x=0;x<nb;x++)for(let j=0;j<copies;j++)for(let k=0;k<w;k++){
 let y=q(j*20+baseY[x]).add(q(k,10000));D.push(v(y,y.pow(2),1));meta.push({x,j,k,y});}
let n=D.length,s=dyad(44),P=D.map((d,i)=>scale(d,s.pow(2*(i+1)))),baseTests=[[0,2,1,4],[0,3,3,6],[1,4,1,4],[1,5,4,6],[2,5,2,5],[0,1,1,3],[3,5,2,6]],local=baseTests.map(([a,b,lo,hi])=>{let m=0;for(let x=a;x<=b;x++)if(baseY[x]>=lo&&baseY[x]<=hi)m|=1<<x;return m}),best=(1<<nb)-1;
for(let m=1;m<(1<<nb);m++)if(bitCount(m)<bitCount(best)&&local.every(z=>(m&z)!==0))best=m;A(local.every(z=>(best&z)!==0),'exact base local transversal minimum');
let radiusStarts=new Map(),actualMasks=[];
for(let [k,[a,b,lo,hi]] of baseTests.entries()){
 let start=a*copies*w+1,end=(b+1)*copies*w;let shared=null;
 for(let j=0;j<copies;j++){let ylo=q(j*20+lo).sub(q(1,4)),yhi=q(j*20+hi).add(q(1,4)),g=v(ylo.add(yhi).neg(),1,ylo.mul(yhi)),Q=ball(g,s,start,end,D);if(shared===null)shared=Q.radius.str();else A(shared===Q.radius.str(),'all private y copies share identical radius at same original x interval start');
  if(radiusStarts.has(start))A(radiusStarts.get(start)===shared,'all base witnesses with same start share radius');else radiusStarts.set(start,shared);res.sharedRadiusChecks++;
  let hit=0n,expectedCount=0;
  for(let i=0;i<n;i++){let a0=meta[i],expected=a0.j===j&&a0.x>=a&&a0.x<=b&&baseY[a0.x]>=lo&&baseY[a0.x]<=hi,pw=norm(P[i]).add(dot(Q.B0,P[i])).add(Q.D0);A(pw.cmp(0)!==0&&(pw.cmp(0)<0)===expected,'actual common-radius interleaved copy ball strictly isolates local witnesses');if(expected){hit|=1n<<B(i);expectedCount++}res.copyLowerPhysicalPowers++;}
  A(expectedCount===w*bitCount(local[k]),'exact clone mass in one private local witness');actualMasks.push({j,k,hit});res.copyLowerPhysicalQueries++;res.copyIsolationChecks++;
 }
}
let chosen=0n,chosenCount=0;for(let j=0;j<copies;j++)for(let x=0;x<nb;x++)if(best&(1<<x)){let i=x*copies*w+j*w;chosen|=1n<<B(i);chosenCount++;}
A(chosenCount===copies*bitCount(best)&&actualMasks.every(a=>(a.hit&chosen)!==0),'literal chosen actual leaf net reaches additive projected lower charge; all witnesses confined to disjoint copies');res.copyTransversalChecks++;res.copy={n,copies,cloneWeight:w,baseLabels:nb,baseWitnesses:baseTests.length,sharedRadii:radiusStarts.size,actualWitnesses:actualMasks.length,exactBaseTau:bitCount(best),additiveTau:chosenCount};
if(typeof console!=="undefined")console.log(JSON.stringify(res,null,2));else text(JSON.stringify(res,null,2));
