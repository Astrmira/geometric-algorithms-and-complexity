"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}assert(d>0n,'den');let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(v){v=as(v);return new Q(this.n*v.d+v.n*this.d,this.d*v.d)}
 sub(v){v=as(v);return new Q(this.n*v.d-v.n*this.d,this.d*v.d)}
 mul(v){v=as(v);return new Q(this.n*v.n,this.d*v.d)}
 div(v){v=as(v);return new Q(this.n*v.d,this.d*v.n)}
 neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this}
 cmp(v){v=as(v);let a=this.n*v.d-v.n*this.d;return a<0n?-1:a>0n?1:0}
 sign(){return this.n<0n?-1:this.n>0n?1:0} eq(v){return this.cmp(v)===0}
 floor(){let q=this.n/this.d;return this.n<0n&&this.n%this.d?q-1n:q}
 pow(e){return new Q(this.n**BigInt(e),this.d**BigInt(e))}
 str(){return this.n+'/'+this.d}
}
const as=x=>x instanceof Q?x:new Q(x), q=(a,b=1)=>new Q(BigInt(a),BigInt(b)), p2=e=>e>=0?q(1n<<BigInt(e)):q(1n,1n<<BigInt(-e));
const max=(...a)=>a.reduce((x,y)=>x.cmp(y)>=0?x:y),min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y);
function flog(x){assert(x.sign()>0,'log');let e=x.n.toString(2).length-x.d.toString(2).length;if(x.cmp(p2(e))<0)e--;assert(x.cmp(p2(e))>=0&&x.cmp(p2(e+1))<0,'log cert');return e}
function gridIdx(y,k,g){let n=k>=0?y.n<<BigInt(k):y.n,d=k>=0?y.d:y.d<<BigInt(-k);if(g){n=3n*n-BigInt(k%2===0?1:-1)*d;d*=3n}let t=n/d;return n<0n&&n%d?t-1n:t}
function sameCell(y,s,k,g){return gridIdx(y,k,g)===gridIdx(s,k,g)}

