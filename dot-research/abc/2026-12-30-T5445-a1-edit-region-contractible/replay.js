'use strict';
const result=(()=>{
/* Global unequal-margin transportation inequality, exact finite audit. */
let stats={asserts:0,rootEnclosures:0,signTests:0,stocks:0,homotopyPoints:0,supportChecks:0,outsideChecks:0,physicalLabels:0,gapChecks:0,normalFiberChecks:0,quadraticControls:0,linearControls:0};
const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},B=BigInt,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=B(n);d=B(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let z=a[0]*b[1]-a[1]*b[0];return z<0n?-1:z>0n?1:0},sq=a=>mul(a,a),Z=R(0),O=R(1),sum=a=>a.reduce(add,Z),sumI=a=>a.reduce((s,x)=>s+x,0n),range=n=>Array.from({length:n},(_,i)=>i);

function isqrt(n){assert(n>=0n);if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x){assert(x*x<=n&&(x+1n)*(x+1n)>n);return x}x=y}}
const D=1n<<160n;
function sqrtBounds(a){assert(a[0]>=0n);let k=isqrt(a[0]*D*D/a[1]),l=R(k,D),h=R(k+1n,D);assert(cmp(sq(l),a)<=0&&cmp(sq(h),a)>0);stats.rootEnclosures++;return[l,h]}
const I=a=>[a,a],Iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],Ineg=a=>[[-a[1][0],a[1][1]],[-a[0][0],a[0][1]]],Isub=(a,b)=>Iadd(a,Ineg(b)),imin=a=>a.reduce((p,q)=>cmp(p,q)<=0?p:q),imax=a=>a.reduce((p,q)=>cmp(p,q)>=0?p:q),Imul=(a,b)=>{let x=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return [imin(x),imax(x)]},Idiv=(a,b)=>{assert(cmp(b[0],Z)>0);return Imul(a,[div(O,b[1]),div(O,b[0])])},Isqrt=a=>{assert(cmp(a[0],Z)>=0);return [sqrtBounds(a[0])[0],sqrtBounds(a[1])[1]]},Iscale=(a,b)=>Imul(a,I(b)),Ione=I(O),Izero=I(Z),Isq=a=>Imul(a,a),sign=a=>{stats.signTests++;return cmp(a[0],Z)>0?1:cmp(a[1],Z)<0?-1:0},ser=x=>x.map(String),iser=x=>x.map(ser);

