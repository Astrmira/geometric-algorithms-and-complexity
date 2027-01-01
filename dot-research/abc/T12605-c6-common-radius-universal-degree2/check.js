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
let stats={banks:[],missingSigns:0,incidentEnclosures:0,selectedVolumes:0,all4Certified:0,all5Certified:0,all4Uncertified:0,all5Uncertified:0};
function combos(n,r,fn,a=[],i=0){if(!r){fn(a);return;}for(let j=i;j<=n-r;j++)combos(n,r-1,fn,[...a,j],j+1);}
function validate(C,rr,labels,P,tag){
 for(let i=0;i<P.length;i++)for(let j=0;j<C.length;j++){let p=sub(norm(minus(P[i],C[j])),rr);if(labels[i].includes(j)){A(p[0]<=0n&&p[1]>=0n,"analytic equality enclosure");stats.incidentEnclosures++;}else{A(sgn(p)>0,"certified nonincident positive "+tag);stats.missingSigns++;}}
 for(let j=0;j<C.length;j++){let Q=P.filter((_,i)=>labels[i].includes(j));A(Q.length===4&&sgn(dot(minus(Q[1],Q[0]),cross(minus(Q[2],Q[0]),minus(Q[3],Q[0]))))!==0,"certified selected determinant");stats.selectedVolumes++;}
 let p4=0,p5=0,z4=0,z5=0;
 combos(P.length,4,ids=>{let Q=ids.map(i=>P[i]);if(sgn(dot(minus(Q[1],Q[0]),cross(minus(Q[2],Q[0]),minus(Q[3],Q[0])))))p4++;else z4++;});
 combos(P.length,5,ids=>{let Q=ids.map(i=>P[i]),Q0=Q[0],M=Q.slice(1).map(q=>minus([...q,norm(q)],[...Q0,norm(Q0)]));if(sgn(det(M)))p5++;else z5++;});
 stats.all4Certified+=p4;stats.all5Certified+=p5;stats.all4Uncertified+=z4;stats.all5Uncertified+=z5;
 stats.banks.push({tag,owners:C.length,sites:P.length,labels:labels.length,selected:C.length,all4Certified:p4,all4Uncertified:z4,all5Certified:p5,all5Uncertified:z5});
}
// rotate selected pair circle point about pair's axis, preserving exact two incidences.
function arc(x,i,j,C,t){let m=scale(plus(C[i],C[j]),R(1,2)),a=unit(minus(C[j],C[i])),d=minus(x,m),den=add(O,sq(t)),co=div(sub(O,sq(t)),den),si=div(mul(TWO,t),den);return plus(m,plus(scale(d,co),scale(cross(a,d),si)));}
function pathBank(s,sparse){
 let r=4,b=4,u=sq(s),L=div(sub(O,sq(u)),add(O,sq(u))),kap=mul(TWO,L),x0=mul(R(99,100),sqrt(mul(mul(TWO,kap),sub(O,L)))),step=pow(s,8),
 v=Array.from({length:b},(_,j)=>{let t=mul(R(j+1),u),d=add(O,sq(t));return [Z,div(mul(TWO,t),d),div(sub(O,sq(t)),d)];}),w=v.map(x=>[Z,x[2],neg(x[1])]),
 a=Array.from({length:r},(_,i)=>add(x0,mul(step,R(i+1)))),C=a.map(x=>[x,Z,Z]).concat(v.map(x=>scale(x,kap))),E=V(1,0,0);
 let labels=[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[0,4],[0,5],[0,7],[1,4],[1,6],[2,5],[2,7],[3,4],[3,6],[3,7]];
 if(sparse)labels=labels.filter((_,i)=>i%4!==0);
 for(let i=0;i<C.length;i++){let n=labels.filter(a=>a.includes(i)).length;while(n++<4)labels.push([i]);}
 let P=labels.map(k=>{let i=k[0],j=k[1];
  if(k.length===2&&j<r){let x=mul(R(1,2),add(a[i],a[j])),y=mul(R(rand(201)-100,300),u);return [x,y,neg(sqrt(sub(sub(O,sq(sub(x,a[i]))),sq(y))))];}
  if(k.length===2&&i>=r){let U=unit(plus(v[i-r],v[j-r])),c=dot(v[i-r],U),x=mul(R(rand(201)-100,400),u),base=mul(kap,c),q=add(base,sqrt(sub(add(O,sq(base)),add(sq(kap),sq(x)))));return plus(scale(E,x),scale(U,q));}
  if(k.length===2){let x=add(a[i],mul(step,R(rand(201)-100,1000))),r2=sub(O,sq(sub(x,a[i]))),Dj=div(sub(add(add(sq(x),r2),sq(kap)),O),mul(TWO,kap)),T=sqrt(sub(r2,sq(Dj)));return plus(scale(E,x),plus(scale(v[j-r],Dj),scale(w[j-r],rand(2)?T:neg(T))));}
  if(i<r){let x=add(a[i],mul(step,R(rand(201)-100,1000))),y=mul(u,R(rand(201)-100,300));return [x,y,neg(sqrt(sub(sub(O,sq(sub(x,a[i]))),sq(y))))];}
  let p=mul(u,R(rand(201)-100,1000)),q=mul(u,R(rand(201)-100,1000)),t=add(sq(p),sq(q)),dir=scale(plus(scale(v[i-r],sub(O,t)),plus(scale(E,mul(TWO,p)),scale(w[i-r],mul(TWO,q)))),div(O,add(O,t)));return plus(C[i],dir);
 });
 validate(C,O,labels,P,"two-path "+"1/"+String(D/s[0])+(sparse?" sparse":" dense"));
}
function K5(){
 let q=mul(R(1,2),sqrt(R(3))),z=V(0,0,1),C=[[O,Z,Z],[R(-1,2),q,Z],[R(-1,2),neg(q),Z],scale(z,R(9,10)),scale(z,R(-9,10))],rr=R(13,16),labels=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)labels.push([i,j]);
 let P=labels.map(([i,j])=>{
  let p;if(i>=3)p=V(0,0,0).map((v,k)=>k===0?R(1,20):v);else if(j<3)p=scale(plus(C[i],C[j]),R(3,4));else{let m=scale(plus(C[i],C[j]),R(1,2)),d=unit(plus(scale(C[i],R(9,10)),scale(z,R(j===3?1:-1))));p=plus(m,scale(d,R(3,5)));}
  return arc(p,i,j,C,R(rand(201)-100,10000));
 });validate(C,rr,labels,P,"K5");
}
pathBank(R(1,40),false);pathBank(R(1,80),true);K5();console.log(JSON.stringify(stats,null,2));
