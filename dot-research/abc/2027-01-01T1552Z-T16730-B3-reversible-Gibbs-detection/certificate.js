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


function seq(k){let L=[[]];for(let i=0;i<k;i++)L=L.flatMap(a=>[0,1,2].map(j=>a.concat(j)));return L}
function pairMI(d,e,pr,f,r){
 let S=I(R(0));for(let t=0;t<2;t++)for(let A of seq(d-1))for(let B of seq(e-1)){
  let W=[[R(0),R(0)],[R(0),R(0)]];
  for(let x=0;x<2;x++)for(let y=0;y<2;y++){let w=mul(mul(pr[x],pr[y]),mul(pr[t],f[x+y+t]));for(let j of A)w=mul(w,r[x][j]);for(let j of B)w=mul(w,r[y][j]);W[x][y]=w}
  let rows=W.map(a=>add(a[0],a[1])),cols=[add(W[0][0],W[1][0]),add(W[0][1],W[1][1])],total=add(rows[0],rows[1]);
  for(let x=0;x<2;x++)for(let y=0;y<2;y++)if(W[x][y][0]!==0n){
   let ratio=div(mul(W[x][y],total),mul(rows[x],cols[y]));let term=rr(imul(I(W[x][y]),logI(ratio)));S=rr(iadd(S,term));
  }
 }return S
}
function componentCertificate(){
 let p=R(13,25),q=R(12,25),c=R(2605,2000),lambda=mul(R(3),c),P=[R(0),R(432,625),R(36,625),R(157,625)],Q=Array.from({length:4},(_,j)=>mul(R(bin(3,j)),mul(pow(p,j),pow(q,3-j)))),r0=[R(0),R(24,25),R(1,25)],r1=[R(144,325),R(24,325),R(157,325)],f=[R(0),R(25,13),R(25,169),R(3925,2197)],rounds=4,Dmax=6,Dlow=3,limit=100000;
 let H=rr(phi(q,p)),D=rr(ivsum(P.slice(1).map((v,i)=>imul(I(v),logI(div(v,Q[i+1]))))));
 let x=I(R(1)),xp=x,xx=[x];
 for(let r=0;r<rounds;r++){xp=x;x=rr(isub(I(R(1)),expI(rr(imul(I(lambda),ipow(x,2))))));xx.push(x)}
 let a=rr(imul(I(lambda),ipow(x,2))),b=rr(isub(imul(I(lambda),ipow(xp,2)),a)),ea=expI(a),eb=expI(b);
 let pa=Array.from({length:Dmax+1},(_,d)=>rr(imul(ea,imul(ipow(a,d),I(R(1,fact(d))))))),pb1=rr(imul(eb,b)),mu=pa.map((v,d)=>d===0?rr(imul(v,isub(isub(I(R(1)),eb),pb1))):d===1?rr(imul(v,isub(I(R(1)),eb))):v),nu=Array.from({length:Dmax},(_,i)=>rr(idiv(i===0?imul(pa[0],isub(I(R(1)),eb)):pa[i],x)));
 let rows=[],L=I(R(0)),Qlo=rr(ivsum(nu.slice(0,Dlow))),M=rr(ivsum(nu.slice(0,Dlow).map((w,i)=>imul(I(R(2*i)),w)))),Mgap=rr(isub(I(R(1)),M)),Z=rr(idiv(Qlo,Mgap)),sizeBound=I(R(0));
 for(let d=0;d<=Dmax;d++){
  let h=rr(ivsum(Array.from({length:d+1},(_,i)=>{let j=d-i,a=mul(q,mul(R(bin(d,i)),mul(pow(r0[1],i),pow(r0[2],j)))),b=mul(p,mul(R(bin(d,i)),mul(pow(r1[1],i),pow(r1[2],j))));return phi(a,b)})));
  let C=rr(imul(mu[d],h));L=rr(iadd(L,C));rows.push({d,h,C});if(d<=Dlow)sizeBound=rr(iadd(sizeBound,imul(mu[d],iadd(I(R(1)),imul(I(R(2*d)),Z)))))
 }
 let pair=I(R(0)),pairs=[],keep=rr(isub(I(R(1)),imul(I(R(1,3)),Qlo)));
 for(let d=1;d<=Dlow;d++)for(let e=1;e<=Dlow;e++){
  let mi=pairMI(d,e,[q,p],f,[r0,r1]),den=rr(imul(I(R(d)),imul(mu[d],imul(nu[e-1],keep)))),C=rr(imul(den,mi));pair=rr(iadd(pair,C));pairs.push({d,e,mi,den,C});
 }
 let tail=rr(imul(sizeBound,I(R(21,10*(limit+1))))),ap=rr(imul(I(lambda),ipow(xp,2))),V=rr(isub(I(R(1)),imul(iadd(I(R(1)),ap),expI(ap)))),E=rr(imul(I(c),ipow(x,3))),rawGap=iadd(isub(imul(E,D),imul(V,H)),iadd(L,pair)),gap=isub(rawGap,tail);
 if(cmp(V[0],R(85,100))<=0||cmp(M[1],R(1))>=0||cmp(L2[1],R(7,10))>=0||cmp(gap[0],R(1,20000))<=0)throw Error("certified gap/domain/tail too small");
 if(cmp(div(R(7,50),pow(p,3)),R(1))>=0)throw Error("normalizer control");
 let scale=1000000000000n,rounded=([lo,hi])=>[fl(lo[0]*scale,lo[1]).toString(),ce(hi[0]*scale,hi[1]).toString()];
 return{c:fmt(c),rounds,Dmax,Dlow,limit,lambda:fmt(lambda),scale:scale.toString(),arithmeticScale:sc.toString(),H:rounded(H),D:rounded(D),V:rounded(V),E:rounded(E),x:xx.map(rounded),a:rounded(a),b:rounded(b),nu:nu.map(rounded),rows:rows.map(r=>({d:r.d,mu:rounded(mu[r.d]),h:rounded(r.h),contrib:rounded(r.C)})),Qlo:rounded(Qlo),offspringMean:rounded(M),sizeBound:rounded(sizeBound),pairs:pairs.map(r=>({d:r.d,e:r.e,mi:rounded(r.mi),den:rounded(r.den),contrib:rounded(r.C)})),singleEntropy:rounded(L),pairEntropy:rounded(pair),rawGap:rounded(rawGap),tail:rounded(tail),gap:rounded(gap),strictLower:"1/20000",normalizerCoefficient:fmt(div(R(7,50),pow(p,3)))}
}
console.log(JSON.stringify(componentCertificate(),null,2))