const ck=assert;function subsets(n,k){let a=[];function go(j,v){if(v.length===k){a.push(v);return}for(let i=j;i<=n-k+v.length;i++)go(i+1,[...v,i])}go(0,[]);return a}
function det(A){if(A.length===0)return 1n;let s=0n;for(let j=0;j<A.length;j++)if(A[0][j])s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s}
function adj(A){let n=A.length;return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(i+j)%2?-det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,l)=>l!==i))):det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,l)=>l!==i)))))}
const eta=4,L=3;
let C={banks:0,restrictions:0,vertexCandidates:0,activeChecks:0,robustMasks:0,shallowMasks:0,shallowPairs:0,parallelPairs:0,nonparallelPairs:0,zeroKeyPairs:0,zeroCPairs:0,positiveCurvaturePairs:0,negativeCurvaturePairs:0,deepEligibility:0,marginCrossChecks:0,intervalDistanceChecks:0,binParamChecks:0,physicalWitnesses:0,actualSphere:0,actualMargin:0,normal:0,largeEligibilityPairs:0};
let seed=0x3fa41d;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}function int(n){return rng()%n}
function columns(B){let n=B.length;for(let k=Math.min(n,4);k>=1;k--)for(let I of subsets(n,k))for(let J of subsets(4,k))if(det(I.map(i=>J.map(j=>B[i][j])))!==0n)return J;throw Error('rank')}
function enumerate(P){let n=P.length,B=P.map(p=>[1n,BigInt(p.T),BigInt(p.T*p.T),BigInt(p.Y)]),cols=columns(B),k=cols.length,R=new Map();
 for(let I of subsets(n,k)){let A=I.map(i=>cols.map(j=>B[i][j])),D=det(A);if(!D)continue;let Adj=adj(A);if(D<0n){D=-D;Adj=Adj.map(r=>r.map(v=>-v))}
  for(let e of [-1,1])for(let ass=0;ass<1<<k;ass++){C.vertexCandidates++;let rhs=I.map((i,j)=>BigInt(((ass>>j)&1?-eta:eta)-e*P[i].W)),sol=Adj.map(r=>r.reduce((a,v,j)=>a+v*rhs[j],0n)),q=Array(4).fill(0n);cols.forEach((j,i)=>q[j]=sol[i]);let vals=B.map((r,i)=>r.reduce((a,v,j)=>a+v*q[j],BigInt(e*P[i].W)*D));for(let j=0;j<k;j++){ck(vals[I[j]]===BigInt((ass>>j)&1?-eta:eta)*D,'active exact');C.activeChecks++}if(vals.some(v=>v>-BigInt(eta)*D&&v<BigInt(eta)*D))continue;let mask=0;vals.forEach((v,i)=>{if(v<0n)mask|=1<<i});if(!R.has(mask))R.set(mask,{q,D,e,vals})}
 }
 return R
}
function pop(h){let n=0;while(h){n++;h&=h-1}return n}
function layer(p){return Math.max(0,Math.ceil(Math.log2(Math.max(1,Math.abs(p.W)/eta))))}
function classes(P){let M=new Map();P.forEach((p,id)=>{let key=p.f+'/'+Math.floor(p.W/2);if(!M.has(key))M.set(key,[]);M.get(key).push({...p,id})});return [...M.values()]}
function dadd(a,b){if(!a[0])return b;if(!b[0])return a;let e=Math.min(a[1],b[1]);return [(a[0]<<BigInt(a[1]-e))+(b[0]<<BigInt(b[1]-e)),e]}
const dy=(n,e=0)=>[BigInt(n),e],neg=a=>[-a[0],a[1]],sub=(a,b)=>dadd(a,neg(b)),mul=(a,b)=>[a[0]*b[0],a[1]+b[1]],sq=a=>mul(a,a),dsum=a=>a.reduce(dadd,dy(0)),cmp=(a,b)=>sub(a,b)[0],ab=a=>a[0]<0n?neg(a):a,sc=(a,e)=>[a[0],a[1]+e];
function literal(P,w){let exp=32,{q,D,e,vals}=w,[a,b,c,d]=q,W=BigInt(e)*D;
 let normal=[dy(b,-3*exp-1),dy(d,-exp-1),dy(W,-1),sc(sub(dy(a,-5*exp),dy(c,-exp)),-1)],offset=sc(dadd(dy(a,-5*exp),dy(c,-exp)),-1),norm=dsum(normal.map(sq));ck(cmp(norm,dy(D*D))<=0n,'actual bounded normal');C.normal++;C.physicalWitnesses++;
 for(let i=0;i<P.length;i++){let p=P[i],t=dy(p.T,-2*exp),y=dy(p.Y,-4*exp),z=dy(p.W,-5*exp),Ls=dsum([sq(t),sq(y),sq(z)]),den=dadd(dy(1),Ls),actual=dsum([dadd(normal[3],offset),sc(mul(normal[0],t),1),sc(mul(normal[1],y),1),sc(mul(normal[2],z),1),mul(sub(offset,normal[3]),Ls)]),expected=dsum([dy(vals[i],-5*exp),dy(c*BigInt(p.Y)*BigInt(p.Y),-9*exp),dy(c*BigInt(p.W)*BigInt(p.W),-11*exp)]);ck(cmp(actual,expected)===0n&&(actual[0]<0n)===(vals[i]<0n),'literal spherical signs');C.actualSphere++;ck(cmp(ab(actual),mul(dy(D*BigInt(eta),-5*exp-2),den))>=0n,'actual spherical margin');C.actualMargin++}
}

