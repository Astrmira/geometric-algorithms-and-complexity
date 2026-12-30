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

function mkTree(spec,lo=0,parent=null,all=[]){let S=typeof spec==='number'?spec:spec.reduce((s,x)=>s+size(x),0),node={id:all.length,lo,S,M:((1<<S)-1)<<lo,parent,children:[]};all.push(node);
 if(typeof spec==='number'&&S>1)spec=Array.from({length:S},()=>1);
 if(Array.isArray(spec)){let l=lo;for(let x of spec){let child=mkTree(x,l,node,all);node.children.push(child);l+=child.S}}
 return node;
}
function size(x){return typeof x==='number'?x:x.reduce((s,a)=>s+size(a),0)}
function* cuts(node){yield [node];if(!node.children.length)return;let A=node.children.map(c=>[...cuts(c)]);function* rec(i,st){if(i===A.length){yield st;return}for(let a of A[i])yield* rec(i+1,st.concat(a))}yield* rec(0,[])}
function combTree(n){return n===1?1:[1,combTree(n-1)]}
function log2ceilRatio(a,b){A(a>=b&&b>0,'nonnegative cut logarithm argument');let k=0;while(b<a){b*=2;k++;}return k}


let result={banks:[],traceRayChecks:0,traceSigns:0,exactTraceMasks:0,crossingPartitionChecks:0,bandRootChecks:0,antichainChecks:0,rootRepresentativeChecks:0,dyadicShareChecks:0,proxyChargeChecks:0,actualLocalNetChecks:0,actualBandWidthChecks:0,actualGlobalCoverChecks:0,actualPigeonholeChecks:0,exactBandHarmonicChecks:0,exactOvershootDyadicChecks:0};
function band(S,r,p){let j=0,b=1;while(B(2*p*S)>=B(r)*(1n<<B(b))){j++;b*=2}return {j,b,a:j===0?0:b/2}}
function inBand(S,r,p,a,b){return B(2*p*S)>=B(r)*(1n<<B(a))&&B(2*p*S)<B(r)*(1n<<B(b))}
function ceilQ(a){return Number((a.a+a.b-1n)/a.b)}
function upSqrt(x){if(x.eq(0))return q(0);let s=q(1);while(s.pow(2).cmp(x)<0)s=s.mul(2);while(s.div(2).pow(2).cmp(x)>=0)s=s.div(2);A(s.pow(2).cmp(x)>=0&&s.div(2).pow(2).cmp(x)<0,'dyadic ceil sqrt');return s}
function balanced(n){if(n===1)return 1;return [balanced(n/2),balanced(n/2)]}
let specs=[{spec:[1,balanced(16)],curve:true,p:4},{spec:[[[2,1],3],[1,[2,2]],4],curve:true,p:4},{spec:combTree(13),curve:false,p:1}];
for(let tb of specs){
 let all=[],root=mkTree(tb.spec,0,null,all),N=root.S,stock=[],p=tb.p;if(tb.curve){let a=q(1);for(let i=0;i<N;i++){a=a.add(dyad((i%5)*4));stock.push(v(a,a.pow(2),a.pow(3)));}}
 else for(let attempt=0;attempt<40;attempt++){stock=Array.from({length:N},()=>v(rng(10001)-5000,rng(10001)-5000,rng(10001)-5000));if(generic(stock))break;stock=[]}
 A(stock.length===N&&generic(stock),'actual generic stock');
 let {U}=rows(stock);U.push([0n,0n,0n,0n,1n]);let traces=new Set();
 for(let ix of comb(N+1,4)){let W=ix.map(i=>U[i]),ray=[];for(let k=0;k<5;k++)ray.push((k%2?-1n:1n)*det(W.map(a=>a.filter((_,j)=>j!==k))));A(ray.some(x=>x!==0n),'arrangement ray');result.traceRayChecks++;let pos=0;for(let j=0;j<N+1;j++){let f=U[j].reduce((s,a,k)=>s+a*ray[k],0n);A((f===0n)===ix.includes(j),'generic exact ray sign');if(f>0n)pos|=1<<j;result.traceSigns++}
 let free=ix.reduce((m,j)=>m|1<<j,0),known=((1<<(N+1))-1)^free;for(let sg=0;sg<2;sg++){let start=sg?known^pos:pos;for(let m=0;m<16;m++){let f=start;for(let j=0;j<4;j++)if((m>>j)&1)f|=1<<ix[j];if((f&(1<<N))===0)traces.add(f)}}
 }
 function choose(n,k){let x=1;for(let i=1;i<=k;i++)x=x*(n+1-i)/i;return x}A(traces.size===Array.from({length:5},(_,k)=>choose(N,k)).reduce((s,x)=>s+x,0),'complete physical ball bank');result.exactTraceMasks+=traces.size;
 let TR=[...traces].map(m=>({m,h:bitCount(m)})),cache=new Map(),I1={},I2={},profile=[],Z1=q(0),Z2=q(0);
 function local(mask,k){if(bitCount(mask)<k)return 0;let info=cache.get(mask);if(!info){let ix=range(N).filter(i=>mask&(1<<i)),F=new Uint8Array(1<<ix.length);for(let {m} of TR){let a=0;for(let i=0;i<ix.length;i++)if(m&(1<<ix[i]))a|=1<<i;F[a]=Math.max(F[a],bitCount(a))}for(let i=0;i<ix.length;i++)for(let a=0;a<F.length;a++)if(a&(1<<i))F[a]=Math.max(F[a],F[a^(1<<i)]);info={F,ix};cache.set(mask,info)}
 let {F,ix}=info,best=0;for(let a=0;a<F.length;a++)if(F[a]<k&&bitCount(a)>bitCount(best))best=a;let net=0;for(let i=0;i<ix.length;i++)if((best&(1<<i))===0)net|=1<<ix[i];A(TR.every(({m})=>bitCount(m&mask)<k||(net&m)!==0),'actual chosen local net valid on leaf subset');result.actualLocalNetChecks++;return net}
 for(let r=2*p+1;r<=N;r++){
  let frontier=all.filter(n=>n.parent&&n.S*2*p<r&&n.parent.S*2*p>=r),groups=new Map(),M=0;
  for(let n of frontier){A((M&n.M)===0,'crossing edge children disjoint');M|=n.M;let ba=band(n.parent.S,r,p);A(inBand(n.parent.S,r,p,ba.a,ba.b),'exact base-two overshoot classification');if(!groups.has(ba.j))groups.set(ba.j,{...ba,mask:0,roots:new Map()});let g=groups.get(ba.j);g.mask|=n.M;let v=n.parent;while(v.parent&&inBand(v.parent.S,r,p,ba.a,ba.b))v=v.parent;
   A(inBand(v.S,r,p,ba.a,ba.b)&&(!v.parent||!inBand(v.parent.S,r,p,ba.a,ba.b)),'maximal band root exact');result.bandRootChecks++;
   let prev=g.roots.get(v.id)||{v,mask:0};prev.mask|=n.M;g.roots.set(v.id,prev);
  }
  A(M===root.M,'crossing frontier covers every literal leaf');result.crossingPartitionChecks++;
  let G=[...groups.values()],sums=q(0),Q1=q(0),allRep=0,net=0;
  for(let g of G){g.mass=bitCount(g.mask);g.p=q(g.mass,N);I1[g.j]=(I1[g.j]||q(0)).add(g.p.div(r));Z1=Z1.add(g.p.mul(g.b).div(r));g.s=upSqrt(g.p.mul(g.b));sums=sums.add(g.s);Q1=Q1.add(dyad(g.b));let roots=[...g.roots.values()],MM=0;
   for(let a of roots){A((MM&a.v.M)===0&&(a.mask&a.v.M)===a.mask,'root antichain incomparable and actual band leaf subset within root');MM|=a.v.M;allRep|=1<<a.v.lo;result.antichainChecks++}
   A(roots.reduce((m,a)=>m|a.mask,0)===g.mask,'band root subsets partition band leaf set');A(roots.length*r*(2**g.a)<=2*p*N,'root count at lower band mass bound');
   for(let {m} of TR){A(roots.filter(a=>(m&a.v.M)!==0&&(m&a.v.M)!==a.v.M).length<=p,'actual ball partially cuts at most p roots within band');result.actualBandWidthChecks++}
  }
  A(bitCount(allRep)*r<=4*p*N,'geometric series bound on distinct band representatives');result.rootRepresentativeChecks++;
  let sumBeta=q(0),proxy=q(0);
  for(let g of G){g.beta=dyad(g.b).div(Q1).add(g.s.div(sums)).div(2);sumBeta=sumBeta.add(g.beta);A(g.beta.cmp(dyad(g.b+1))>=0&&g.beta.cmp(g.s.div(sums.mul(2)))>=0,'exact dyadic share lower bounds');result.dyadicShareChecks++;
   proxy=proxy.add(g.p.mul(g.b).div(g.beta));g.k=ceilQ(g.beta.mul(q(r,p)));for(let a of g.roots.values())net|=local(a.mask,g.k);
  }
  A(sumBeta.eq(1)&&proxy.cmp(sums.pow(2).mul(2))<=0,'exact share normalization and weighted proxy inequality');result.proxyChargeChecks++;
  net|=allRep;
  for(let {m,h} of TR)if(h>=r){A((m&net)!==0,'banded actual global label net covers every true heavy ball');result.actualGlobalCoverChecks++;if((m&allRep)===0){A(G.some(g=>q(bitCount(m&g.mask)).cmp(g.beta.mul(r))>=0&&[...g.roots.values()].some(a=>bitCount(m&a.mask)>=g.k)),'actual missed representative trace threshold share concentrates in one partial band root');result.actualPigeonholeChecks++;}}
  profile.push({r,net:bitCount(net),rep:bitCount(allRep),bands:G.map(g=>({j:g.j,mass:g.mass,roots:g.roots.size,beta:g.beta.str(),k:g.k})),proxy:proxy.str()});
 }
 for(let n of all)if(n.parent)for(let r=2*p+1;r<=N;r++)if(n.S*2*p<r&&n.parent.S*2*p>=r){let z=band(n.parent.S,r,p);I2[z.j]=(I2[z.j]||q(0)).add(q(n.S,N*r));Z2=Z2.add(q(n.S*z.b,N*r));}
 for(let k of new Set([...Object.keys(I1),...Object.keys(I2)])){A((I1[k]||q(0)).eq(I2[k]||q(0)),'exact band harmonic identity via independent edge interval inventory');result.exactBandHarmonicChecks++;}
 A(Z1.eq(Z2),'exact dyadic overshoot-weighted harmonic identity');result.exactOvershootDyadicChecks++;
 result.banks.push({N,p,nodes:all.length,traces:TR.length,bandHarmonic:Object.fromEntries(Object.entries(I1).map(([k,x])=>[k,x.str()])),weightedHarmonic:Z1.str(),profile});
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
