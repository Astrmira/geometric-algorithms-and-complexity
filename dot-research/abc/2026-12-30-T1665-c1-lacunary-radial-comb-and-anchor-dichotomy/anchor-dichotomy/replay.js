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

let result={randomBanks:[],actualPowerChecks:0,dominantChartChecks:0,necessaryOuterChecks:0,innerSubsetChecks:0,exceptionAlternativeChecks:0,reversedInnerChecks:0,boundaryAnchorChecks:0,angularOnlyChecks:0,radialOnlyTargetChecks:0,convexBlockChecks:0,orderedIntervalNetProofChecks:0,nonvacuousMissedNetChecks:0,simultaneousAnchorPrecisionChecks:0};
function infnorm(x){return x.reduce((s,z)=>max(s,z.abs()),q(0))}
function charts(P,o){return P.map((a,i)=>{let x=sub(a,P[o]);if(i===o)return null;let rho=infnorm(x);A(rho.cmp(0)>0,'distinct actual label');let k=x.findIndex(z=>z.abs().eq(rho)),sg=x[k].cmp(0),d=scale(x,q(1).div(rho));A(d[k].eq(sg)&&norm(d).cmp(1)>=0&&norm(d).cmp(3)<=0,'dominant chart exact cube surface and norm bounds');result.dominantChartChecks++;return {i,x,rho,d,key:2*k+(sg<0?1:0),k,sg}})}
const etas=[q(1),q(1,2),q(1,8),dyad(20),dyad(100),dyad(400)];
function verify(P,o,Q,ES,net=null,r=0,delta=q(1,2),precomputed=null){
 let S=precomputed||charts(P,o),c=sub(Q.c,P[o]),D=norm(c).sub(Q.r2),B0=scale(c,q(-2)),L=infnorm(B0),hitIndices=[],power=P.map(a=>d2(a,Q.c).sub(Q.r2));
 for(let i=0;i<P.length;i++){let x=sub(P[i],P[o]),pw=D.add(dot(B0,x)).add(norm(x));A(pw.eq(power[i]),'translated actual physical power identical');result.actualPowerChecks++;if(pw.cmp(0)<0)hitIndices.push(i)}
 if(D.cmp(0)<0||L.eq(0))return null;
 if(D.eq(0))result.boundaryAnchorChecks++;
 let g=scale(B0,q(1).div(L)),summary=[];
 for(let a of S)if(a&&power[a.i].cmp(0)<0){A(dot(g,a.d).cmp(0)<0&&a.rho.mul(L).mul(3).cmp(D)>0&&a.rho.cmp(L.mul(3))<0,'true hit satisfies actual outer radial and negative normalized angular score');result.necessaryOuterChecks++;}
 for(let eta of ES){let low=D.mul(3).div(eta.mul(L)),high=eta.mul(L).div(9),outerL=D.div(L.mul(3)),outerH=L.mul(3),inner=0,exceptions=0,angularOnly=0,radialOnly=0,counts=Array(6).fill(0);
  if(low.cmp(high)>0)result.reversedInnerChecks++;
  for(let a of S)if(a){let z=dot(g,a.d),h=power[a.i].cmp(0)<0,In=a.rho.cmp(low)>=0&&a.rho.cmp(high)<=0&&z.cmp(eta.neg())<0,angular=z.abs().cmp(eta)<=0,shell1=D.cmp(0)>0&&a.rho.cmp(outerL)>=0&&a.rho.cmp(low)<=0,shell2=a.rho.cmp(high)>=0&&a.rho.cmp(outerH)<=0,ex=angular||shell1||shell2;
   if(In){A(h,'exact strong inner chart halfplane subset only physical hits');inner++;counts[a.key]++;result.innerSubsetChecks++;if(net)A(!net.has(a.i),'the constructed missed-net ball truly misses all selected chart labels');}
   if(h&&!In){A(ex,'every actual hit outside inner subset in specified global angular strip or shell');exceptions++;result.exceptionAlternativeChecks++;if(angular&&!shell1&&!shell2)angularOnly++;if(!angular&&(shell1||shell2))radialOnly++;}
  }
  A(D.eq(0)||low.eq(outerL.mul(q(9).div(eta))),'exact lower radial shell ratio');A(outerH.eq(high.mul(q(27).div(eta))),'exact upper radial shell ratio');
  if(net&&hitIndices.length>=r){A(hitIndices.every(i=>!net.has(i)),'nonvacuous actual heavy ball missed fixed chart net');let k=Math.ceil(Number(delta.a)*r/(Number(delta.b)*6));A(counts.every(h=>h<k)&&q(inner).cmp(delta.mul(r))<0&&q(exceptions).cmp(q(hitIndices.length).sub(delta.mul(r)))>0,'all-chart inner mass <δr and exception union covers remaining actual hits');result.simultaneousAnchorPrecisionChecks++;}
  summary.push({eta:eta.str(),hits:hitIndices.length,inner,exceptions,angularOnly,radialOnly});
 }
 return summary;
}
for(let bank=0;bank<4;bank++){
 let P=[v(0,0,0)];
 for(let j=0;j<36;j++){let k=j%3,sg=j%2?1:-1,rad=bank===0?q(1):bank===1?dyad((j%9)*20):bank===2?q(1n<<B(j%5)):dyad((j%6)*80),d=Array.from({length:3},(_,i)=>i===k?q(sg):q(rng(1801)-900,1000));let x=scale(d,rad);if(P.every(a=>!vecEq(a,x)))P.push(x);}
 let queries=[];for(let i=0;i<20;i++){let c=P[1+rng(P.length-1)],rr=d2(c,P[rng(P.length)]);if(rr.cmp(0)>0)queries.push({c,r2:rr});}
 for(let o of [0,Math.min(2,P.length-1),Math.min(5,P.length-1)]){let S=charts(P,o);let nvalid=0,hits=0;
  for(let Q of queries){let ans=verify(P,o,Q,etas,null,0,q(1,2),S);if(ans){nvalid++;hits+=ans[0].hits}}
  // boundary-miss anchor, explicitly construct balls centered at various translated directions and radius through anchor
  for(let j=0;j<5;j++){let c=add(P[o],v(q(j+1),q(j-2),q(2-j))),Q={c,r2:d2(c,P[o])},ans=verify(P,o,Q,etas,null,0,q(1,2),S);if(ans){nvalid++;hits+=ans[0].hits}}
  result.randomBanks.push({bank,o,labels:P.length,validBalls:nvalid,hits});
 }
}
// Angular-only exceptions at arbitrarily fine dyadic precision, with anchor exactly on the sphere.
for(let L0 of [10,40,120,200,400]){let a=dyad(L0),big=q(100).div(a),P=[v(0,0,0),v(1,a,0),v(1,a.mul(2),a.div(2)),v(-1,a,0)],Q={c:v(0,big.div(2),0),r2:big.pow(2).div(4)},ans=verify(P,0,Q,[a.mul(3)]);A(ans&&ans[0].hits===3&&ans[0].angularOnly===3&&ans[0].inner===0,'actual true fine angular-only hit exception at every extreme precision');result.angularOnlyChecks+=3;}
// Nonvacuous common missed heavy ball at two distinct anchors. In each radial-order block, selected exterior triangle encloses every unselected interior label.
let P=[v(0,0,0),v(-1,0,0)],net=new Set([0,1]),blocks=[],interior=[],external=[];
const T=[v(q(3,4),0),v(q(-3,8),q(3,4)),v(q(-3,8),q(-3,4))];
for(let j=0;j<30;j++){let ext=[];for(let a of T){let b=v(a[0].add(q(j,100000)),a[1].add(q(j,200000)));ext.push(b);net.add(P.length);external.push(P.length);P.push(v(1,...b));}
 let inn=[];for(let k=0;k<4;k++){let m=4*j+k+1,b=v(q(m,100000),q(-m,200000));inn.push(P.length);interior.push(P.length);P.push(v(1,...b));}blocks.push({ext,inn});}
