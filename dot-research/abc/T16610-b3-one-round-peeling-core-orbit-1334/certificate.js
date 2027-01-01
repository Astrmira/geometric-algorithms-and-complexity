function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
function pow(x,n){let r=R(1);for(let i=0;i<n;i++)r=mul(r,x);return r}
const sum=L=>L.reduce(add,R(0)),fmt=a=>a.join("/"),fact=n=>{let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x},bin=(n,k)=>fact(n)/(fact(k)*fact(n-k));
const I=x=>[x,x],iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],ineg=a=>[neg(a[1]),neg(a[0])],isub=(a,b)=>iadd(a,ineg(b)),imul=(a,b)=>{let W=a.flatMap(x=>b.map(y=>mul(x,y))).sort(cmp);return[W[0],W.at(-1)]},ipow=(a,n)=>{let x=I(R(1));for(let j=0;j<n;j++)x=imul(x,a);return x};
const ivsum=L=>L.reduce(iadd,I(R(0)));
function logUnit(x,N=36){
 if(cmp(x,R(1))<0||cmp(x,R(2))>0)throw Error("outside");
 let z=div(sub(x,R(1)),add(x,R(1))),z2=mul(z,z),term=z,S=R(0);
 for(let i=0;i<N;i++){S=add(S,div(term,R(2*i+1)));term=mul(term,z2)}
 let lo=mul(R(2),S),err=div(mul(R(2),term),mul(R(2*N+1),sub(R(1),z2)));return[lo,add(lo,err)]
}
let L2=logUnit(R(2));
function logI(x){let s=0;while(cmp(x,R(1))<0){x=mul(x,R(2));s--}while(cmp(x,R(2))>0){x=div(x,R(2));s++}return iadd(logUnit(x),imul(I(R(s)),L2))}
function expNeg(x,N=50){let T=R(1),S=T;for(let i=1;i<=N;i++){T=div(mul(T,x),R(i));S=add(S,T)}let next=div(mul(T,x),R(N+1)),ratio=div(x,R(N+2));if(cmp(ratio,R(1))>=0)throw Error("tail");let upper=add(S,div(next,sub(R(1),ratio)));return[div(R(1),upper),div(R(1),S)]}
function phi(a,b){if(!a[0]||!b[0])return I(R(0));let g=add(a,b);return isub(isub(imul(I(g),logI(g)),imul(I(a),logI(a))),imul(I(b),logI(b)))}
function certificate(){
 let p=R(13,25),q=R(12,25),c=R(269,200),lam=mul(R(3),c),P=[R(0),R(432,625),R(36,625),R(157,625)],Q=Array.from({length:4},(_,j)=>mul(R(bin(3,j)),mul(pow(p,j),pow(q,3-j)))),r0=[R(0),R(24,25),R(1,25)],r1=[R(144,325),R(24,325),R(157,325)];
 let H=phi(q,p),D=ivsum(P.slice(1).map((v,i)=>imul(I(v),logI(div(v,Q[i+1])))));
 let ex=expNeg(lam),po=Array.from({length:5},(_,d)=>imul(ex,I(div(pow(lam,d),R(fact(d)))))),rows=[],L=I(R(0));
 for(let d=0;d<=4;d++){
  let h=ivsum(Array.from({length:d+1},(_,i)=>{let j=d-i,a=mul(q,mul(R(bin(d,i)),mul(pow(r0[1],i),pow(r0[2],j)))),b=mul(p,mul(R(bin(d,i)),mul(pow(r1[1],i),pow(r1[2],j))));return phi(a,b)}));
  let s;if(d===0)s=po[0];else{let T=isub(I(R(1)),ivsum(po.slice(0,d))),P0=po[d-1];if(cmp(T[0],R(0))<=0)throw Error("tail negative");let integral=ivsum(Array.from({length:2*d+1},(_,j)=>imul(I(R(bin(2*d,j),BigInt(j+1))),imul(ipow(T,2*d-j),ipow(P0,j)))));s=imul(po[d],integral)}
  let C=imul(s,h);L=iadd(L,C);
  rows.push({d,h,s,C})
 }
 let gap=isub(isub(H,imul(I(c),D)),L);
 if(cmp(gap[1],R(-1,2500))>=0)throw Error("insufficient certified gap");
 // Decimal outward interval with exact integer scale; no floating point used in certification.
 const scale=1000000000000n,floor=(a,b)=>{let x=a/b;if(a<0n&&a%b)x--;return x},ceil=(a,b)=>-floor(-a,b),rounded=([lo,hi])=>[floor(lo[0]*scale,lo[1]).toString(),ceil(hi[0]*scale,hi[1]).toString()];
 return{c:fmt(c),lambda:fmt(lam),H:rounded(H),D:rounded(D),E:rounded(ex),rows:rows.map(r=>({d:r.d,h:rounded(r.h),s:rounded(r.s),contrib:rounded(r.C)})),Lambda:rounded(L),gap:rounded(gap),scale:scale.toString(),strictUpper:"-1/2500",logAtanhTerms:36,expTaylorTerms:50}
}


