"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a;}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw "zero divisor";if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mul(a,Q(b[1],b[0])),abs=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],num=a=>{let n=a[0]<0n?-a[0]:a[0],d=a[1];if(!n)return 0;let sn=Math.max(0,n.toString(2).length-53),sd=Math.max(0,d.toString(2).length-53);return (a[0]<0n?-1:1)*Number(n>>BigInt(sn))/Number(d>>BigInt(sd))*2**(sn-sd)},fmt=a=>a[0]+"/"+a[1],zero=Q(0),one=Q(1);
const sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vsub=(a,b)=>a.map((v,i)=>sub(v,b[i])),lsq=a=>dot(a,a),l1=a=>sum(a.map(abs));
function inv(A){let n=A.length,B=A.map((row,i)=>[...row,...Array.from({length:n},(_,j)=>Q(Number(i===j)))]);
 for(let k=0;k<n;k++){let j=k;while(j<n&&!B[j][k][0])j++;if(j===n)return null;if(j!==k)[B[k],B[j]]=[B[j],B[k]];
 let s=B[k][k];B[k]=B[k].map(v=>div(v,s));
 for(let u=0;u<n;u++)if(u!==k){let d=B[u][k];if(d[0])B[u]=B[u].map((v,j)=>sub(v,mul(d,B[k][j])));}}
 return B.map(row=>row.slice(n));
}

