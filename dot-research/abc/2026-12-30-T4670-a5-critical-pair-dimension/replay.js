const result=(()=>{
'use strict';let stats={asserts:0,banks:0,oldRows:0,oldProducts:0,newProducts:0,newPair:0,frameChecks:0,energyChecks:0,thresholdChecks:0,simplexProbabilityPairs:0,intervalNodes:0,intervalLeaves:0,intervalOpen:0};
function assert(x,m){stats.asserts++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},sqrt=n=>{if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}},range=n=>Array.from({length:n},(_,i)=>i);
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),gt=(a,b)=>a[0]*b[1]>a[1]*b[0],eq=(a,b)=>a[0]*b[1]===a[1]*b[0],ge=(a,b)=>!gt(b,a),sum=A=>A.reduce((s,x)=>add(s,x),R(0)),dot=(A,B)=>sum(A.map((x,i)=>mul(x,B[i]))),arr=A=>A.map(String);
const Q=10n**24n;function rootBounds(a){assert(a[0]>=0n,'nonnegative radical');let L=sqrt(a[0]*Q*Q/a[1]),U=L*L*a[1]===a[0]*Q*Q?L:L+1n;return [R(L,Q),R(U,Q)]}
function radSum(rootA,shift,rootB,sign,H){let a=rootBounds(rootA),b=rootBounds(rootB),lo=add(add(a[0],shift),sign>=0?b[0]:neg(b[1]));assert(gt(lo,H),'exact outward positive cross margin');stats.newProducts++;return lo}
function params(m){let H=R(m,2*m-1),L=R(m-1,2*m-1),A=div(add(R(1),L),R(2)),F=div(R(m-1),mul(R(m),L));return {H,L,A,F}}
function RlowBelow(m,r){let a=R(3*m-2,2),b=R(m),z=sub(add(a,b),div(R(1),mul(R(2),r)));return gt(z,R(0))&&gt(sq(z),mul(R(4),mul(a,b)))}
for(let [m,k] of [[4,9],[5,6],[6,4],[7,3],[8,3]]){assert(!RlowBelow(m,R(k-1))&&RlowBelow(m,R(k)),'rigorous algebraic lower threshold bracket');stats.thresholdChecks+=2;if(m%2){assert(!RlowBelow(m,R(k*(m-1),m))&&RlowBelow(m,R((k+1)*(m-1),m)),'odd general upper threshold bracket');stats.thresholdChecks+=2}}
assert(RlowBelow(9,R(16,9)),'m9 odd R_high<2');stats.thresholdChecks++;
for(let m of [4,6,8,10]){let k=m===4?9:m===6?4:m===8?3:2;assert(RlowBelow(m,R(k)),'even threshold');stats.thresholdChecks++}
let certProb=0,denP=30,V=[];for(let i=0;i<=denP;i++)for(let j=0;j<=denP-i;j++)V.push([i,j,denP-i-j]);for(let a of V)for(let b of V){let s=a.reduce((z,x,i)=>z+x*x+b[i]*b[i]+4*x*b[i],0);assert(2*s>=3*denP*denP,'integer probability triple inequality independent grid');stats.simplexProbabilityPairs++}
function dominant(m,r){let {H,L,A,F}=params(m),q=range(m).map(i=>range(m).map(k=>R(i===k?m-1:-1,m))),scale=div(mul(R(m),L),R(m-1));
for(let i=0;i<m;i++){assert(eq(sum(q[i]),R(0)),'actual regular simplex coordinates zero sum');assert(eq(mul(scale,dot(q[i],q[i])),L),'actual regular simplex norm');stats.frameChecks+=2}
for(let i=0;i<m;i++)for(let k=0;k<m;k++){let s=sum(q.map(v=>mul(v[i],v[k])));assert(eq(s,q[i][k]),'coordinate simplex projection matrix exact');stats.frameChecks++}
let n=m*r;for(let i=0;i<n;i++)for(let j=0;j<n;j++){let qi=i%m,qj=j%m,b=i-i%m===j-j%m,D=b?mul(scale,dot(q[qi],q[qj])):R(0),G=add(H,D),want=i===j?R(1):b?L:H;assert(eq(G,want),'all actual dominant Gram coefficients');stats.oldProducts++}stats.oldRows+=n;
return {H,L,A,F}}
let banks=[];
function pairBook(m,r,type){let {H,L,A,F}=dominant(m,r),t2,E=R(0),B=R(0),rho=R(1),h=[],k=[],D0=1+r*(m-1),extra=0;
if(type==='extra'){extra=1;t2=A;h=range(r).map(()=>range(m).map(()=>R(0)));k=h;for(let j=0;j<r;j++)for(let i=0;i<m;i++){radSum(mul(H,t2),R(0),R(0),1,H);radSum(mul(H,t2),R(0),R(0),-1,H)}assert(eq(add(A,div(H,R(2))),R(1))&&eq(sub(A,div(H,R(2))),L),'extra axis norm and pair');stats.energyChecks+=2;stats.newPair++;banks.push({m,r,type,D0,dimension:D0+1});stats.banks++;return}
if(type==='sync-three'){assert(m===3&&r>=29,'sync case');let z1=R(2641,2500),z2=R(11021,10000),w1=sub(R(1),mul(H,sq(z1))),w2=sub(R(1),mul(H,sq(z2))),h1=mul(H,z1),h2=mul(H,z2),q1=div(mul(L,w1),R(29)),q2=div(mul(L,w2),R(29));
let factor=[R(1),R(-1,2),R(-1,2)],F0=mul(F,sum(factor.map(sq)));assert(eq(mul(R(29),mul(F0,q1)),w1)&&eq(mul(R(29),mul(F0,q2)),w2),'sync actual tight frame unit norms');stats.energyChecks+=2;
for(let j=0;j<r;j++)for(let i=0;i<m;i++){let v=j<29?factor[i]:R(0);radSum(sq(h1),R(0),mul(q1,sq(v)),v[0]>=0n?1:-1,H);radSum(sq(h2),R(0),mul(q2,sq(v)),v[0]>=0n?-1:1,H)}
let pair=mul(H,mul(z1,z2)),gap=sub(pair,L);assert(gt(gap,R(0))&&gt(mul(w1,w2),sq(gap)),'actual unequal axial pair dot strictly below L');stats.newPair++;banks.push({m,r,type,D0,dimension:D0,z1:arr(z1),z2:arr(z2),w1:arr(w1),w2:arr(w2)});stats.banks++;return}
if(type==='odd-special'){let g=m===5?6:2,s0=m===5?R(71,1000):R(17,200),U=div(mul(R(m),s0),R(m-1)),V=div(mul(R(m),s0),R(m+1));let a=(m-1)/2,limit=m===5?6:3;
for(let j=0;j<r;j++){if(j<g){h.push(range(m).map(i=>sub(i<a?U:V,s0)));k.push(range(m).map(i=>mul(i<a?U:neg(V),R(j<g/2?1:-1))))}else if(j<limit){h.push(range(m).map(()=>R(0)));k.push(range(m).map(i=>i<a?s0:i<2*a?neg(s0):R(0)))}else{h.push(range(m).map(()=>R(0)));k.push(range(m).map(()=>R(0)))}}
E=mul(F,sum(h.map(v=>dot(v,v))));B=mul(F,sum(k.map(v=>dot(v,v))));assert(eq(E,div(mul(R(g),sq(s0)),mul(L,R(m+1)))),'special h energy formula');assert(eq(B,mul(add(div(R(g*m*m),mul(L,R(m+1))),div(R((limit-g)*(m-1)*(m-1)),mul(R(m),L))),sq(s0))),'special k capacity formula');t2=sub(A,E);assert(gt(B,div(H,R(2)))&&gt(mul(H,t2),sq(add(H,s0))),'strict exact sufficient margins');rho=div(H,mul(R(2),B));stats.energyChecks+=3}
else{assert(type==='symmetric','normal witness');let kCount=m-(m%2),a=kCount/2;h=range(r).map(()=>range(m).map(()=>R(0)));k=range(r).map(()=>range(m).map(i=>R(i<a?1:i<2*a?-1:0)));E=R(0);B=mul(F,R(r*kCount));rho=div(H,mul(R(2),B));t2=A}
assert(gt(t2,H)&&ge(R(1),t2),'extra vertices axial exceed dominant centroid');
for(let j=0;j<r;j++){assert(eq(sum(h[j]),R(0))&&eq(sum(k[j]),R(0)),'actual projection coordinates zero sum');stats.frameChecks+=2;
for(let i=0;i<m;i++){let v=k[j][i],delta=mul(rho,sq(v));radSum(mul(H,t2),h[j][i],delta,v[0]>=0n?1:-1,H);radSum(mul(H,t2),h[j][i],delta,v[0]>=0n?-1:1,H)}}
assert(eq(add(t2,E),A)&&eq(mul(rho,B),div(H,R(2))),'actual pair midpoint and half-difference norm exact');assert(eq(sum(h.map((v,j)=>dot(v,k[j]))),R(0)),'actual h dot k zero');assert(eq(add(A,div(H,R(2))),R(1))&&eq(sub(A,div(H,R(2))),L),'actual added pair unit and pair Gram L');stats.energyChecks+=5;stats.newPair++;stats.banks++;banks.push({m,r,type,D0,dimension:D0,t2:arr(t2),rho:arr(rho),h:h.map(v=>v.map(arr)),k:k.map(v=>v.map(arr))})}
let thresholds=[29,9,6,4,3,3];for(let m=3;m<=20;m++){let r=m<=8?thresholds[m-3]:2,type=m===3?'sync-three':m===5||m===7?'odd-special':'symmetric';pairBook(m,r,type);if(r>2)pairBook(m,r-1,'extra');if(m===3||m===5||m===7)pairBook(m,r+2,type)}
let intervals=(()=>{let r=28n,D=3n*2n**24n,R=4n*2n**24n;let stats={nodes:0,order:0,axial:0,variance:0,sum:0,dot:0,open:0,maxDepth:0},open=[],stack=[[D,R,D,R,0]],minGap=null;
function X(N){if(N<=D)return [r,1n];let a=5n*D*D-3n*N*N,b=18n*(N-D)**2n;if(a<=0n)return [0n,1n];if(a>=r*b)return [r,1n];return [a,b]}function gt(A,B){return A[0]*B[1]>B[0]*A[1]}
while(stack.length){let [a,b,c,d,s]=stack.pop();stats.nodes++;stats.maxDepth=Math.max(stats.maxDepth,s);if(a>d){stats.order++;continue}if(3n*a*a>5n*D*D||3n*c*c>5n*D*D){stats.axial++;continue}if(5n*D*D-3n*b*b>18n*r*(b-D)**2n||5n*D*D-3n*d*d>18n*r*(d-D)**2n){stats.variance++;continue}if(3n*(a+c)**2n>14n*D*D){stats.sum++;continue}
let [xn,xd]=X(a),[yn,yd]=X(c),M=[4n*xn*yd+4n*yn*xd+3n*r*xd*yd,16n*xd*yd],cap=[r,2n];if(gt(M,cap))M=cap;let [mn,md]=M;
if((3n*a*c-2n*D*D)*md>18n*(b-D)*(d-D)*mn){stats.dot++;continue}
if(b-a<=1n&&d-c<=1n){stats.open++;open.push([a,b,c,d].map(String));if(open.length>=20)break;continue}if(b-a>=d-c){let m=(a+b)/2n;stack.push([a,m,c,d,s+1],[m,b,c,d,s+1])}else{let m=(c+d)/2n;stack.push([a,b,c,m,s+1],[a,b,m,d,s+1])}
}return {stats,open,pending:stack.length}})();assert(intervals.stats.open===0&&intervals.pending===0,'complete r28 rational interval exclusion');stats.intervalNodes=intervals.stats.nodes;stats.intervalLeaves=intervals.stats.order+intervals.stats.axial+intervals.stats.variance+intervals.stats.sum+intervals.stats.dot;stats.intervalOpen=intervals.stats.open;assert(stats.intervalLeaves*2-1===stats.intervalNodes,'full rational binary split tree accounted');
return {stats,banks,intervals}

})();console.log(JSON.stringify(result));
