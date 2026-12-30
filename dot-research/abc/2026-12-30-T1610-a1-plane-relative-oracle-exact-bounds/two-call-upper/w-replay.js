/* Exact normalized survivor-stock checks of separated planar two-call bound kappa<=4/3. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),absr=a=>sgn(a)<0?neg(a):a,sq=a=>mul(a,a),V=(x,y)=>[R(x),R(y)],va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,r)=>a.map(x=>mul(x,r)),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),norm=a=>dot(a,a),d2=(a,b)=>norm(vs(a,b)),ser=a=>a.map(String),O=V(0,0),K=R(4,3);
let contracts=[
["small-D lower z squared-distance",cmp(R(9,5),R(16,9))>0],
["middle-D horizontal",cmp(sub(add(R(3,5),R(109,100)),R(35,108)),K)>0],
["large-D horizontal",cmp(sub(add(R(3,4),R(11,10)),R(7,27)),K)>0],
["large-D lower y squared",cmp(sub(sq(R(407,1200)),R(49,1215)),R(1,16))>0],
["small-D difference",cmp(R(16,25),R(16,27))>0],
["middle-D difference squared",cmp(R(7,4),sq(R(16,27)))>0],
["large-D difference",cmp(R(1),R(16,27))>0]
];assert(contracts.every(x=>x[1]));
function check(raw){let P=raw.map(p=>V(...p)),n=P.length,r2=P.map(norm).reduce((a,b)=>cmp(a,b)<0?a:b),best=null,ij=null;assert(sgn(r2)>0&&P.every(p=>cmp(norm(p),mul(sq(K),r2))<=0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=d2(P[i],P[j]);assert(cmp(v,r2)>=0);if(best===null||cmp(v,best)<0){best=v;ij=[i,j]}}
let [i,j]=ij,a=P[i],b=P[j],w=vs(b,a),M=scale(va(a,b),R(1,2)),Q=scale(va(a,scale(w,div(dot(vs(O,a),w),best))),R(2)),x2=div(sq(dot(vs(O,M),w)),mul(best,r2)),y2=div(sq(cr(w,vs(O,M))),mul(best,r2)),D2=div(best,r2),bin=cmp(D2,R(36,25))<=0?0:cmp(D2,R(9,4))<=0?1:2;
assert(cmp(x2,div(sq(R(7,18)),D2))<=0);assert(cmp(y2,[R(16,25),R(7,16),R(1,16)][bin])>=0);
let z2=[],ratios=[];for(let k=0;k<n;k++)if(k!==i&&k!==j){let c=P[k],zz=div(sq(cr(w,vs(c,M))),mul(best,r2));assert(cmp(zz,[R(1,25),R(1,4),R(1)][bin])>0);let dc=d2(c,O),dr=d2(c,Q),dif=absr(sub(dr,dc));assert(cmp(dif,mul(R(16,27),r2))>0);assert(cmp(dif,mul(R(1,3),dc))>0);let ratio=cmp(dr,dc)>0?div(dr,dc):div(dc,dr);assert(cmp(ratio,K)>0);z2.push(ser(zz));ratios.push(ser(ratio))}
return {raw,ij,bin,r2:ser(r2),D2:ser(D2),x2:ser(x2),y2:ser(y2),z2,ratios}}
let seed=1729;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let cases=[],bins=[0,0,0],attempts=0;for(let i=0;i<2400&&cases.length<500;i++){attempts++;let raw=[],n=3+rnd(4);for(let j=0;j<100&&raw.length<n;j++){let p=[rnd(91)-45,rnd(93)-46],d=p[0]*p[0]+p[1]*p[1];if(d<900||d>1600)continue;if(raw.some(q=>(q[0]-p[0])**2+(q[1]-p[1])**2<900))continue;raw.push(p)}
if(raw.length<3)continue;let Rmin=Math.min(...raw.map(p=>p[0]**2+p[1]**2));if(raw.some(p=>p[0]**2+p[1]**2>16*Rmin/9)||raw.some((p,i)=>raw.slice(i+1).some(q=>(q[0]-p[0])**2+(q[1]-p[1])**2<Rmin)))continue;
let c=check(raw);cases.push(c);bins[c.bin]++}
assert(bins.every(x=>x>0));let result={contracts,attempts,bins,cases};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1PlaneOracleUpperData",result);text({attempts,cases:cases.length,bins,thirdChecks:cases.reduce((s,r)=>s+r.z2.length,0),contracts:contracts.length,jsonLength:JSON.stringify(result).length})}