function cross2(a,b){return a[0].mul(b[1]).sub(a[1].mul(b[0]))}
for(let block of blocks){let [a,b,c]=block.ext,A0=cross2(sub(b,a),sub(c,a));A(A0.cmp(0)!==0,'nondegenerate exterior triangle');for(let i of block.inn){let z=P[i].slice(1),ss=[cross2(sub(b,a),sub(z,a)),cross2(sub(c,b),sub(z,b)),cross2(sub(a,c),sub(z,c))];A(ss.every(x=>x.cmp(0)===A0.cmp(0)),'actual interior label strictly inside selected triangle');result.convexBlockChecks++;}}
let target=interior.length,delta=q(1,2),k=Math.ceil(target/12);A(8<k,'any two partial blocks of unselected interior have fewer than local threshold');result.orderedIntervalNetProofChecks++;
let Qtarget={c:v(1,0,0),r2:q(1,100)},targetHits=P.map((a,i)=>d2(a,Qtarget.c).cmp(Qtarget.r2)<0?i:null).filter(x=>x!==null);
A(targetHits.length===target&&targetHits.every(i=>interior.includes(i))&&targetHits.every(i=>!net.has(i)),'actual target ball hits exactly all interior labels and misses common selected set');result.nonvacuousMissedNetChecks++;
for(let o of [0,1]){
 let S=charts(P,o),keys=S.filter(a=>a&&a.i>1);A(keys.every(a=>a.key===0&&a.rho.eq(o===0?1:2)),'all nonanchor physical labels have identical radial level in same planar chart');let a0=S[1-o];A(net.has(a0.i),'other anchor is covered whenever hit');
 // Chart index order uses original label index to break radial ties, hence explicit block order unchanged by either anchor.
 for(let block of blocks){let ids=block.inn;for(let j of ids)A(S[j].key===0,'same ordered chart');}
 result.orderedIntervalNetProofChecks++;
 let ans=verify(P,o,Qtarget,etas,net,target,delta,S);A(ans&&ans.every(a=>a.hits===target&&a.radialOnly===target||(a.eta==='1/1'&&a.exceptions===target)),'common missed actual ball radially concentrated across all precisions at both anchors');result.radialOnlyTargetChecks+=target*etas.length;
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