function sideData(A,Tstar){let out=[[],[],[]];for(let p of A){let d=q(p.T).sub(Tstar),sg=d.sign();out[sg+1].push({...p,x:d.abs()})}return out}
function intervals(A,sg){let out=[];for(let a of A){let ties=A.filter(b=>b.x.eq(a.x)&&b.id<a.id).length,budget=L-1-ties;if(budget<0)continue;
 let small=A.filter(b=>b.x.cmp(a.x)<0).sort((a,b)=>a.x.cmp(b.x)),large=A.filter(b=>b.x.cmp(a.x)>0).sort((a,b)=>a.x.cmp(b.x)),ns=small.length,nl=large.length,I=[];
 if(sg>0){let lo=ns>budget?a.x.mul(small[ns-budget-1].x):null,hi=nl>budget?a.x.mul(large[budget].x):null;I.push({lo,hi})}
 else if(ns+nl<=budget)I.push({lo:null,hi:null});
 else{if(nl<=budget){let k=budget-nl;I.push({lo:null,hi:a.x.mul(small[k].x)})}if(ns<=budget){let k=budget-ns;I.push({lo:a.x.mul(large[nl-k-1].x),hi:null})}}
 for(let z of I)out.push({...z,id:a.id,x:a.x});
 }return out
}
function inside(I,x,r=q(0)){return (!I.lo||I.lo.cmp(x.sub(r))<=0)&&(!I.hi||I.hi.cmp(x.add(r))>=0)}
function len(I){return I.lo&&I.hi?I.hi.sub(I.lo):null}
function distance(I,J){let v=q(0);if(I.hi&&J.lo&&J.lo.cmp(I.hi)>0)v=max(v,J.lo.sub(I.hi));if(J.hi&&I.lo&&I.lo.cmp(J.hi)>0)v=max(v,I.lo.sub(J.hi));return v}
function possible(I,J,E){let a=len(I),b=len(J);if(a&&a.sign()===0||b&&b.sign()===0)return false;let m=a&&b?min(a,b):a||b;return !m||distance(I,J).cmp(m.mul(16*E))<=0}
function extremes(A){return [...new Map([...A].sort((a,b)=>a.x.cmp(b.x)||a.id-b.id).slice(0,L).concat([...A].sort((a,b)=>b.x.cmp(a.x)||a.id-b.id).slice(0,L)).map(a=>[a.id,a])).values()]}
function classOf(P,i){let p=P[i];return P.map((x,id)=>({...x,id})).filter(a=>a.f===p.f&&Math.floor(a.W/2)===Math.floor(p.W/2))}
function validatePair(P,i,j,w,mask){
 let a=P[i],b=P[j],A=classOf(P,i),B=classOf(P,j),[aa,bb,cc,dd]=w.q,D=w.D,e=w.e;
 if(a.m===b.m){C.parallelPairs++;let c=cc,linA=bb+dd*BigInt(a.m),score=p=>c*BigInt(p.T*p.T)+linA*BigInt(p.T);
 for(let [G,id] of [[A,i],[B,j]])for(let p of G)if(!(mask>>p.id&1))ck(score(P[id])<score(p),'parallel common quadratic');
 return}
 C.nonparallelPairs++;let Tstar=q(b.b-a.b,a.m-b.m),Ystar=Tstar.mul(a.m).add(a.b),base=q(aa).add(q(bb).mul(Tstar)).add(q(cc).mul(Tstar.pow(2))).add(q(dd).mul(Ystar)),
  xa=q(a.T).sub(Tstar),xb=q(b.T).sub(Tstar),SA=sideData(A,Tstar)[xa.sign()+1],SB=sideData(B,Tstar)[xb.sign()+1];
 if(!xa.sign()||!xb.sign()){C.zeroKeyPairs++;for(let G of [SA,SB])if(G.some(p=>p.x.sign()===0)){ck(G.length<=L&&G.every(p=>(mask>>p.id)&1),'zero key group all hit');if(G.length>1)C.zeroKeyDuplicateGroups=(C.zeroKeyDuplicateGroups||0)+1;}return}
 if(!cc){C.zeroCPairs++;ck(extremes(SA).some(p=>p.id===i)&&extremes(SB).some(p=>p.id===j),'linear after division extreme');return}
 if(xa.sign()!==xb.sign())C.oppositeSidePairs=(C.oppositeSidePairs||0)+1;else if(xa.sign()>0)C.bothPositivePairs=(C.bothPositivePairs||0)+1;else C.bothNegativePairs=(C.bothNegativePairs||0)+1;let sign=cc>0n?1:-1,qa=base.add(BigInt(e*Math.floor(a.W/2)*2)*D).div(q(cc)),qb=base.add(BigInt(e*Math.floor(b.W/2)*2)*D).div(q(cc)),delta=q(BigInt(eta/2)*D,cc>0n?cc:-cc),ia=intervals(SA,sign).find(I=>I.id===i&&inside(I,qa,delta)),ib=intervals(SB,sign).find(I=>I.id===j&&inside(I,qb,delta));ck(ia&&ib,'selected robust pair interior interval');for(let qq of [qa,qb])if(qq.sign()<0)C.negativeQ=(C.negativeQ||0)+1;else if(qq.sign()===0)C.zeroQ=(C.zeroQ||0)+1;else C.positiveQ=(C.positiveQ||0)+1;if(qa.eq(qb))C.equalQ=(C.equalQ||0)+1;for(let I of [ia,ib])if(!len(I))C.unboundedComponents=(C.unboundedComponents||0)+1;else{ck(len(I).cmp(delta.mul(2))>=0,'finite robust component positive length');C.finiteComponents=(C.finiteComponents||0)+1}C.deepEligibility+=2;if(sign>0)C.positiveCurvaturePairs++;else C.negativeCurvaturePairs++;
 for(let [G,id,x,qq] of [[SA,i,xa.abs(),qa],[SB,j,xb.abs(),qb]])for(let p of G)if(p.id!==id&&p.x.eq(x)){ck((mask>>p.id)&1,'identical key in bin cannot split');C.duplicateKeyHits=(C.duplicateKeyHits||0)+1;}else if(!(mask>>p.id&1)){ck(!p.x.eq(x),'equal-key cannot split one bin');let prod=p.x.mul(x),rhs=delta.mul(p.x.add(x)).div(p.x.sub(x).abs());ck(qq.sub(prod).abs().cmp(rhs)>=0,'literal robust crossing gap');C.marginCrossChecks++}
 let E=Math.max(1,Math.max(...P.map(p=>Math.abs(p.W)))/eta),Ei=Math.ceil(E);ck(qa.sub(qb).abs().cmp(delta.mul(5*Ei))<=0,'bin q difference bounded');C.binParamChecks++;ck(possible(ia,ib,Ei),'distance/min-length eligible');C.intervalDistanceChecks++;
}
let summaries=[];
for(let bank=0;bank<4;bank++){let g=2+bank%2,ms=bank%2===0?[-2,1,3]:[1,-3,0],bs=bank%2===0?[0,0,7]:[2,-6,0],P=Array.from({length:13},(_,i)=>{let T=i-6+(i%5===0?1:0),f=(i+bank)%g,m=ms[f],b=bs[f],W=[0,1,0,-1,1,0,4,-2,8,-4,0,1,0][(i+bank)%13];return {T,b,m,f,Y:m*T+b,W}});C.banks++;let layers=[...new Set(P.map(layer))],sub=[P,...layers.map(j=>P.filter(p=>layer(p)===j))];for(let j=0;j<7;j++)sub.push(P.filter((_,i)=>(i+j)%4!==0&&((i*7+j)%9)!==0));
 let info={bank,g,slopes:ms.slice(0,g),mean:P.reduce((s,p)=>s+Math.abs(p.W),0)/(eta*P.length),restrictions:0,robustMasks:0,shallowPairs:0};
 for(let Q of sub){if(!Q.length)continue;C.restrictions++;info.restrictions++;let F=enumerate(Q),pairs=new Set();C.robustMasks+=F.size;info.robustMasks+=F.size;
  for(let [mask,w] of F){let k=pop(mask);if(mask%31===0)literal(Q,w);if(k>L)continue;C.shallowMasks++;for(let i=0;i<Q.length;i++)if(mask>>i&1)for(let j=i+1;j<Q.length;j++)if(mask>>j&1){validatePair(Q,i,j,w,mask);pairs.add(i+'/'+j)}}
  C.shallowPairs+=pairs.size;info.shallowPairs+=pairs.size
 }summaries.push(info)
}
// Explicit robust central pairs in large same-bin classes, with repeated exact keys and genuine finite intervals.
C.directWitnesses=0;C.directPairs=0;for(let intercept of [90,-90,0]){let P=[];for(let f of [0,1])for(let T=-4;T<=4;T++){let m=f===0?-2:1,b=f===0?0:intercept;P.push({T,m,b,f,Y:m*T+b,W:0});if(f===0&&T===0)P.push({T,m,b,f,Y:m*T+b,W:1});}
 for(let t=-4;t<=4;t++){let c=BigInt(16*eta),q=[c*BigInt(t*t)-BigInt(2*eta),-2n*c*BigInt(t),c,0n],vals=P.map(p=>q[0]+q[1]*BigInt(p.T)+q[2]*BigInt(p.T*p.T)+BigInt(p.W)),mask=vals.reduce((a,v,i)=>v<0n?a|(1<<i):a,0),w={q,D:1n,e:1,vals};ck(vals.every(v=>v<=-BigInt(eta)||v>=BigInt(eta)),'explicit robust pair margin');C.directWitnesses++;literal(P,w);for(let i=0;i<P.length;i++)if(mask>>i&1)for(let j=i+1;j<P.length;j++)if(mask>>j&1){validatePair(P,i,j,w,mask);C.directPairs++;}}}
