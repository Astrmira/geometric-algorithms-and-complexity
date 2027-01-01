const S=1000000000000000000000000n;
function fl(a,b){let z=a/b;if(a<0n&&a%b)z--;return z}function ce(a,b){return-fl(-a,b)}
function rat(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}return[fl(a*S,b),ce(a*S,b)]}
const I=x=>[x,x],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
function mul(a,b){let P=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((a,b)=>a<b?-1:a>b?1:0);return[fl(P[0],S),ce(P[3],S)]}
function div(a,b){if(b[0]<=0n)throw Error("division nonpositive");let P=[fl(a[0]*S,b[0]),fl(a[0]*S,b[1]),fl(a[1]*S,b[0]),fl(a[1]*S,b[1])],Q=[ce(a[0]*S,b[0]),ce(a[0]*S,b[1]),ce(a[1]*S,b[0]),ce(a[1]*S,b[1])];return[P.reduce((x,y)=>x<y?x:y),Q.reduce((x,y)=>x>y?x:y)]}
function pow(a,n){let r=rat(1);for(let j=0;j<n;j++)r=mul(r,a);return r}
function sum(L){return L.reduce(add,rat(0))}
function scale(a,k){return mul(a,rat(k))}
function logUnit(X,N=36){let z=div(sub(X,rat(1)),add(X,rat(1))),z2=mul(z,z),term=z,Y=rat(0);if(z[0]<-1n||z[1]>S/3n+3n)throw Error("unit log");
 for(let i=0;i<N;i++){Y=add(Y,div(term,rat(2*i+1)));term=mul(term,z2)}
 let lo=scale(Y,2),err=div(scale(term,2),mul(rat(2*N+1),sub(rat(1),z2)));return[lo[0],lo[1]+(err[1]>0n?err[1]:0n)]}
const LOG2=logUnit(rat(2));
function logPoint(x){if(x<=0n)throw Error("log nonpositive");let X=I(x),k=0;while(X[0]<S){X=scale(X,2);k--}while(X[1]>2n*S){X=div(X,rat(2));k++}
 if(X[0]<S||X[1]>2n*S+1n)throw Error("scaling");return add(logUnit(X),scale(LOG2,k))}
function logI(X){return[logPoint(X[0])[0],logPoint(X[1])[1]]}
function expPos(X,N=46){if(X[0]<0n)throw Error("exp neg");let T=rat(1),Y=T;for(let i=1;i<=N;i++){T=div(mul(T,X),rat(i));Y=add(Y,T)}let next=div(mul(T,X),rat(N+1)),ratio=div(X,rat(N+2));if(ratio[1]>=S)throw Error("exp tail");let tail=div(next,sub(rat(1),ratio));return[Y[0],Y[1]+tail[1]]}
const expNeg=X=>div(rat(1),expPos(X));const p=rat(13,25),q=rat(12,25),a=mul(p,q),B=pow(div(q,p),3),c=rat(601,500),P=[rat(0),rat(432,625),rat(36,625),rat(157,625)],f=[rat(0),rat(25,13),rat(25,169),rat(3925,2197)],s0=expNeg(scale(c,3));
const U0=[mul(q,q),a,a,mul(p,p)];
function uvec(r){let z=mul(a,r);return[add(U0[0],z),sub(a,z),sub(a,z),add(U0[3],z)].map(x=>[x[0]<0n?0n:x[0],x[1]<0n?0n:x[1]])}
function info(r){let U=uvec(r);return sum(U.map((x,i)=>x[1]===0n?rat(0):mul(x,logI(div(x,U0[i])))))}

