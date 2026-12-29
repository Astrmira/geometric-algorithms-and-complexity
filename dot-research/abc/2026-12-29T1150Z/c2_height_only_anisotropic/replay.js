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

function ck(x,m){if(!x)throw Error(m)}
const sq=x=>mul(x,x),lt=(a,b)=>cmp(a,b)<0n,le=(a,b)=>cmp(a,b)<=0n,max=(a,b)=>cmp(a,b)>0n?a:b,min=(a,b)=>lt(a,b)?a:b,p2=n=>n>=0?Q(2n**BigInt(n)):Q(1,2n**BigInt(-n));
function power(x,n){let v=one;while(n--)v=mul(v,x);return v}
function weighted(X,p){return sum(X.map((v,i)=>mul(v,p[i])))}
function choose(n,r){let out=[];function go(i,x){if(x.length===r){out.push(x);return}for(let j=i;j<=n-r+x.length;j++)go(j+1,[...x,j])}go(0,[]);return out}
const base=(T,Y)=>[one,T,sq(T),Y],score=(q,x)=>dot(q,x.features);
function chart(x,s){let t=mul(power(s,2),x.T),y=mul(power(s,4),x.Y),z=mul(power(s,5),x.Z),L=sum([sq(t),sq(y),sq(z)]),W=[L,y,z],v=[one,t,...W,...W.map(w=>mul(t,w))];for(let i=0;i<3;i++)for(let j=i;j<3;j++)v.push(mul(W[i],W[j]));let den=sq(add(one,L));return {...x,t,y,z,L,den,v:v.map(w=>div(w,den))}}
function physNumer(normal,d,x){let [a,b,c,w]=normal;return sum([add(w,d),mul(Q(2),mul(a,x.t)),mul(Q(2),mul(b,x.y)),mul(Q(2),mul(c,x.z)),mul(sub(d,w),x.L)])}
let checks={optimalSmall:0,candidate:0,physicalSigns:0,margins:0,mappedSigns:0,mappedMargins:0,rankDefect:0};
let results=[];
for(let stock of [
 {T:[Q(-2),Q(0),Q(1),Q(3)],Y:[Q(-1),Q(1)],W:[Q(-1),Q(0),Q(1)],lp:[Q(1,3),Q(2,5),Q(-3,7),Q(1,2)],M:Q(1,2),huge:32},
 {T:[Q(-7),Q(-1,2),Q(0),Q(4)],Y:[Q(-1,5),Q(1,5)],W:[Q(-1,8),Q(0),Q(1,8)],lp:[Q(-1),Q(3,2),Q(2,3),Q(-5)],M:Q(1,16),huge:1024}
]){
 let {T,Y,W,lp,M,huge}=stock,X=[],p=[];
 for(let t of T)for(let y of Y)for(let w of W){let lin=dot(lp,base(t,y)),Z=add(lin,w);X.push({T:t,Y:y,Z,w,features:[...base(t,y),Z]});p.push(w[0]?Q(1,32):Q(1,16))}
 ck(cmp(sum(p),one)===0n,'mass');ck(cmp(weighted(X.map(x=>abs(x.w)),p),M)===0n,'exact independent median residual');
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++){
  let q=[Q(a,3),Q(b,3),Q(c,3),Q(d,3),one],m=weighted(X.map(x=>abs(score(q,x))),p);ck(le(M,m),'median lower');checks.optimalSmall++;
 }
 let ix=null,G=null;for(let I of choose(X.length,4)){G=inv(I.map(i=>X[i].features.slice(0,4)));if(G){ix=I;break}}ck(ix,'full low four');
 let invBound=G.map(l1).reduce(max),pmin=p.reduce(min),maxZ=X.map(x=>abs(x.Z)).reduce(max),maxY2=X.map(x=>sq(x.Y)).reduce(max),maxZ2=X.map(x=>sq(x.Z)).reduce(max),KK=sum([one,M,maxZ]);
 let qs=[],keys=new Set();
 // High base coefficient with selected Y slice and unit height coefficient. Lower parabolic margin is not divided by its large base normal.
 let y0=Y[0],d0=Q(huge),shift=dot(lp,[one,zero,zero,y0]);let demo=[neg(add(mul(d0,y0),shift)),neg(lp[1]),neg(lp[2]),sub(d0,lp[3]),one];
 demo[0]=sub(neg(mul(d0,y0)),add(lp[0],div(W[2],Q(2)))); // score on y0 is W - Wmax/2
 function push(q){let vals=X.map(x=>score(q,x)),mask=vals.map(v=>v[0]<0n?'1':'0').join('');if(vals.some(v=>!v[0])||!vals.some(v=>v[0]<0n)||!vals.some(v=>v[0]>0n)||keys.has(mask))return;keys.add(mask);qs.push({q,vals})}
 push(demo);
 for(let k=0;k<100&&qs.length<36;k++)push([Q(k*23%41-20,4),Q(k*17%13-6,3),Q(k*7%17-8,2),Q(k*11%19-9,3),Q(k*13%11-5,5)]);
 ck(qs.length>=15,'query bank');
 let gammaH=null,gammaOld2=null,demoH=null,demoOld2=null;
 for(let {q,vals} of qs){let old=div(lsq(q.slice(2)),Q(4)),e=abs(q[4]);for(let v of vals){if(old[0]){let r=div(sq(v),old);gammaOld2=gammaOld2===null?r:min(gammaOld2,r)}if(e[0]){let h=div(mul(Q(2),abs(v)),e);gammaH=gammaH===null?h:min(gammaH,h)}}}
 for(let v of X.map(x=>score(demo,x))){let h=div(mul(Q(2),abs(v)),abs(demo[4])),o=div(sq(v),div(lsq(demo.slice(2)),Q(4)));demoH=demoH===null?h:min(demoH,h);demoOld2=demoOld2===null?o:min(demoOld2,o)}
 let scales=[];
 for(let n of [4,7,10,13,16,19,22]){let s=p2(-n),s2=power(s,2),s3=power(s,3),s4=power(s,4),s5=power(s,5),Xc=X.map(x=>chart(x,s)),Dmax=Xc.map(x=>x.den).reduce(max);
  let cRow=[neg(mul(s5,lp[0])),neg(mul(s3,lp[1])),neg(mul(s,lp[2])),neg(mul(s,lp[3])),one],cNorm=lsq(cRow),candidate=Xc.map(x=>dot(cRow,x.v.slice(0,5))),m=weighted(candidate.map(abs),p),highMean=weighted(Xc.map(x=>sum(x.v.slice(5).map(abs))),p);
  for(let i=0;i<Xc.length;i++){let x=Xc[i],nom=mul(candidate[i],x.den),exp=sub(mul(s5,x.w),mul(neg(neg(lp[2])),mul(s,add(mul(power(s,8),sq(x.Y)),mul(power(s,10),sq(x.Z))))));ck(cmp(nom,exp)===0n,'candidate numerator exact');checks.candidate++}
  let U=mul(invBound,sum([div(mul(Dmax,KK),pmin),maxZ,mul(s3,maxY2),mul(s5,maxZ2)])),small=mul(sq(U),sum([sq(s5),sq(s3),mul(Q(2),sq(s))])),Elo=max(zero,sub(one,small)),lb=div(max(zero,sub(mul(Elo,M),add(mul(s3,maxY2),mul(s5,maxZ2)))),Dmax),cand2=div(sq(div(m,s5)),cNorm);
  ck(le(sq(lb),cand2)&&le(lb,KK),'unit row enclosure');
  let margin2=null,mapped=0;
  for(let {q,vals} of qs){let [a,b,c,d,e]=q,normal=[div(mul(s3,b),Q(2)),div(mul(s,d),Q(2)),div(e,Q(2)),div(sub(mul(s5,a),mul(s,c)),Q(2))],offset=div(add(mul(s5,a),mul(s,c)),Q(2)),norm=lsq(normal);
   for(let i=0;i<Xc.length;i++){let x=Xc[i],numr=physNumer(normal,offset,x),direct=sum([mul(s5,a),mul(mul(s3,b),x.t),mul(mul(s,c),x.L),mul(mul(s,d),x.y),mul(e,x.z)]);ck(cmp(numr,direct)===0n&&(numr[0]>0n)===(vals[i][0]>0n),'physical lifted sign');checks.physicalSigns++;let rm=div(sq(div(numr,mul(s5,add(one,x.L)))),norm);margin2=margin2===null?rm:min(margin2,rm);checks.margins++}
  }
  // Direct physical bank with large base coefficients after scaling. Use a fixed small table margin eta chosen from the high-limit bank.
  let η=div(gammaH,Q(16));if(le(mul(Q(2),sum([mul(s3,maxY2),mul(s5,maxZ2)])),div(η,Q(2))))for(let k=0;k<40;k++){
   let aa=Q(k*7%11-5,8),bb=Q(k*13%13-6,12),cc=Q(k*19%11-5,12),ww=Q(k*17%9-4,12),normal=[aa,bb,cc,ww],offset=add(neg(ww),mul(s5,Q(k*23%37-18,8)));if(!le(lsq(normal),one))continue;
   let vals=Xc.map(x=>physNumer(normal,offset,x));if(vals.some((v,i)=>lt(abs(v),mul(mul(s5,η),add(one,Xc[i].L))))||!vals.some(v=>v[0]<0n)||!vals.some(v=>v[0]>0n))continue;
   let [a,b,c,w]=normal,q=[div(add(w,offset),s5),div(mul(Q(2),a),s3),div(sub(offset,w),s),div(mul(Q(2),b),s),mul(Q(2),c)].map(v=>div(v,Q(2)));ck(le(abs(q[4]),one)&&le(abs(offset),one),'height coefficient');
   for(let i=0;i<X.length;i++){let v=score(q,X[i]);ck(le(div(η,Q(4)),abs(v))&&(v[0]<0n)===(vals[i][0]<0n),'direct physical upper transfer');checks.mappedSigns++;checks.mappedMargins++;mapped++}
  }
  scales.push({s:fmt(s),lower:num(lb),upper:Math.sqrt(num(cand2)),highSumScaled:num(div(highMean,s5)),physicalMarginScaled:Math.sqrt(num(margin2)),ratioLower:num(lb)/Math.sqrt(10*num(margin2)),ratioUpper:(Math.sqrt(num(cand2)/10)+num(div(highMean,s5)))/Math.sqrt(num(margin2)),mapped})
 }
 results.push({sites:X.length,rankSupport:ix,queries:qs.length,psiZ:fmt(M),heightGamma:fmt(gammaH),oldGamma:Math.sqrt(num(gammaOld2)),demoHeightGamma:fmt(demoH),demoOldGamma:Math.sqrt(num(demoOld2)),predictedRatio:num(M)/Math.sqrt(10)/num(gammaH),scales})
}
let defect=[];
for(let n of [4,8,12]){let s=p2(-n),data=[Q(-2),Q(-1),zero,Q(1),Q(2)].flatMap(T=>[Q(-1),Q(1)].map(Z=>chart({T,Y:sq(T),Z,features:[one,T,sq(T),sq(T),Z]},s))),mean=weighted(data.map(x=>abs(sub(x.v[2],x.v[3]))),data.map(x=>Q(1,data.length))),bound=weighted(data.map(x=>add(mul(power(s,8),sq(x.Y)),mul(power(s,10),sq(x.Z)))),data.map(x=>Q(1,data.length)));
 ck(le(mean,bound),'rank-defect low relation');checks.rankDefect+=data.length;defect.push({s:fmt(s),rowMeanOverS5:num(div(mean,power(s,5)))})
}
let result={stocks:results,defect,checks};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
