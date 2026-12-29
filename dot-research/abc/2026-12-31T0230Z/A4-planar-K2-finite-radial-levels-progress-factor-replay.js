'use strict';
function assert(x,m){if(!x)throw Error(m);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denom');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=Q(0),ONE=Q(1),H=Q(1,2),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,eq=(a,b)=>cmp(a,b)===0,neg=a=>sub(Z,a),abs=a=>cmp(a,Z)<0?neg(a):a,sq=a=>mul(a,a),fmt=a=>a[0]+"/"+a[1],dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i]));

function isqrt(n){assert(n>=0n);if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function sqrtApprox(x,D){assert(cmp(x,Z)>=0);let b=isqrt((x[0]*D*D)/x[1]);const q=Q(b,D);assert(cmp(sq(q),x)<=0&&cmp(sq(add(q,Q(1,D))),x)>0,"exact sqrt enclosure");return q}
function floor(x){return x[0]>=0n?x[0]/x[1]:-((-x[0]+x[1]-1n)/x[1])}
function quant(x,D){return Q(floor(add(mul(x,Q(D)),H)),D)}
function dir(t){const dd=add(ONE,sq(t)),x=div(sub(ONE,sq(t)),dd),y=div(mul(Q(2),t),dd);assert(eq(add(sq(x),sq(y)),ONE),"unit dir");return [x,y]}

const coverageSign=(u,t,cc)=>{
 const [a,b]=u.d,[c,d]=t.d,den0=a[1]*c[1],den1=b[1]*d[1],den=den0*den1,num=a[0]*c[0]*den1+b[0]*d[0]*den0;
 const [un,ud]=u.r,[tn,td]=t.r,[cn,cd]=cc;
 const z=2n*un*tn*ud*td*cd*num-un*un*td*td*cd*den-cn*tn*tn*ud*ud*den;return z>0n?1:z<0n?-1:0
};
const coords=p=>p.d.map(x=>mul(p.r,x));
let totals={banks:0,sites:0,radialLevelChecks:0,unitNormChecks:0,sqrtEnclosures:0,witnessEndpointOrderChecks:0,trueComparisons:0,strictSupportAll:0,strictWitnessRows:0,missedSupportSigns:0,mirrorMissSigns:0,primalRows:0,dualColumns:0,allSupportPairCovers:0,noUniversal:0,bruteBanks:0,bruteSubsets:0};
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
const data=[];
function bank(L,e,tau,exportCoords){
 const cc=sub(ONE,sq(tau)),base=dir(neg(div(tau,Q(5))));
 const g=r=>mul(H,add(r,div(cc,r)));
 const eta=Q(1,10n**BigInt(e)),m=Math.floor(L/2);
 const positive=Array.from({length:m},(_,i)=>add(ONE,mul(eta,Q(i+1,m||1))));
 const radii=positive.slice().reverse().map(x=>div(ONE,x)).concat(L%2?[ONE]:[],positive);
 assert(radii.length===L);for(let i=0;i<L;i++){if(i)assert(cmp(radii[i],radii[i-1])>0);assert(eq(mul(radii[i],radii[L-1-i]),ONE));totals.radialLevelChecks++}
 const D=10n**BigInt(2*e+2*Math.ceil(Math.log10(L+1))+14);
 function rt(x){totals.sqrtEnclosures++;return sqrtApprox(x,D)}
 let S=[],T=[],minGap=null;
 // a(x)=B+ A(2x)/2, where B is rational stereographic angle
 // 2 atan(-3/14), so a(0) is about 0.101 radians.
 for(let i=0;i<L;i++){
    const r=radii[i],gg=g(sq(r)),c=rt(mul(H,add(ONE,gg))),s=rt(mul(H,sub(ONE,gg)));
    const u=[sub(mul(base[0],c),mul(base[1],s)),add(mul(base[1],c),mul(base[0],s))];
    const t=quant(div(u[1],add(ONE,u[0])),D),d=dir(t);assert(cmp(d[1],Z)>0);
    S.push({r,d,i,side:1},{r,d:[d[0],neg(d[1])],i,side:-1})
 }
 for(let j=0;j<L;j++){
    const r=radii[j],ends=S.map((p,i)=>{
       const c=g(div(p.r,r)),s=rt(sub(ONE,sq(c)));
       const v=[add(mul(p.d[0],c),mul(p.d[1],s)),sub(mul(p.d[1],c),mul(p.d[0],s))];
       return {i,t:quant(div(v[1],add(ONE,v[0])),D)}
    }).sort((a,b)=>cmp(a.t,b.t));
    const max=ends.at(-1),second=ends.at(-2),gap=sub(max.t,second.t);
    assert(max.i===2*(L-1-j)&&cmp(gap,Z)>0,"wrong unique max L="+L+" e="+e+" j="+j);
    minGap=minGap===null||cmp(gap,minGap)<0?gap:minGap;totals.witnessEndpointOrderChecks++;
    const t=mul(H,add(max.t,second.t)),d=dir(t);assert(cmp(d[1],Z)<0);
    T.push({r,d,i:j,side:-1,miss:max.i},{r,d:[d[0],neg(d[1])],i:j,side:1,miss:max.i+1})
 }
 const P=S.concat(T),N=P.length;
 for(let p of P){assert(eq(dot(p.d,p.d),ONE));const v=coords(p);assert(eq(dot(v,v),sq(p.r)));totals.unitNormChecks++}
 const aspect=div(radii.at(-1),radii[0]);assert(cmp(aspect,add(ONE,mul(Q(3),eta)))<=0);
 // All required signs evaluated on actual exact rational vectors through the
 // equivalent cleared-dot progress criterion, including all witness columns.
 const C=Array.from({length:N},()=>Array(N));
 for(let u=0;u<N;u++)for(let t=0;t<N;t++){const s=coverageSign(P[u],P[t],cc);C[u][t]=s;totals.trueComparisons++}
 for(let u=0;u<2*L;u++)for(let t=0;t<2*L;t++){assert(C[u][t]>0,"support clique");totals.strictSupportAll++}
 const misses=new Set();
 for(let j=0;j<2*L;j++){
    const t=2*L+j,bad=S.map((_,i)=>i).filter(i=>C[i][t]<=0);
    assert(bad.length===1&&bad[0]===T[j].miss&&C[bad[0]][t]<0,"witness strict miss");
    misses.add(bad[0]);totals.strictWitnessRows++;totals.missedSupportSigns++;
    const mirror=2*L+(j^1);assert(C[t][mirror]<0,"mirror strict miss");totals.mirrorMissSigns++;
 }
 assert(misses.size===2*L);
 const pweight=Q(1,2*L-1),value=mul(Q(2*L),pweight);
 for(let t=0;t<N;t++){let m=S.filter((_,i)=>C[i][t]>0).length;assert(m>=2*L-1);totals.primalRows++}
 for(let u=0;u<N;u++){let m=T.filter((_,i)=>C[u][2*L+i]>0).length;assert(m<=2*L-1);totals.dualColumns++}
 for(let u=0;u<N;u++){assert(C[u].some(s=>s<=0),"universal candidate");totals.noUniversal++}
 for(let u=0;u<2*L;u++)for(let v=u+1;v<2*L;v++){
    assert(P.every((_,t)=>C[u][t]>0||C[v][t]>0));totals.allSupportPairCovers++
 }
 if(N<=16){
   let cm=P.map((_,u)=>P.reduce((m,_,t)=>C[u][t]>0?m|(1<<t):m,0)),ALL=(1<<N)-1,opt=N;
   for(let m=1;m<=ALL;m++){totals.bruteSubsets++;let c=0;for(let u=0;u<N;u++)if(m&(1<<u))c|=cm[u];if(c===ALL)opt=Math.min(opt,pop(m))}
   assert(opt===2);totals.bruteBanks++;
 }
 totals.banks++;totals.sites+=N;
 let row={L,e,tau:fmt(tau),N,D:D.toString(),radii:radii.map(fmt),aspect:fmt(aspect),minTangentEndpointGap:fmt(minGap),LP:fmt(value),integer:2,gap:fmt(div(Q(2),value)),misses:T.map(p=>p.miss)};
 if(exportCoords)row.sites=P.map((p,i)=>({id:i,r:fmt(p.r),xy:coords(p).map(fmt),direction:p.d.map(fmt)}));
 data.push(row)
}
for(let tau of [Q(3,4),Q(1,2),Q(1,10),Q(1,100),Q(1,10000)])for(let e of [8,16,24])for(let L of [1,2,4,8,20])bank(L,e,tau,e===8&&L<=2);
const result={totals,data};
if(typeof console!=="undefined")console.log(JSON.stringify(result));if(typeof returnResult==="function")returnResult(result);