function params(row){
 let t=[rat(0),rat(1),rat(row.t2,1e5),rat(row.t3,1e5)],w0=rat(row.w0,1000),wL=rat(row.wL,1000),wH=rat(row.wH,1000),w=[wL,wH],z=[],C=[];
 for(let s=0;s<4;s++){
  let x=s>>1,y=s&1,wa=w[x],wb=w[y],co=[mul(mul(wa,wb),sub(rat(1),w0)),rat(0),rat(0)];
  if(x===y){co[1]=mul(sub(rat(1),wa),div(add(rat(1),wb),rat(2)));co[2]=mul(sub(rat(1),wb),div(add(rat(1),wa),rat(2)))}
  else if(x===1){co[1]=sub(rat(1),wa);co[2]=mul(wa,sub(rat(1),wb))}
  else{co[2]=sub(rat(1),wb);co[1]=mul(wb,sub(rat(1),wa))}
  let l=row.l[s].map(x=>rat(x,1e5)),K=co.map((x,i)=>mul(x,expNeg(l[i]))),M=sub(rat(1),sum(K)),grad=K.map(x=>div(x,M)),E=grad.map(expPosSafe),zz=E.map(x=>rat(ce(x[1]*1000000000000n,S),1000000000000n));z.push(zz);
  C.push(sub(logI(M),sum(l.map((x,i)=>mul(x,grad[i])))))
 }
 let cost=neg(sum([scale(mul(c,add(mul(P[2],logI(t[2])),mul(P[3],logI(t[3])))),2),mul(s0,logI(w0)),scale(mul(mul(q,expNeg(mul(scale(c,3),rat(24,25)))),logI(wL)),2),scale(mul(mul(p,expNeg(mul(scale(c,3),rat(144,325)))),logI(wH)),2)]));
 let pol=[];
 for(let k=0;k<64;k++){let j=0,h=0,types=[],A=rat(1);for(let i=0;i<3;i++){let s=(k>>(2*i))&3;types.push(s);j+=s>>1;h+=s&1}
  for(let s of types){let x=s>>1,y=s&1;A=mul(A,z[s][0]);if(j-x===(x?0:1))A=mul(A,z[s][1]);if(h-y===(y?0:1))A=mul(A,z[s][2])}
  A=mul(A,mul(mul(f[j],f[h]),mul(t[j],t[h])));if(A[1])pol.push({types,A})
 }
 return{cost,C,z,pol}
}
function expPosSafe(X){return expPos([X[0]<0n?0n:X[0],X[1]])}
function Aval(r,P){let U=uvec(r);return sum(P.pol.map(({types,A})=>types.reduce((w,s)=>mul(w,U[s]),A)))}
function tile(row){
 const den=row.den||1,lo=rat(row.lo,den),hi=rat(row.hi,den),P=params(row),d=div(sub(hi,lo),rat(3));
 let V=[Aval(lo,P),Aval(add(lo,d),P),Aval(add(lo,scale(d,2)),P),Aval(hi,P)];
 let A=sub(sub(scale(V[1],27),scale(V[0],8)),V[3]),B0=sub(sub(scale(V[2],27),V[0]),scale(V[3],8));
 let b1=div(sub(scale(A,2),B0),rat(18)),b2=div(sub(scale(B0,2),A),rat(18)),upper=[V[0],V[3],b1,b2].map(x=>x[1]).reduce((a,b)=>a>b?a:b);
 let C0=sum(uvec(lo).map((u,i)=>mul(u,P.C[i]))),C1=sum(uvec(hi).map((u,i)=>mul(u,P.C[i]))),CU=C0[1]>C1[1]?C0[1]:C1[1];
 let expUpper=add(add(mul(c,logI(I(upper))),P.cost),I(CU))[1],margin=info(lo)[0]-expUpper;
 return margin
}
function verify(rows){let loN=0,loD=1,mi=null;for(let row of rows){if(loN===0){if(row.lo*8!==row.den)throw Error("start")}else if(BigInt(row.lo)*BigInt(loD)!==BigInt(loN)*BigInt(row.den))throw Error("cover");
  let M=tile(row);if(M<=0n)throw Error("nonpositive "+JSON.stringify(row));if(mi===null||M<mi)mi=M;loN=row.hi;loD=row.den
 }if(loN!==loD)throw Error("end");return{tiles:rows.length,minMarginScaled:(mi===null?0n:mi).toString(),scale:S.toString(),c:"601/500",bounds:["1/8","1"]}}

const fs=require("fs");console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(process.argv[2]||"tiles.json","utf8"))),null,2));
