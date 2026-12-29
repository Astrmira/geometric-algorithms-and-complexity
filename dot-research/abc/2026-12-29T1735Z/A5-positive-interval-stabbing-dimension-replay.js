'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}

function rnd(seed){let k=seed>>>0;return n=>{k=(Math.imul(1664525,k)+1013904223)>>>0;return k%n;};}
function sortedUnique(x){let a=x.slice().sort(C);return a.filter((v,i)=>i===0||C(v,a[i-1])!==0);}
function hit(I){let rest=I.slice().sort((u,v)=>C(u.b,v.b)),L=[],chain=[];while(rest.length){
 let b=rest[0].b,inside=rest.filter(u=>C(u.a,b)<0),a=inside.reduce((v,u)=>C(v,u.a)>0?v:u.a,inside[0].a),x=D(A(a,b),two);L.push(x);chain.push(rest[0]);
 rest=rest.filter(u=>!(C(u.a,x)<0&&C(x,u.b)<0));
 }return{L,chain};}
function disjointDP(I){let a=I.slice().sort((u,v)=>C(u.b,v.b)),d=a.map(()=>1);for(let j=0;j<a.length;j++)for(let i=0;i<j;i++)if(C(a[i].b,a[j].a)<=0)d[j]=Math.max(d[j],d[i]+1);return Math.max(0,...d);}
function brute(I){let E=sortedUnique(I.flatMap(u=>[u.a,u.b])),L=E.slice(1).map((v,i)=>D(A(E[i],v),two));if(L.length>16)return null;let masks=L.map(x=>I.reduce((s,v,i)=>C(v.a,x)<0&&C(x,v.b)<0?s|(1n<<BigInt(i)):s,0n)),all=(1n<<BigInt(I.length))-1n,best=L.length+1;
 for(let mask=0;mask<2**L.length;mask++){let s=0n,n=0;for(let i=0;i<L.length;i++)if(mask&(1<<i)){s|=masks[i];n++;}if(s===all)best=Math.min(best,n);}chk(best<=L.length,'brute exists');return best;}
