"use strict";
// Certified real algebraic contacts: exact scaled rational intervals at every operation.
// Analytic construction guarantees incidences exactly; intervals prove strict other-power and determinant signs.
const D=10n**70n,Z=[0n,0n],O=[D,D],TWO=[2n*D,2n*D],A=(b,m)=>{if(!b)throw Error(m)};
function f(n,d){A(d>0n,"den");let q=n/d,r=n%d;return q-(r<0n?1n:0n)}
function ceil(n,d){return -f(-n,d)}
function R(n,d=1){n=BigInt(n);d=BigInt(d);return [f(n*D,d),ceil(n*D,d)]}
const min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y),neg=a=>[-a[1],-a[0]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>add(a,neg(b)),
mul=(a,b)=>{let v=a.flatMap(x=>b.map(y=>x*y));return [f(min(v),D),ceil(max(v),D)]},div=(a,b)=>{A(b[0]>0n||b[1]<0n,"den excludes zero");if(b[1]<0n)return div(neg(a),neg(b));let v=a.flatMap(x=>b.map(y=>[f(x*D,y),ceil(x*D,y)]));return [min(v.map(x=>x[0])),max(v.map(x=>x[1]))]},sq=a=>mul(a,a),
V=(...a)=>a.map(x=>R(x)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,x)=>a.map(v=>mul(v,x)),
dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),
cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],
sgn=a=>a[0]>0n?1:a[1]<0n?-1:0;
function isqrt(n){A(n>=0n,"sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const sqrt=a=>{A(a[0]>=0n,"sqrt interval positive");let l=isqrt(a[0]*D),u=isqrt(a[1]*D);return [l,u+(u*u===a[1]*D?0n:1n)]},unit=a=>scale(a,div(O,sqrt(norm(a)))),pow=(a,n)=>{let b=O;for(let i=0;i<n;i++)b=mul(a,b);return b;};
let seed=123179n;const rand=n=>{seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number(seed%BigInt(n));};
function det(M){let n=M.length;if(n===1)return M[0][0];let y=Z;for(let j=0;j<n;j++){let t=mul(M[0][j],det(M.slice(1).map(r=>r.filter((_,k)=>k!==j))));y=j%2?sub(y,t):add(y,t);}return y;}

let r=4,b=4,a=Array.from({length:r},(_,i)=>R(991+i,1000)),CE=[[0,4],[0,5],[0,7],[1,4],[1,6],[2,5],[2,7],[3,4],[3,6],[3,7]],labels=[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],...CE],Q=a.map(x=>[Z,neg(mul(TWO,x)),Z,sq(x)]).concat(Array.from({length:b},(_,j)=>[O,Z,neg(R(2*(j+1))),R((j+1)**2-2)]));
let xy=labels.map(([i,j])=>{if(j<r){let x=mul(R(1,2),add(a[i],a[j])),y=add(R(10),R(rand(1000),1000));return [x,y];}if(i>=r){return [R(rand(101),1000),R(2*(i-r)+3,2)];}
let x=add(a[i],R(rand(101)-50,1000000)),T=sqrt(sub(add(TWO,sq(a[i])),add(mul(mul(TWO,a[i]),x),sq(x))));return [x,add(R(j-r+1),rand(2)?T:neg(T))];});
let U=xy.map(([x,y])=>{let d=add(O,add(sq(x),sq(y)));return scale([mul(TWO,x),mul(TWO,y),sub(TWO,d)],div(O,d));}),L=Q.map(([A,B,C,D0])=>({b:mul(R(1,2),add(A,D0)),c:[mul(R(-1,4),B),mul(R(-1,4),C),mul(R(1,4),sub(A,D0))]}));
const val=(i,u)=>sub(L[i].b,mul(TWO,dot(L[i].c,u)));
let base=0,inc=0,rank=0,vol=0;
for(let k=0;k<U.length;k++){let [i,j]=labels[k],p=U[k],v=val(i,p),dh=minus(L[j].c,L[i].c);A(sgn(norm(cross(dh,p)))>0,"transverse");rank++;
for(let l=0;l<L.length;l++){let d=sub(val(l,p),v);if(labels[k].includes(l)){A(d[0]<=0n&&d[1]>=0n,"analytic equality");inc++;}else{A(sgn(d)>0,"base strict");base++;}}}
for(let i=0;i<L.length;i++){let P=U.filter((u,j)=>labels[j].includes(i));A(sgn(det(P.slice(1).map(x=>minus(x,P[0]))))!==0,"limit volume");vol++;}
let stats={baseStrict:base,baseIncidenceEnclosures:inc,transverse:rank,limitVolumes:vol,banks:[]};
function run(ep){
 let C=L.map(l=>scale(l.c,ep)),RR=L.map(l=>add(sub(O,mul(ep,l.b)),mul(sq(ep),norm(l.c)))),P=labels.map(([i,j],k)=>{let d=minus(L[j].c,L[i].c),h=mul(R(1,2),sub(L[j].b,L[i].b)),p=plus(C[i],scale(d,div(sub(h,dot(d,C[i])),norm(d)))),delta=minus(U[k],p),s=sqrt(div(sub(RR[i],norm(minus(p,C[i]))),norm(delta)));return plus(p,scale(delta,s));});
 let signs=0,inc=0,v=0,angles=0,maxHi=0n;
 for(let i=0;i<P.length;i++){for(let j=0;j<C.length;j++){let p=sub(norm(minus(P[i],C[j])),RR[j]);if(labels[i].includes(j)){A(p[0]<=0n&&p[1]>=0n,"exact formula enclosure");inc++;}else{A(sgn(p)>0,"strict physical");signs++;}}let [j,k]=labels[i],a=minus(P[i],C[j]),b=minus(P[i],C[k]),t=div(norm(cross(a,b)),mul(norm(a),norm(b)));A(sgn(dot(a,b))>0&&sgn(sub(t,mul(R(1000),sq(ep))))<0,"acute bound");if(t[1]>maxHi)maxHi=t[1];angles++;}
 for(let j=0;j<C.length;j++){let Q=P.filter((p,i)=>labels[i].includes(j));A(Q.length===4&&sgn(det(Q.slice(1).map(x=>minus(x,Q[0]))))!==0,"physical volume");v++;}
 stats.banks.push({eps:"1/"+String(D/ep[0]),owners:C.length,sites:P.length,strictSigns:signs,incidenceEnclosures:inc,volumeChecks:v,angles,maxSinSqUpperScale1e16:String(ceil(maxHi*10n**16n,D))});
}
run(R(1,1000000));run(R(1,10000000));console.log(JSON.stringify(stats,null,2));
