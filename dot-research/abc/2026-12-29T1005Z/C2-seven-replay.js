"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a;}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw "zero divisor";if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mul(a,Q(b[1],b[0])),abs=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],num=a=>Number(a[0])/Number(a[1]),fmt=a=>a[0]+"/"+a[1],zero=Q(0),one=Q(1);
const sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vsub=(a,b)=>a.map((v,i)=>sub(v,b[i])),lsq=a=>dot(a,a),l1=a=>sum(a.map(abs));
function inv(A){let n=A.length,B=A.map((row,i)=>[...row,...Array.from({length:n},(_,j)=>Q(Number(i===j)))]);
 for(let k=0;k<n;k++){let j=k;while(j<n&&!B[j][k][0])j++;if(j===n)return null;if(j!==k)[B[k],B[j]]=[B[j],B[k]];
 let s=B[k][k];B[k]=B[k].map(v=>div(v,s));
 for(let u=0;u<n;u++)if(u!==k){let d=B[u][k];if(d[0])B[u]=B[u].map((v,j)=>sub(v,mul(d,B[k][j])));}}
 return B.map(row=>row.slice(n));
}

function assert(ok,m){if(!ok)throw Error(m)}
const sq=x=>mul(x,x),lt=(a,b)=>cmp(a,b)<0n,le=(a,b)=>cmp(a,b)<=0n,max=(a,b)=>cmp(a,b)>0n?a:b,min=(a,b)=>lt(a,b)?a:b,pow2=n=>n>=0?Q(2n**BigInt(n)):Q(1,2n**BigInt(-n));
function weighted(a,p){return sum(a.map((x,i)=>mul(x,p[i])))}
function monom([T,Y,Z],s){let t=mul(s,T),y=mul(sq(s),Y),z=mul(sq(s),Z),L=sum([sq(t),sq(y),sq(z)]),W=[L,y,z],D=sq(add(one,L));let v=[one,t,...W,...W.map(x=>mul(t,x))];for(let i=0;i<3;i++)for(let j=i;j<3;j++)v.push(mul(W[i],W[j]));return {v:v.map(x=>div(x,D)),L,sphere:[...([t,y,z].map(x=>div(mul(Q(2),x),add(one,L)))),div(sub(one,L),add(one,L))]}}
function base(x){return [one,x[0],sq(x[0]),x[1],x[2]]}
function high([t,y,z]){return [mul(t,sq(t)),mul(t,y),mul(t,z)]}
function affineBase(A,x){return dot(A,base(x))}
function queryBank(X){let arr=[];for(let seed=0;seed<3000&&arr.length<40;seed++){let a=Q((seed*17)%37-18,8),b=Q((seed*3)%9-4,2),c=Q(1+(seed%3),2),d=Q((seed*11)%15-7,3),e=Q((seed*13)%17-8,4),A=[a,b,c,d,e],scores=X.map(x=>affineBase(A,x));if(scores.some(y=>!y[0])||!scores.some(y=>y[0]<0n)||!scores.some(y=>y[0]>0n))continue;arr.push({A,scores})}assert(arr.length===40,"query stock");return arr}
function choose(n,r){let out=[];function go(i,x){if(x.length===r){out.push(x);return;}for(let j=i;j<=n-(r-x.length);j++)go(j+1,[...x,j]);}go(0,[]);return out}
let checks={rade:0,vertex:0,sign:0,affineScore:0,margin:0,cubic:0,rootDistance:0,pairedHeight:0,pairedSigns:0};
let stocks=[];
for(let [A,B,Y,Z] of [[Q(1),Q(2),Q(1),Q(1)],[Q(1,2),Q(3,2),Q(1,3),Q(3,2)],[Q(1,4),Q(3,4),Q(1,5),Q(1,7)]]){
 let X=[],p=[],sumAB=add(A,B);for(let mag of [A,B])for(let sign of [-1,1])for(let y of [neg(Y),Y])for(let z of [neg(Z),Z]){X.push([mul(Q(sign),mag),y,z]);p.push(div(cmp(mag,A)===0n?B:A,mul(Q(8),sumAB)))}
 assert(cmp(sum(p),one)===0n,'weights');let mT=div(mul(Q(2),mul(A,B)),sumAB),Δ=div(sub(sq(B),sq(A)),Q(2)),center=div(add(sq(B),sq(A)),Q(2)),amp=[Δ,Y,Z],iv=amp.map(x=>div(one,sq(x))),best=[0,1],K=add(iv[0],iv[1]);
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(lt(K,add(iv[i],iv[j]))){K=add(iv[i],iv[j]);best=[i,j]}
 let psi2=div(sq(mT),K),dir=amp.map((x,i)=>best.includes(i)?div(one,x):zero),b=neg(mul(dir[0],center)),F=X.map(x=>add(mul(b,x[0]),dot(dir,high(x))));
 assert(cmp(weighted(F.map(abs),p),mT)===0n,'candidate exact mean');assert(cmp(lsq(dir),K)===0n,'candidate norm');
 for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let c=-4;c<=4;c++){if(!a&&!b&&!c)continue;let v=[Q(a,3),Q(b,3),Q(c,3)],vamp=v.map((x,i)=>abs(mul(x,amp[i]))),pred=mul(mT,max(vamp.reduce(max),div(sum(vamp),Q(2)))),mean=weighted(X.map(x=>abs(add(mul(neg(mul(v[0],center)),x[0]),dot(v,high(x))))),p);assert(cmp(mean,pred)===0n,'Rademacher formula');assert(cmp(sq(mean),mul(psi2,lsq(v)))>=0n,'lower');checks.rade++}
 for(let m=0;m<8;m++)if(m!==7){let v=Array.from({length:3},(_,i)=>Q((m>>i)&1));assert(le(dot(v,iv),K),'vertex');checks.vertex++}
 let low= X.map(base),five=null,G=null;for(let ix of choose(X.length,5)){G=inv(ix.map(i=>low[i]));if(G){five=ix;break}}assert(five,'full rank low features');
 let invBound=G.map(l1).reduce(max),pmin=p.reduce(min),Hmax=X.map(x=>l1(high(x))).reduce(max),Tmax=X.map(x=>abs(x[0])).reduce(max),Qyz=add(sq(Y),sq(Z)),KK=sum([one,sq(B),Y,Z,mT]);
 let queries=queryBank(X),limMargin2=null;for(let {A,scores} of queries){let norm2=div(lsq(A.slice(2)),Q(4));for(let score of scores){let v=div(sq(score),norm2);limMargin2=limMargin2===null?v:min(limMargin2,v)}}
 let scales=[];
 for(let n of [6,10,14,18,22]){let s=pow2(-n),s2=sq(s),s3=mul(s2,s),G=X.map(x=>monom(x,s)),Bcoeff=sub(mul(s2,b),mul(mul(sq(s2),dir[0]),Qyz)),row=[zero,Bcoeff,zero,zero,zero,...dir],norm2=lsq(row),lowVals=G.map(g=>dot(row,g.v.slice(0,8))),mean=weighted(lowVals.map(abs),p),hi=weighted(G.map(g=>sum(g.v.slice(8).map(abs))),p),cand2=div(sq(div(mean,s3)),norm2);
  for(let i=0;i<X.length;i++){assert(cmp(mul(lowVals[i],sq(add(one,G[i].L))),mul(s3,F[i]))===0n,'candidate numerator');checks.cubic++}
  let Lmax=G.map(g=>g.L).reduce(max),den=sq(add(one,Lmax)),u=mul(invBound,sum([div(mul(den,KK),pmin),Hmax,mul(s,Qyz),mul(s2,mul(Tmax,Qyz))])),smallNorm=mul(sq(u),sum([sq(s3),sq(s2),mul(Q(3),s2)])),lb=div(mul(psi2,max(zero,sub(one,smallNorm))),sq(den));
  assert(le(lb,sq(KK))&&le(lb,cand2)&&le(cand2,psi2),'unit-low enclosure');
  let phys2=null;
  for(let {A,scores} of queries){let [a,b,c,d,e]=A,normal=[div(mul(s,b),Q(2)),div(d,Q(2)),div(e,Q(2)),div(sub(mul(s2,a),c),Q(2))],offset=div(add(mul(s2,a),c),Q(2)),qnorm=lsq(normal);
   for(let i=0;i<X.length;i++){let [T,Y,Z]=X[i],score=add(offset,dot(normal,G[i].sphere)),nom=sum([mul(s2,a),mul(mul(s,b),mul(s,T)),mul(c,G[i].L),mul(d,mul(s2,Y)),mul(e,mul(s2,Z))]);assert(cmp(score,div(nom,add(one,G[i].L)))===0n,'affine score');checks.affineScore++;assert(score[0]!==0n&&(score[0]>0n)===(scores[i][0]>0n),'sign');checks.sign++;let v=div(sq(div(score,s2)),qnorm);phys2=phys2===null?v:min(phys2,v);checks.margin++}
  }
  let mm=Math.sqrt(num(phys2)),pwr=mm**1.5;
  scales.push({s:fmt(s),lower:Math.sqrt(num(lb)),upper:Math.sqrt(num(cand2)),sixHighScaled:num(div(hi,s3)),trueMarginScaled:mm,ratioLower:Math.sqrt(num(lb)/7)/pwr,ratioUpper:(Math.sqrt(num(cand2)/7)+num(div(hi,s3)))/pwr})
 }
 stocks.push({A:fmt(A),B:fmt(B),Y:fmt(Y),Z:fmt(Z),labels:X.length,queries:queries.length,fullRankFive:five,psi7sq:fmt(psi2),limitMargin2:fmt(limMargin2),predictedRatio:Math.sqrt(num(psi2)/7)/num(limMargin2)**0.75,scales})
}
const eta=pow2(-12),baseR=pow2(-6);
function cubicControl(complex){
 let roots=complex?[Q(-1),Q(2)]:[Q(-2),Q(0),Q(3)],h=pow2(-10),pol=t=>complex?mul(add(t,one),add(sq(sub(t,Q(2))),sq(h))):mul(mul(add(t,Q(2)),t),sub(t,Q(3))),X=[],weights=[],rr=[];
 for(let r of roots)for(let j=0;j<=10;j++)for(let sign of [-1,1]){let t=add(r,mul(Q(sign),pow2(j-22))),y=Q((j*5+sign)%13,4),z=Q((j*7-sign)%17,6);X.push([t,y,z]);weights.push(pow2(-3*j));rr.push(roots.map(a=>abs(sub(t,a))).reduce(min))}
 let W=sum(weights),p=weights.map(x=>div(x,W)),mean=weighted(X.map(x=>abs(pol(x[0]))),p),r3=weighted(rr.map(x=>mul(x,sq(x))),p),r2=weighted(rr.map(sq),p);
 for(let i=0;i<X.length;i++){assert(le(mul(rr[i],sq(rr[i])),abs(pol(X[i][0]))),'nearest projected root cubic');checks.rootDistance++}
 assert(le(r3,mean)&&le(mul(r2,sq(r2)),sq(r3))&&le(mean,mul(Q(5),pow2(-18))),'mean cubic and Jensen');
 let queries=[];for(let seed=0;seed<3000&&queries.length<36;seed++){let a=[Q(seed*17%61-30,8),Q(seed*7%13-6,2),Q(seed%3-1),Q(seed*11%17-8,4),Q(seed*13%19-9,4)],scores=X.map(x=>affineBase(a,x));if(scores.some(s=>lt(abs(s),eta))||!scores.some(s=>s[0]<0n)||!scores.some(s=>s[0]>0n))continue;queries.push({a,scores})}assert(queries.length===36,'query bank');
 let groups=new Map();for(let i=0;i<X.length;i++){let t=X[i][0],ri=0;for(let j=1;j<roots.length;j++)if(lt(abs(sub(t,roots[j])),abs(sub(t,roots[ri]))))ri=j;let j=0;while(lt(mul(baseR,pow2(j)),rr[i]))j++;let key=ri+':'+j;if(!groups.has(key))groups.set(key,{ri,j,ids:[]});groups.get(key).ids.push(i)}
 let groupInfo=[];
 for(let {ri,j,ids} of groups.values()){let r=roots[ri],D=mul(baseR,pow2(j)),width=div(eta,mul(Q(16),D)),boxes=new Map();for(let i of ids){let ratio=div(add(sub(X[i][0],r),D),width),bin=String(ratio[0]/ratio[1]);if(!boxes.has(bin))boxes.set(bin,[]);boxes.get(bin).push(i)}
 let B=[...boxes.values()],pairs=0;
 for(let a=0;a<B.length;a++)for(let b=a;b<B.length;b++){pairs++;let t0=sub(X[B[a][0]][0],r),t1=sub(X[B[b][0]][0],r),m=a===b?zero:add(t0,t1),k=sub(sq(t0),mul(m,t0));for(let i of new Set([...B[a],...B[b]])){let t=sub(X[i][0],r),v=add(k,mul(m,t));assert(le(abs(sub(v,sq(t))),div(eta,Q(4))),'height');checks.pairedHeight++;
  let T2=sum([sq(r),mul(Q(2),mul(r,t)),v]);for(let {a,scores} of queries){let value=dot(a,[one,X[i][0],T2,X[i][1],X[i][2]]);assert(value[0]!==0n&&(value[0]>0n)===(scores[i][0]>0n),'pair sign');checks.pairedSigns++}
 }}
 groupInfo.push({root:fmt(r),layer:j,sites:ids.length,bins:B.length,pairs})
 }
 return {complex,sites:X.length,mean_cubic_over_eta32:num(div(mean,pow2(-18))),meanRadius3:fmt(r3),meanRadius2:fmt(r2),groups:groupInfo}
}
let result={stocks,cubicControls:[cubicControl(false),cubicControl(true)],checks};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