const sq=x=>mul(x,x),lt=(a,b)=>cmp(a,b)<0n,le=(a,b)=>cmp(a,b)<=0n,max=(a,b)=>cmp(a,b)>0n?a:b,min=(a,b)=>lt(a,b)?a:b,p2=n=>n>=0?Q(2n**BigInt(n)):Q(1,2n**BigInt(-n));
function ck(x,m){if(!x)throw Error(m)}function P(x,n){let v=one;while(n--)v=mul(v,x);return v}
const wt=(x,p)=>sum(x.map((v,i)=>mul(v,p[i])));
function choose(n,r){let a=[];function go(i,v){if(v.length===r){a.push(v);return}for(let j=i;j<=n-r+v.length;j++)go(j+1,[...v,j])}go(0,[]);return a}
function low(T,Y,Z){return [one,T,sq(T),Y,Z,mul(T,Y),mul(T,Z)]}
const feature=(T,Y,Z)=>[one,T,sq(T),Y,Z];
function chart(x,s){let t=mul(P(s,4),x.T),y=mul(P(s,7),x.Y),z=mul(P(s,7),x.Z),L=sum([sq(t),sq(y),sq(z)]),W=[L,y,z],v=[one,t,...W,...W.map(w=>mul(t,w))];for(let i=0;i<3;i++)for(let j=i;j<3;j++)v.push(mul(W[i],W[j]));let den=sq(add(one,L));return {...x,t,y,z,L,den,v:v.map(a=>div(a,den))}}
function numer(normal,d,x){let [a,b,c,w]=normal;return sum([add(w,d),mul(Q(2),mul(a,x.t)),mul(Q(2),mul(b,x.y)),mul(Q(2),mul(c,x.z)),mul(sub(d,w),x.L)])}
let checks={trial:0,candidate:0,physical:0,margin:0,mapped:0,rankDefect:0,exactRelation:0},stocks=[];
for(let [A,B,Y,Z] of [[Q(1),Q(2),Q(1),Q(1)],[Q(1,2),Q(3),Q(1,4),Q(2)]]){
 let X=[],p=[],AB=add(A,B);for(let m of [A,B])for(let sign of [-1,1])for(let y of [neg(Y),Y])for(let z of [neg(Z),Z]){let T=mul(m,Q(sign));X.push({T,Y:y,Z:z,features:feature(T,y,z),low:low(T,y,z)});p.push(div(cmp(m,A)===0n?B:A,mul(Q(8),AB)))}
 let Δ=div(sub(sq(B),sq(A)),Q(2)),mid=div(add(sq(B),sq(A)),Q(2)),mT=div(mul(Q(2),mul(A,B)),AB),ψ=mul(mT,Δ),b=neg(mid),Qyz=add(sq(Y),sq(Z)),F=X.map(x=>add(mul(b,x.T),P(x.T,3)));ck(cmp(wt(F.map(abs),p),ψ)===0n,'exact symmetric optimum');
 for(let i=0;i<540;i++){let q=Array.from({length:7},(_,j)=>Q((i*(7+2*j)+j*17)%23-11,5)),m=wt(X.map(x=>abs(add(P(x.T,3),dot(q,x.low)))),p);ck(le(ψ,m),'symmetry regression lower');checks.trial++}
 let G=null,ix=null;for(let I of choose(X.length,7)){G=inv(I.map(i=>X[i].low));if(G){ix=I;break}}ck(ix,'full rank seven');let invBound=G.map(l1).reduce(max),pmin=p.reduce(min),Tmax=X.map(x=>abs(x.T)).reduce(max),K=sum([one,ψ,P(Tmax,3)]);
 let qs=[],keys=new Set();
 function push(q){let vals=X.map(x=>dot(q,x.features)),key=vals.map(v=>v[0]<0n?'1':'0').join('');if(vals.some(v=>!v[0])||!vals.some(v=>v[0]<0n)||!vals.some(v=>v[0]>0n)||keys.has(key))return;keys.add(key);qs.push({q,vals})}
 // High transverse coefficient witness with T² coefficient fixed. Select Y=+Y side by huge linear coefficient and then distinguish T².
 let demo=[sub(mul(Q(-128),Y),mid),zero,one,Q(128),zero];push(demo);
 for(let i=0;i<250&&qs.length<36;i++)push([Q(i*17%57-28,8),Q(i*7%19-9,4),Q(i%3+1,2),Q(i*13%17-8,3),Q(i*19%23-11,4)]);
 let Γ=null;for(let {q,vals} of qs)if(q[2][0])for(let v of vals){let m=div(mul(Q(2),abs(v)),abs(q[2]));Γ=Γ===null?m:min(Γ,m)}
 let scales=[];
 for(let n of [2,6,10,14,18,22,26]){let s=p2(-n),s4=P(s,4),s7=P(s,7),s8=P(s,8),s11=P(s,11),s12=P(s,12),Xc=X.map(x=>chart(x,s)),Dmax=Xc.map(x=>x.den).reduce(max);
  let Bcoeff=sub(mul(s8,b),mul(P(s,14),Qyz)),row=[zero,Bcoeff,zero,zero,zero,one,zero,zero],norm2=lsq(row),ev=Xc.map(x=>dot(row,x.v.slice(0,8))),m=wt(ev.map(abs),p),hi=wt(Xc.map(x=>sum(x.v.slice(8).map(abs))),p),cand2=div(sq(div(m,s12)),norm2);
  for(let i=0;i<X.length;i++){ck(cmp(mul(ev[i],Xc[i].den),mul(s12,F[i]))===0n,'candidate exact numerator');checks.candidate++}
  let U=mul(invBound,sum([div(mul(Dmax,K),pmin),P(Tmax,3),mul(sq(s),Qyz),mul(P(s,6),mul(Tmax,Qyz))])),small=mul(sq(U),sum([sq(s12),sq(s8),sq(s4),mul(Q(2),sq(P(s,5))),mul(Q(2),sq(s))])),lb=div(mul(ψ,max(zero,sub(one,small))),Dmax);
  ck(le(sq(lb),cand2)&&le(lb,K),'row lower enclosure');
  let margin2=null,mapped=0;for(let {q,vals} of qs){let [a,b,c,d,e]=q,normal=[div(mul(s4,b),Q(2)),div(mul(s,d),Q(2)),div(mul(s,e),Q(2)),div(sub(mul(s8,a),c),Q(2))],offset=div(add(mul(s8,a),c),Q(2)),norm=lsq(normal);
   for(let i=0;i<Xc.length;i++){let x=Xc[i],numr=numer(normal,offset,x),direct=sum([mul(s8,a),mul(mul(s4,b),x.t),mul(c,x.L),mul(mul(s,d),x.y),mul(mul(s,e),x.z)]);ck(cmp(numr,direct)===0n&&(numr[0]>0n)===(vals[i][0]>0n),'physical sign');checks.physical++;let m=div(sq(div(numr,mul(s8,add(one,x.L)))),norm);margin2=margin2===null?m:min(margin2,m);checks.margin++}
  }
  let eta=div(Γ,Q(16));if(le(mul(Q(2),mul(P(s,6),Qyz)),div(eta,Q(2))))for(let q=0;q<36;q++){let normal=[Q(q*7%11-5,8),Q(q*13%13-6,12),Q(q*19%11-5,12),Q(q*17%9-4,12)],d=add(neg(normal[3]),mul(s8,Q(q*23%37-18,8)));if(!le(lsq(normal),one))continue;
   let vals=Xc.map(x=>numer(normal,d,x));if(vals.some((v,i)=>lt(abs(v),mul(mul(s8,eta),add(one,Xc[i].L))))||!vals.some(v=>v[0]<0n)||!vals.some(v=>v[0]>0n))continue;
   let [a,b,c,w]=normal,r=[div(add(w,d),s8),div(mul(Q(2),a),s4),sub(d,w),div(mul(Q(2),b),s),div(mul(Q(2),c),s)].map(v=>div(v,Q(2)));ck(le(abs(r[2]),one),'quad coeff');
   for(let i=0;i<X.length;i++){let v=dot(r,X[i].features);ck(le(div(eta,Q(4)),abs(v))&&(v[0]<0n)===(vals[i][0]<0n),'right inclusion');checks.mapped++;mapped++}
  }
  let den=num(margin2)**0.75;scales.push({s:fmt(s),lower:num(lb),candidate:Math.sqrt(num(cand2)),sixHighScaled:num(div(hi,s12)),trueMarginScaled:Math.sqrt(num(margin2)),ratioLower:num(lb)/Math.sqrt(7)/den,ratioUpper:(Math.sqrt(num(cand2)/7)+num(div(hi,s12)))/den,mapped})
 }
 stocks.push({sites:X.length,rankSupport:ix,queries:qs.length,psiT3:fmt(ψ),gamma:fmt(Γ),predicted:num(ψ)/Math.sqrt(7)/num(Γ)**1.5,scales})
}
let special=[];
for(let n of [3,6,9]){
 let s=p2(-n),U=[];for(let T of [Q(-2),Q(-1),zero,Q(1),Q(2)])for(let Y of [Q(-1),Q(1)]){let Z=mul(T,Y),x=chart({T,Y,Z},s);ck(cmp(sub(x.v[6],mul(P(s,4),x.v[4])),zero)===0n,'rank-def TY-Z relation');checks.rankDefect++}
 // Full-rank low seven with a critical exact mixed relation T³=TY-Z.
 let X=[];for(let T of [Q(-2),Q(-1),zero,Q(1),Q(2)])for(let V of [Q(-1),Q(1)]){let Y=add(sq(T),V),Z=mul(T,V),x=chart({T,Y,Z},s);X.push({...x,low:low(T,Y,Z)});let row=sub(sub(x.v[5],mul(s,x.v[6])),neg(mul(P(s,5),x.v[4]))),expected=div(mul(P(s,18),mul(T,add(sq(Y),sq(Z)))),x.den);ck(cmp(row,expected)===0n,'critical exact relation sphere correction');checks.exactRelation++;U.push(abs(row))}
 let rank=false;for(let ix of choose(X.length,7))if(inv(ix.map(i=>X[i].low))){rank=true;break}ck(rank,'full rank low exact mixed stock');special.push({s:fmt(s),mixedMeanOverS12:num(div(div(sum(U),Q(U.length)),P(s,12)))})
}
let result={stocks,special,checks};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