ck(C.finiteComponents>0&&C.zeroKeyDuplicateGroups>0&&C.duplicateKeyHits>0,'finite interval and duplicate true controls');
// Large irregular positive key families; explicitly count interval-distance
// candidates for different lengths, including exponentially separated keys.
let large=[];
for(let bank=0;bank<3;bank++){let A=Array.from({length:90},(_,i)=>({id:i,x:bank===0?q(3*i+1):bank===1?p2(i-45):q(1).add(p2(i-90))})),B=Array.from({length:90},(_,i)=>({id:i+90,x:bank===0?q(3*i+2):bank===1?p2(i-45).mul(q(3,2)):q(1).add(p2(i-90).mul(q(3,2)))})),cnt=0;
 let maxCharge=0,minLenExp=0;for(let sg of [-1,1]){let I=intervals(A,sg),J=intervals(B,sg),charge=new Map();for(let a of [...I,...J]){let l=len(a);if(l&&l.sign()>0)minLenExp=Math.min(minLenExp,flog(l));}for(let a of I)for(let b of J)if(possible(a,b,1)){cnt++;let la=len(a),lb=len(b);if(la||lb){let z=la&&(!lb||la.cmp(lb)<=0)?a:b;charge.set(z,(charge.get(z)||0)+1);}}for(let n of charge.values()){maxCharge=Math.max(maxCharge,n);ck(n<=4*L*(16*2+4),'shorter interval charging bound');C.shortIntervalCharges=(C.shortIntervalCharges||0)+1;}}
 ck(cnt<=180*200,'shorter interval charge finite sanity');large.push({bank,labels:180,candidates:cnt,maxCharge,minLenExp});C.largeEligibilityPairs+=cnt
}
ck(C.nonparallelPairs>0&&C.deepEligibility>0&&C.positiveCurvaturePairs>0&&C.negativeCurvaturePairs>0&&C.physicalWitnesses>0&&C.negativeQ>0&&C.equalQ>0&&C.positiveQ>0&&C.oppositeSidePairs>0,'nonvacuous nonparallel controls');
let result={checks:C,stocks:summaries,large};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;