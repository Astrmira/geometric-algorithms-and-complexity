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

function gauss(M,y){let n=y.length;if(!n)return [];let a=M.map((r,i)=>r.concat(y[i]?[y[i]]:[Z]));for(let i=0;i<n;i++){let j=i;while(j<n&&!sgn(a[j][i]))j++;A(j<n,"Gram rank");[a[i],a[j]]=[a[j],a[i]];let v=a[i][i];a[i]=a[i].map(w=>div(w,v));for(let k=0;k<n;k++)if(k!==i){let t=a[k][i];a[k]=a[k].map((w,l)=>sub(w,mul(t,a[i][l])));}}return a.map(r=>r[n]);}
function prod(A,B){let c=Array.from({length:A.length+B.length-1},()=>Z);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)c[i+j]=add(c[i+j],mul(A[i],B[j]));return c;}

let r=6,b=6,T=[[0,1,6],[1,2,7],[2,3,8],[3,6,7],[0,7,8],[1,8,9]],P2=[[0,9],[0,10],[1,10],[2,6],[2,11],[3,9],[3,11],[4,6],[4,7],[4,10],[4,11],[5,8],[5,9],[5,10],[5,11]],labels=T.concat(P2),m=R(-200),heights=[R(0),R(-32),R(-2),R(-8),R(0),R(0),R(0)],bc=[],bound=[Z],x=Z;
for(let j=0;j<b;j++){let B=add(x,sqrt(sub(heights[j],m)));bc.push(B);x=add(B,sqrt(sub(heights[j+1],m)));bound.push(x);}
let a=Array.from({length:r},(_,i)=>R(i+1)),Q=a.map(x=>[Z,neg(mul(TWO,x)),Z,sq(x)]).concat(bc.map(y=>[O,Z,neg(mul(TWO,y)),add(sq(y),m)])),
 L=Q.map(([A,B,C,D0])=>({b:mul(R(1,2),add(A,D0)),c:[mul(R(-1,4),B),mul(R(-1,4),C),mul(R(1,4),sub(A,D0))]}));
function redScore(i,x){return sub(sq(a[i]),mul(mul(TWO,a[i]),x));}
let xy=labels.map(I=>{
 let red=I.filter(i=>i<r),blue=I.filter(i=>i>=r).map(i=>i-r),x,y;
 if(blue.length===2){x=a[red[0]];y=bound[blue[0]+1];return [x,y];}
 if(red.length===2)x=mul(R(1,2),add(a[red[0]],a[red[1]]));else x=add(a[red[0]],R(rand(101)-50,1000));
 let j=blue[0],h=sub(redScore(red[0],x),sq(x)),t=sqrt(sub(h,m)),lo=sub(bc[j],t),hi=add(bc[j],t),
 left=j===0||sgn(sub(lo,bound[j]))>0,right=j===b-1||sgn(sub(bound[j+1],hi))>0;A(left||right,"strict ledger");y=left&&(!right||rand(2))?lo:hi;return [x,y];
});
let U=xy.map(([x,y])=>{let d=add(O,add(sq(x),sq(y)));return scale([mul(TWO,x),mul(TWO,y),sub(TWO,d)],div(O,d));});
const val=(i,u)=>sub(L[i].b,mul(TWO,dot(L[i].c,u)));
let base=0,inc=0,ranks=0,basevol=0,conn=0;
for(let k=0;k<labels.length;k++){let I=labels[k],u=U[k],v=val(I[0],u),ds=I.slice(1).map(i=>minus(L[i].c,L[I[0]].c));A(ds.length===1?sgn(norm(cross(ds[0],u)))>0:sgn(dot(u,cross(ds[0],ds[1])))!==0,"transversality");ranks++;
for(let i=0;i<L.length;i++){let d=sub(val(i,u),v);if(I.includes(i)){A(d[0]<=0n&&d[1]>=0n,"analytic tie");inc++;}else{A(sgn(d)>0,"strict base");base++;}}
}
for(let j=0;j<L.length;j++){let V0=U.filter((u,i)=>labels[i].includes(j));A(V0.length===4&&sgn(det(V0.slice(1).map(w=>minus(w,V0[0]))))!==0,"limit volume");basevol++;}
for(let k=-1;k<labels.length;k++){let adj=Array.from({length:L.length},()=>[]);labels.forEach((I,i)=>{if(i!==k)for(let p of I)for(let q of I)if(p!==q)adj[p].push(q);});let seen=new Set([0]),s=[0];while(s.length){let u=s.pop();for(let w of adj[u])if(!seen.has(w)){seen.add(w);s.push(w);}}A(seen.size===L.length,"connected even after deleting site");conn++;}
let stats={baseStrict:base,baseIncidenceEnclosures:inc,transverse:ranks,limitVolumes:basevol,connectivityChecks:conn,banks:[]};
function run(ep){
 let C=L.map(l=>scale(l.c,ep)),R2=L.map(l=>add(sub(O,mul(ep,l.b)),mul(sq(ep),norm(l.c)))),X=labels.map((I,k)=>{let i=I[0],A0=I.slice(1).map(j=>minus(L[j].c,L[i].c)),h=I.slice(1).map(j=>mul(R(1,2),sub(L[j].b,L[i].b))),G=A0.map(a=>A0.map(b=>dot(a,b))),coef=gauss(G,h.map((v,j)=>sub(v,dot(A0[j],C[i])))),p=plus(C[i],coef.reduce((x,v,j)=>plus(x,scale(A0[j],v)),V(0,0,0))),delta=minus(U[k],p),s=sqrt(div(sub(R2[i],norm(minus(p,C[i]))),norm(delta)));return plus(p,scale(delta,s));});
 let signs=0,inci=0,vol=0,angles=0,mx=0n;
 for(let k=0;k<X.length;k++){let I=labels[k];for(let j=0;j<L.length;j++){let p=sub(norm(minus(X[k],C[j])),R2[j]);if(I.includes(j)){A(p[0]<=0n&&p[1]>=0n,"analytic equality enclosure");inci++;}else{A(sgn(p)>0,"physical strict");signs++;}}
 for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++){let a=minus(X[k],C[I[i]]),b=minus(X[k],C[I[j]]),v=div(norm(cross(a,b)),mul(norm(a),norm(b)));A(sgn(dot(a,b))>0&&sgn(sub(v,mul(R(10000000000),sq(ep))))<0,"physical acute");if(v[1]>mx)mx=v[1];angles++;}
 }
 for(let i=0;i<C.length;i++){let Q=X.filter((x,j)=>labels[j].includes(i));A(sgn(det(Q.slice(1).map(x=>minus(x,Q[0]))))!==0,"physical volume");vol++;}
 stats.banks.push({eps:"1/"+String(D/ep[0]),owners:C.length,sites:X.length,degree3sites:6,strictSigns:signs,incidenceEnclosures:inci,volumes:vol,angles,maxSinSqUpperScale1e18:String(ceil(mx*10n**18n,D))});
}
run(R(1,1000000000));run(R(1,10000000000));console.log(JSON.stringify(stats,null,2));