function retraction(u,last){let q=u.map((x,i)=>i===last?z:R(BigInt(Math.round(x/(1+u[last])*2**49)),2n**49n)),ss=dot(q,q),d=A(one,ss);return q.map((v,i)=>i===last?D(S(one,ss),d):D(M(two,v),d));}
function checkBank(B,physical=false,indepBrute=false){
 let {a,b,V,T,id}=B,N=a.length,M0=b.length,I=[];
 for(let i=0;i<N;i++)for(let j=0;j<M0;j++){let v=dot(V[i],T[j]);chk(C(v,one)!==0,'strict witness');if(C(v,one)>0){chk(C(a[i],b[j])<0,'positive feasible');I.push({a:a[i],b:b[j],i,j});}}
 let {L,chain}=hit(I),k=L.length;chk(disjointDP(I)===k,'max disjoint DP');chk(chain.every((u,i)=>i===0||C(chain[i-1].b,u.a)<=0),'literal disjoint chain');
 for(let v of I)chk(L.some(x=>C(v.a,x)<0&&C(x,v.b)<0),'literal stabbed all open intervals');
 let br=indepBrute?brute(I):null;if(br!==null)chk(br===k,'independent brute cover');
 let xx=a.map(v=>L.findIndex(x=>C(x,v)>0)),yy=b.map(v=>{let j=L.length-1;while(j>=0&&C(L[j],v)>=0)j--;return j;});
 let uu=a.map((v,i)=>xx[i]<0?z:D(v,L[xx[i]])),ww=b.map((v,j)=>yy[j]<0?z:D(L[yy[j]],v));
 let slack=uu.concat(ww).map(v=>S(one,M(v,v))).reduce((x,y)=>C(x,y)<0?x:y,one);chk(C(slack,z)>0,'strict norms');
 let fv=V.map((v,i)=>scale(v,a[i])),ft=T.map((t,j)=>scale(t,D(one,b[j]))),maxNorm=fv.concat(ft).reduce((s,x)=>C(dot(x,x),s)>0?dot(x,x):s,z),delta=D(slack,M(two,A(one,maxNorm)));
 let equal=0,below=0,empty=0,checks=0,minGap=null;
 for(let i=0;i<N;i++)for(let j=0;j<M0;j++){
  let th=D(a[i],b[j]),yes=C(dot(V[i],T[j]),one)>0,kk=z;
  if(xx[i]>=0&&yy[j]>=0)kk=M(M(uu[i],ww[j]),xx[i]<=yy[j]?D(L[xx[i]],L[yy[j]]):D(L[yy[j]],L[xx[i]]));else empty++;
  chk(C(kk,th)<=0&&(!yes||C(kk,th)===0),'baseline');if(C(kk,th)===0)equal++;else below++;
  let dp=A(M(S(one,delta),kk),M(M(delta,th),dot(V[i],T[j])));chk(C(dp,th)===(yes?1:-1),'lift');
  let v=yes?S(dp,th):S(th,dp);if(!minGap||C(v,minGap)<0)minGap=v;checks++;
 }
 let phys=0,labels=0,norms=0;
 if(physical){
  let F=[];for(let j=0;j<k;j++){let u=j===0?Array(k).fill(0):F[j-1].map(x=>x*num(D(L[j-1],L[j])));u[j]=j===0?1:Math.sqrt(1-num(D(L[j-1],L[j]))**2);F.push(u);}
  let d=V[0].length,dim=k+d+2;
  function make(j,coef,f,last){
   let shared=j<0?Array(k).fill(0):F[j].map(x=>x*num(coef)*Math.sqrt(num(S(one,delta))));
   let u=shared.concat(f.map(x=>num(x)*Math.sqrt(num(delta))),0,0),nn=A(M(S(one,delta),M(coef,coef)),M(delta,dot(f,f)));chk(C(nn,one)<0,'strict lift norm');u[last]=Math.sqrt(num(S(one,nn)));let p=retraction(u,last);chk(C(dot(p,p),one)===0,'unit norm');norms++;return p;
  }
  let U=xx.map((x,i)=>make(x,uu[i],fv[i],dim-2)),W=yy.map((y,j)=>make(y,ww[j],ft[j],dim-1)),P=U.map((u,i)=>scale(u,M(two,a[i]))),Q=W.map((w,j)=>scale(w,b[j]));
  for(let i=0;i<N;i++)chk(C(dot(P[i],P[i]),M(R(4),M(a[i],a[i])))===0,'candidate radius');for(let j=0;j<M0;j++)chk(C(dot(Q[j],Q[j]),M(b[j],b[j]))===0,'target radius');
  for(let i=0;i<N;i++)for(let j=0;j<M0;j++){let sg=C(dot(V[i],T[j]),one);chk(C(dot(U[i],W[j]),D(a[i],b[j]))===sg,'literal direction sign');chk(C(M(two,dot(P[i],Q[j])),dot(P[i],P[i]))===sg,'literal physical sign');phys++;}
  let all=P.concat(Q);for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){chk(!eq(all[i],all[j]),'distinct labels');labels++;}
 }
 return{id,N,M:M0,k,positive:I.length,negative:N*M0-I.length,exactChecks:checks,equal,below,empty,brute:br,physical:phys,norms,labels,levels:L.map(f),disjointWitness:chain.map(u=>[f(u.a),f(u.b)]),minMargin:num(minGap)};
}
function randomBank(id,m,n,no=false){
 let rr=rnd(id),a=Array.from({length:m},()=>R(10+rr(90),10)),b=Array.from({length:n},()=>R(10+rr(90),10));
 let V=a.map((x,i)=>[D(one,x),D(R(i+1,m+1),x)]),T=b.map((y,j)=>scale([R(no?1:720+rr(70),1000),R(j+1,10*n+10)],y));
 for(let j=0;j<n;j++){let s=R(1000000-j,1000000);while(V.some(v=>C(dot(v,scale(T[j],s)),one)===0))s=S(s,R(1,10000000));T[j]=scale(T[j],s);}
 // no-positive control uses an explicit negative direction, preserving distinct witness labels.
 if(no)T=b.map((y,j)=>[M(y,R(-1)),R(j+1,n+1)]);
 return{id,a,b,V,T};
}
function cone(p){return[D(S(one,M(p,p)),A(one,M(p,p))),D(M(two,p),A(one,M(p,p)))];}
function nearBank(m,touch=false){
 let V=Array.from({length:m},(_,i)=>cone(R(i+1,2*m))),T=[],a=[],b=[],r=R(m+1,m),eps=R(1,32n*BigInt(m)**4n);
 for(let j=0;j<m;j++){
  a.push(touch?R(j+1):pow(r,j+1));let bj=touch?R(j+2):D(a[j],S(one,eps));b.push(bj,bj);
  let max=V.reduce((s,x,i)=>i===j?s:C(dot(V[j],x),s)>0?dot(V[j],x):s,z);
  let w=scale(V[j],D(A(one,D(one,max)),two)),l=D(one,dot(V[0],V[j])),u=j===m-1?two:D(one,dot(V[0],V[j+1])),v=scale(V[0],D(A(M(two,l),u),R(3)));
  if(eq(v,w))v=scale(V[0],D(A(l,M(two,u)),R(3)));
  T.push(w,v);
 }
 return{id:(touch?'touch-':'near-')+m,a,b,V,T};
}
let cases=[];for(let i=0;i<32;i++)cases.push(checkBank(randomBank(1021+i,4+i%6,5+i%6,i%8===0),true,true));
for(let i=0;i<12;i++)cases.push(checkBank(randomBank(2200+i,40+4*i,50+3*i),false,false));
for(let m of [3,4,5,8,16,32]){cases.push(checkBank(nearBank(m,false),m<=16,m<=8));cases.push(checkBank(nearBank(m,true),m<=16,m<=8));}
const data={cases};if(typeof console!=='undefined')console.log(JSON.stringify(data));data;