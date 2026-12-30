'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sq=a=>mul(a,a),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},eq=(a,b)=>cmp(a,b)===0,Z=R(0),O=R(1),H=R(1,2),fmt=a=>a[0]+'/'+a[1],min=(a,b)=>cmp(a,b)<0?a:b;
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(1){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrtBounds(x){assert(cmp(x,Z)>0,'positive square root');let D=10n**16n,k=isqrt((x[0]*D*D)/x[1]);return [R(k,D),R(k+1n,D)]}
function root(m,r,a){
 const e=sub(O,a),g2=div(e,R(3)),ge=div(mul(e,R(m)),R(5*m-4)),g0=div(e,R(2*m-1));
 const W=g=>add(div(add(O,a),R(2)),mul(sub(R(2,m),R(3,2)),g)),
 T=g=>add(add(a,div(e,R(m))),mul(R(1-m,m),g)),F=g=>sub(mul(W(g),T(g)),sq(add(a,g)));
 if(r===2)return [g2,g2];
 if(r%2===0)return[ge,ge];
 let lo=g0,hi=ge;assert(cmp(F(lo),Z)>0&&cmp(F(hi),Z)<0,'odd root bracket');for(let i=0;i<48;i++){let mid=div(add(lo,hi),R(2));if(cmp(F(mid),Z)>0)lo=mid;else hi=mid;}return [lo,hi];
}
function spec(m,r,a){
 let [lo,hi]=root(m,r,a),W=g=>add(div(add(O,a),R(2)),mul(sub(R(2,m),R(3,2)),g));
 const edge=[add(a,lo),add(a,hi)],miss=[sub(a,hi),sub(a,lo)],within=[sub(O,mul(R(2),hi)),sub(O,mul(R(2),lo))],comp=[W(hi),W(lo)];
 return {lo,hi,edge,miss,within,comp}
}
function bank(m,r,S){
 const mu=sub(O,div(O,sq(R(S)))),a=div(H,mu),data=spec(m,r,a),odd=r%2,P=(r-odd)/2,n=m*r,
 gammaLo=mul(mu,data.lo),gammaHi=mul(mu,data.hi);
 const eps=div(gammaLo,R(100*n)),s=Array.from({length:n},(_,i)=>sub(R(S),mul(eps,R(i+1,n+1)))),
 norms=s.map(t=>sub(O,div(O,sq(t))));
 let count=0,missCount=0,eqShell=0,unequalLess=0,minMarginLo=null;
 for(let i=0;i<n;i++){
   assert(cmp(norms[i],H)>0&&cmp(norms[i],mu)<0,'strict arbitrary radius cap');
   for(let j=0;j<n;j++)if(i!==j){
    let gi=Math.floor(i/m),gj=Math.floor(j/m),range,status;
    if(gi===gj){if(odd&&gi===r-1){range=data.miss;status=false}else{range=data.within;status=true}}
    else if(gi<P*2&&gj<P*2&&(gi^1)===gj){status=i%m===j%m;range=status?data.edge:data.miss}
    else if(odd&&(gi===r-1||gj===r-1)){range=data.edge;status=true}
    else{range=data.comp;status=true}
    assert(cmp(range[0],Z)>0,'positive normalized directional dot bank');
    // Actual equal-shell extremum margin. Every true dot interval scales by μ.
    let sh=status?sub(mul(mu,range[0]),H):sub(H,mul(mu,range[1]));
    assert(cmp(sh,gammaLo)>=0,'equal shell normalized directional maximum');
    if(range===data.edge||range===data.miss)eqShell++;
    // Same physical direction stock with actual unequal s_i and v_i radius sqrt(s_i²−1).
    const [p,q]=sqrtBounds(mul(norms[i],norms[j])), actualLo=mul(p,range[0]),actualHi=mul(q,range[1]),threshold=div(s[j],mul(R(2),s[i]));
    let marginLo=status?sub(actualLo,threshold):sub(threshold,actualHi),
        marginHi=status?sub(actualHi,threshold):sub(threshold,actualLo);
    assert(cmp(marginLo,Z)>0,'actual true directed hyperbolic service/miss after radial variation');
    if(cmp(marginHi,gammaLo)<0)unequalLess++;
    minMarginLo=minMarginLo?min(minMarginLo,marginLo):marginLo;
    count++;if(!status)missCount++;
   }
 }
 assert(unequalLess>0,'actual smaller margin in unequal family');
 return{m,r,S,mu:fmt(mu),a:fmt(a),n,count,missCount,eqShell,unequalLess,gamma:[fmt(gammaLo),fmt(gammaHi)],minMarginLo:fmt(minMarginLo)}
}
let banks=[];
for(let m of [3,4,7,11])for(let r of [2,3,4,7])for(let S of [2,4,32])banks.push(bank(m,r,S));
let monotone=0;
for(let m of [3,5,11])for(let r of [2,3,4,7]){
 let g=root(m,r,H);
 for(let S of [2,4,8,32]){
  let mu=sub(O,div(O,sq(R(S)))),a=div(H,mu),[lo,hi]=root(m,r,a);
  assert(cmp(mul(mu,hi),g[0])<0,'finite radial cap strictly less than unbounded supremum in control');
  monotone++;
 }
}
let out={banks:banks.length,sites:banks.reduce((s,x)=>s+x.n,0),directedComparisons:banks.reduce((s,x)=>s+x.count,0),misses:banks.reduce((s,x)=>s+x.missCount,0),equalShellExactMargins:banks.reduce((s,x)=>s+x.eqShell,0),unequalStrictSmaller:banks.reduce((s,x)=>s+x.unequalLess,0),finiteCapVsUnboundedChecks:monotone,banks};console.log(JSON.stringify(out,null,2));