const V=(a)=>a.map(x=>Array.isArray(x)?R(x[0],x[1]):R(x)),VA=(a,b)=>a.map((x,i)=>add(x,b[i])),VS=(a,b)=>a.map((x,i)=>sub(x,b[i])),SC=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm=a=>dot(a,a),eq=(a,b)=>a.every((x,i)=>cmp(x,b[i])===0),zeroV=d=>range(d).map(()=>Z),basis=(d,i)=>range(d).map(j=>i===j?O:Z),l1=a=>sum(a.map(x=>[abs(x[0]),x[1]])),Ivec=a=>a.map(I),IDot=(a,b)=>a.reduce((s,x,i)=>Iadd(s,Imul(x,b[i])),Izero),IVA=(a,b)=>a.map((x,i)=>Iadd(x,b[i])),ISC=(a,s)=>a.map(x=>Imul(x,s)),unitI=a=>{let n=sqrtBounds(norm(a));return a.map(x=>Idiv(I(x),n))};
function E(p,n,c2){let u=unitI(p),N=unitI(n),c=sqrtBounds(c2),a=IDot(u,N),ca=Imul(c,a),rho=Isub(Isqrt(Iadd(Isub(Ione,I(c2)),Imul(I(c2),Isq(a)))),ca),e=IVA(ISC(u,c),ISC(N,rho)),len=Isub(IDot(e,e),Ione);assert(cmp(len[0],Z)<=0&&cmp(len[1],Z)>=0);assert(sign(rho)>0&&sign(a)>0);return {u,N,e,rho,a,c}}
function run(S){let {d,C,v,z,n,sep,levels,c2}=S,rest=C.filter(x=>!eq(x,v)),maxSep=rest.map(q=>dot(sep,q)).reduce((a,b)=>cmp(a,b)>=0?a:b),rad=[O,...C.map(l1)].reduce((a,b)=>cmp(a,b)>=0?a:b);
assert(cmp(dot(sep,v),maxSep)>0&&rest.some(q=>eq(q,z)));for(let x of C)if(norm(x)[0]!==0n){let u=SC(x,div(O,norm(x))),xx=SC(u,div(O,norm(u)));assert(eq(x,xx));stats.physicalLabels++}
let hv=dot(n,v);assert(cmp(hv,Z)>0&&cmp(dot(n,z),hv)===0);for(let q of C){assert(cmp(dot(n,q),hv)<=0);stats.supportChecks++}
let out=[];
for(let T of levels){let p=VA(SC(v,sub(O,T)),SC(z,T));let dSep=sub(dot(sep,p),maxSep);assert(sign(I(dSep))>0);assert(cmp(dot(n,p),hv)===0);stats.outsideChecks++;let delta=div(dSep,l1(sep)),{u,N,e,rho,a,c}=E(p,n,c2),g=Isub(IDot(e,Ivec(p)),Imul(c,sqrtBounds(norm(p)))),b1=Iscale(Imul(Isub(Ione,c),a),div(delta,R(2))),b2=Iscale(Imul(c,Isq(a)),div(sq(delta),mul(R(32),rad))),LB=imin([b1[0],b2[0]]);assert(cmp(LB,Z)>0);
let minGap=null;
let Q=rest.slice();for(let j=0;j<rest.length-1;j++)Q.push(SC(VA(rest[j],rest[j+1]),R(1,2)));for(let q of Q){let f=Isub(IDot(e,Ivec(q)),Imul(c,sqrtBounds(norm(q)))),gap=Isub(g,f),D0=Idiv(I(sub(hv,dot(n,q))),sqrtBounds(norm(n))),T0=Isub(sqrtBounds(norm(q)),IDot(u,Ivec(q))),alt=Iadd(Imul(rho,D0),Imul(c,T0));assert(cmp(D0[0],Z)>=0||cmp(D0[1],Z)>=0);assert(cmp(gap[0],alt[1])<=0&&cmp(alt[0],gap[1])<=0);assert(cmp(gap[0],LB)>0||cmp(gap[0],LB)===0);minGap=minGap===null||cmp(gap[0],minGap)<0?gap[0]:minGap;stats.gapChecks++}
stats.homotopyPoints++;out.push({T:ser(T),p:p.map(ser),deltaLower:ser(delta),gapLower:ser(LB),testedGapLower:ser(minGap),e:e.map(iser)})}
let normals=S.normals||[n];
for(let a0 of normals)for(let b0 of normals)for(let t of [R(0),R(1,4),R(1,2),R(3,4),R(1)]){let nn=VA(SC(a0,sub(O,t)),SC(b0,t));assert(sgnPos(dot(nn,v)));for(let q of C)assert(cmp(dot(nn,q),dot(nn,v))<=0);E(v,nn,c2);stats.normalFiberChecks++}
stats.stocks++;return {d,name:S.name,C:C.map(q=>q.map(ser)),v:v.map(ser),z:z.map(ser),normal:n.map(ser),separator:sep.map(ser),levels:out}
}
function sgnPos(x){return cmp(x,Z)>0}
let stocks=[];
for(let d=2;d<=5;d++)for(let mode=0;mode<2;mode++){let C=range(1<<d).map(j=>V(range(d).map(i=>j&(1<<i)?1:mode===0?-1:0))),v=V(range(d).map(()=>1)),z=v.slice();z[0]=R(mode===0?-1:0);let n=basis(d,d-1),sep=V(range(d).map(()=>1)),levels=[R(3,4),R(1,2),R(1,4),R(1,8),Z],normals=range(d).map(i=>basis(d,i));stocks.push({d,C,v,z,n,sep,levels,normals,c2:R(9,25),name:mode===0?"centered hypercube":"origin-boundary cube"})}
for(let d=3;d<=6;d++){let v=V(range(d).map(i=>i<2?1:0)),z=V(range(d).map(i=>i===0?-1:i===1?1:0)),C=[v,z,V(range(d).map(i=>i<2?-1:0)),V(range(d).map(i=>i===0?1:i===1?-1:0)),zeroV(d)],n=VA(basis(d,1),basis(d,d-1)),sep=VA(basis(d,0),basis(d,1)),levels=[R(3,4),R(1,2),R(1,4),Z];stocks.push({d,C,v,z,n,sep,levels,normals:[n,basis(d,0),basis(d,1)],c2:R(1,2),name:"embedded square"})}
let results=stocks.map(run);
let sharp=[];
for(let k=1;k<=24;k++){let eps=R(1,B(2)**B(k)),c=R(3,5),t=Isub(Ione,Idiv(Ione,sqrtBounds(add(O,sq(eps))))),gap=Iscale(t,c),lo=mul(R(1,4),mul(c,sq(eps))),hi=mul(R(1,2),mul(c,sq(eps)));assert(cmp(gap[0],lo)>0&&cmp(gap[1],hi)<0);stats.quadraticControls++;
let D=R(1,B(2)**B(k)),v=V([2,0]),w=V([sub(R(2),D),0]),e=V([1,0]),f=mul(sub(O,c),D),actual=sub(sub(dot(e,v),mul(c,v[0])),sub(dot(e,w),mul(c,w[0])));assert(cmp(f,actual)===0);stats.linearControls++;sharp.push({k,delta:ser(eps),quadratic:iser(gap),linear:ser(actual)})}
return {stats,results,sharp};
})();
console.log(JSON.stringify(result));