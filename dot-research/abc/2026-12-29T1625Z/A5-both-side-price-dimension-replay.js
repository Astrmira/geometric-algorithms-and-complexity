'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}

function numv(a){return Number(a[0])/Number(a[1])}
function unitRetract(target){
 let n=target.length,p=Array(n).fill(z);p[0]=target[0]>0?R(-1):one;
 let w=target.map((x,i)=>R(BigInt(Math.round((x-numv(p[i]))*2**42)),2n**42n));
 let u=sub(p,scale(w,D(M(two,dot(p,w)),dot(w,w))));chk(C(dot(u,u),one)===0,'unit exact');return u;
}
function compatibility(A0,B0,table){
 const m=A0.length,n=B0.length,c=R(101,100),delta=.00001,af=A0.map(numv),bf=B0.map(numv),cf=numv(c);
 const ts=af.map(a=>a*cf).concat(bf.map(b=>b/cf)),unique=[...new Set(ts)].sort((a,b)=>a-b),L=unique.length,G=[];
 G.push([1,...Array(L-1).fill(0)]);for(let i=1;i<L;i++){let alpha=unique[i-1]/unique[i],v=G[i-1].map(a=>a*alpha);v[i]=Math.sqrt(Math.max(0,1-alpha*alpha));G.push(v);}
 const VF=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?1:0));
 const TF=Array.from({length:n},(_,j)=>table.map((r,i)=>(r[j]?2:0)+(i===0?(j+1)/100:0)));
 let U=[],W=[];
 for(let i=0;i<m;i++){let vv=G[unique.indexOf(ts[i])].map(a=>a*Math.sqrt(1-delta)/cf).concat(VF[i].map(a=>a*Math.sqrt(delta)*af[i])),norm=vv.reduce((s,a)=>s+a*a,0);chk(norm<1,'candidate filler slack');vv.push(Math.sqrt(1-norm),0);U.push(unitRetract(vv));}
 for(let j=0;j<n;j++){let ww=G[unique.indexOf(ts[m+j])].map(a=>a*Math.sqrt(1-delta)/cf).concat(TF[j].map(a=>a*Math.sqrt(delta)/bf[j])),norm=ww.reduce((s,a)=>s+a*a,0);chk(norm<1,'target filler slack');ww.push(0,Math.sqrt(1-norm));W.push(unitRetract(ww));}
 let Q=U.map((u,i)=>scale(u,M(two,A0[i]))),T=W.map((w,j)=>scale(w,B0[j])),count=0,impossible=0,boundary=0,feasibleNeg=0;
 for(let i=0;i<m;i++){chk(C(dot(Q[i],Q[i]),pow(M(two,A0[i]),2))===0,'candidate price');for(let j=0;j<n;j++){let theta=D(A0[i],B0[j]);if(C(theta,one)>=0){chk(!table[i][j],'impossible requested positive');impossible++;if(C(theta,one)===0)boundary++;}else if(!table[i][j])feasibleNeg++;
 chk(C(M(two,dot(Q[i],T[j])),dot(Q[i],Q[i]))===(table[i][j]?1:-1),'arbitrary-radius strict sign');count++;}}
 for(let j=0;j<n;j++)chk(C(dot(T[j],T[j]),pow(B0[j],2))===0,'target price');
 // all labels distinct within and across each side
 let V=Q.concat(T);for(let i=0;i<V.length;i++)for(let j=0;j<i;j++)chk(!eq(V[i],V[j]),'distinct label');
 return{candidateLevels:A0.map(f),targetRadii:B0.map(f),table,dim:Q[0].length,count,impossible,boundary,feasibleNeg};
}
function orthoplex(m){
 const K=BigInt(m)**4n,eps=R(1,2n*BigInt(m)**8n),d=Math.ceil(m/2),Q=[],T=[],U=[];
 for(let i=0;i<m;i++){
  let s=Array(d).fill(z),k=Math.floor(i/2);s[k]=R(i%2?-1:1);U.push(s);
  let A=R(K**BigInt(i+1));Q.push(scale(s,M(two,A)));T.push(scale(s,D(A,S(one,eps))));
 }
 let checks=0;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){let v=C(M(two,dot(Q[i],T[j])),dot(Q[i],Q[i]));chk(v===(i===j?1:-1),'orthoplex strict table');checks++;}
 let delta=R(2,K),gamma=M(delta,M(A(one,delta),R(m-1))),bound=D(R(m),A(two,gamma));
 chk(C(bound,R(d-1))>0,'dimension lower below d-1');
 // exact dual comparison of diagonal and off-diagonal thresholds
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){let theta=M(S(one,eps),R(1,K**BigInt(j-i)));chk(C(theta,R(1,K))<=0,'theta upper');}
 return{m,K:String(K),epsilon:f(eps),dimension:d,rankLower:f(bound),checks,maxPriceBits:(Q.at(-1).find(a=>C(a,z))?.[0]?.toString(2).length??0)*2};
}
const cases=[];
for(let k=0;k<20;k++){
 let m=4+k%4,n=3+k%5,A0=[],B0=[];
 for(let i=0;i<m;i++)A0.push(R(1+((i*7+k*3)%13),2));
 for(let j=0;j<n;j++)B0.push(R(1+((j*5+k*2)%13),2));
 let table=A0.map((a,i)=>B0.map((b,j)=>C(a,b)<0&&((i*17+j*11+k)%5<3)));
 cases.push(compatibility(A0,B0,table));
}
const data={compatibility:cases,orthoplex:[3,4,5,8,16,32,64].map(orthoplex)};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;