const sc=100000000000000000000n,fl=(a,b)=>{let x=a/b;if(a<0n&&a%b)x--;return x},ce=(a,b)=>-fl(-a,b);
function rr(a){return[R(fl(a[0][0]*sc,a[0][1]),sc),R(ce(a[1][0]*sc,a[1][1]),sc)]}
function expI(x){return rr([expNeg(x[1])[0],expNeg(x[0])[1]])}
function idiv(a,b){if(b[0][0]<=0n)throw Error("nonpositive divisor");return imul(a,[div(R(1),b[1]),div(R(1),b[0])])}
function coreCertificate(){
 let p=R(13,25),q=R(12,25),c=R(667,500),lambda=mul(R(3),c),P=[R(0),R(432,625),R(36,625),R(157,625)],Q=Array.from({length:4},(_,j)=>mul(R(bin(3,j)),mul(pow(p,j),pow(q,3-j)))),r0=[R(0),R(24,25),R(1,25)],r1=[R(144,325),R(24,325),R(157,325)];
 let H=rr(phi(q,p)),D=rr(ivsum(P.slice(1).map((v,i)=>imul(I(v),logI(div(v,Q[i+1]))))));
 let e=expI(I(lambda)),x=rr(isub(I(R(1)),e)),t=rr(ipow(x,2)),a=rr(imul(I(lambda),t)),b=rr(imul(I(lambda),isub(I(R(1)),t))),ea=expI(a),eb=expI(b);
 let pa=Array.from({length:5},(_,d)=>rr(imul(ea,imul(ipow(a,d),I(R(1,fact(d))))))),pb1=rr(imul(eb,b)),mu=pa.map((v,d)=>d===0?rr(imul(v,isub(isub(I(R(1)),eb),pb1))):d===1?rr(imul(v,isub(I(R(1)),eb))):v),nu=Array.from({length:4},(_,i)=>rr(idiv(i===0?imul(pa[0],isub(I(R(1)),eb)):pa[i],x)));
 let rows=[],L=I(R(0)),T=I(R(1));
 for(let d=0;d<=4;d++){
  let h=rr(ivsum(Array.from({length:d+1},(_,i)=>{let j=d-i,a=mul(q,mul(R(bin(d,i)),mul(pow(r0[1],i),pow(r0[2],j)))),b=mul(p,mul(R(bin(d,i)),mul(pow(r1[1],i),pow(r1[2],j))));return phi(a,b)})));
  let s=mu[d];
  if(d){let w=nu[d-1];T=rr(isub(T,w));if(T[0][0]<=0n)throw Error("tail");let J=rr(ivsum(Array.from({length:2*d+1},(_,j)=>imul(I(R(bin(2*d,j),BigInt(j+1))),imul(ipow(T,2*d-j),ipow(w,j))))));s=rr(imul(s,J))}
  let C=rr(imul(s,h));L=rr(iadd(L,C));rows.push({d,mu:mu[d],h,s,C})
 }
 let V=rr(isub(I(R(1)),imul(I(add(R(1),lambda)),e))),E=rr(imul(I(c),ipow(x,3))),gap=iadd(isub(imul(E,D),imul(V,H)),L);
 if(cmp(gap[0],R(1,4000))<=0)throw Error("certified lower too small");
 if(cmp(div(R(7,50),pow(p,3)),R(1))>=0)throw Error("normalizer control");
 let scale=1000000000000n,rounded=([lo,hi])=>[fl(lo[0]*scale,lo[1]).toString(),ce(hi[0]*scale,hi[1]).toString()];
 return{c:fmt(c),lambda:fmt(lambda),scale:scale.toString(),arithmeticScale:sc.toString(),H:rounded(H),D:rounded(D),V:rounded(V),E:rounded(E),x:rounded(x),a:rounded(a),b:rounded(b),nu:nu.map(rounded),rows:rows.map(r=>({d:r.d,mu:rounded(r.mu),h:rounded(r.h),s:rounded(r.s),contrib:rounded(r.C)})),Lambda:rounded(L),gap:rounded(gap),strictLower:"1/4000",normalizerCoefficient:fmt(div(R(7,50),pow(p,3)))}
}

function marginalCheck(){
 let r=0x2ab713d9,rand=n=>{r=(Math.imul(r,1664525)+1013904223)>>>0;return Math.floor(r/4294967296*n)},P=[R(12,25),R(13,25)],F=[R(0),R(25,13),R(25,169),R(3925,2197)],st={stocks:0,assignments:0,removed:0,withMultiLeaf:0,duplicateSlots:0,isolated:0,maxPeeled:0};
 for(let it=0;it<200;it++){
  let n=6+rand(5),m=2+rand(14),G=[],D=Array(n).fill(0);
  for(let t=0;t<m;t++){let a=rand(n),b=rand(n),c=rand(n);if(a===b||a===c||b===c){t--;continue}let e=[a,b,c].sort((a,b)=>a-b);G.push(e);for(let v of e)D[v]++}
  let V=Array.from({length:n},(_,i)=>i).filter(i=>D[i]<=1),removed=G.filter(e=>e.some(v=>D[v]<=1)),C=Array.from({length:n},()=>rand(2));
  if(new Set(G.map(e=>e.join())).size<G.length)st.duplicateSlots++;
  st.stocks++;st.removed+=removed.length;st.withMultiLeaf+=+removed.some(e=>e.filter(v=>D[v]<=1).length>1);st.isolated+=D.filter(d=>!d).length;st.maxPeeled=Math.max(st.maxPeeled,V.length);
  let sum=R(0);
  for(let z=0;z<(1<<V.length);z++){let A=C.slice(),w=R(1);for(let i=0;i<V.length;i++){A[V[i]]=z>>i&1;w=mul(w,P[A[V[i]]])}for(let e of removed){let j=e.reduce((s,v)=>s+A[v],0);w=mul(w,F[j])}sum=add(sum,w);st.assignments++}
  if(cmp(sum,R(1))!==0)throw Error("exact peeled marginal not1");
 }
 return st
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(process.argv[2]==="marginal"?marginalCheck():coreCertificate()));
