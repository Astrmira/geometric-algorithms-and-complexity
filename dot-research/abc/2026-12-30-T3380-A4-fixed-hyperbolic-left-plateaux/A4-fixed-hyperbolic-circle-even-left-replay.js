'use strict';
// Independent exact angular certificate: actual hyperboloid sites from rational normalized angles.
const g=(a,b)=>b?g(b,a%b):a;
const assert=(v,s)=>{if(!v)throw Error(s)};
const mod=(x,m)=>((x%m)+m)%m;
const min=(a,b)=>a<b?a:b;
const ceil=(a,b)=>Math.floor((a+b-1)/b);
function testStock(m,q,den,C,U,T){
 const K=ceil(m,q),P=U.concat(T);
 assert(U.length===m&&new Set(P).size===P.length&&P.every(x=>0<=x&&x<C),'distinct stock');
 const dist=(a,b)=>{let d=Math.abs(a-b);return Math.min(d,C-d)};
 let pu=0,dt=0,tt=0,uu=0,ties=0,trueCount=0,falseCount=0, minMargin=den;
 let selected=[];for(let i=0;i<K;i++)selected.push(Math.floor((2*i*m+1)/(2*K)));
 for(let i=0;i<P.length;i++){
   let cu=0,ct=0,hit=false;
   for(let l=0;l<P.length;l++){
     let d=dist(P[i],P[l]);let yes=d<den;let margin=Math.abs(d-den);
     minMargin=min(minMargin,margin);if(d===den)ties++;
     if(yes){trueCount++;if(l<m)cu++;else ct++;}else falseCount++;
     if(i>=m&&l<m){
       const expect=mod(l-(i-m),m)<q;
       assert(yes===expect,'every T sees exactly indexed q U');
     }
   }
   assert(cu>=q,'primal on U');
   if(T.length)assert(ct<=q,'dual on T');
   else assert(cu===q,'regular dual on U');
   if(i<m){uu+=cu;dt+=ct;if(T.length)assert(ct===q,'each U q incident T');}
   else{pu+=cu;tt+=ct;assert(cu===q,'T primal equality');}
   hit=selected.some(l=>dist(P[i],U[l])<den);assert(hit,'explicit ceil cover');
 }
 assert(ties===0,'strict full physical bank');
 return {m,q,K,W:m+'/'+q,total:P.length,comparisons:P.length*P.length,trueCount,falseCount,ties,minMarginUnits:minMargin,primalIncidenceOnU:uu,primalIncidenceOnT:pu,dualU:dt,dualT:tt,selected};
}

// Even-R plateau sharpness actual witness. All normalized angular coordinates are exact integers.
function left(R,D,save=false) {
 const m=R*R+R-1,q=R+2,h=q/2,b=q-1,L=R*R/2-1,H=h*R;
 assert(R>=4&&R%2===0&&D>100*R*R&&b*R===m+1&&H+L===m&&H-L===b,'parameter identities');
 const den=6*D*R*(4*L+1),delta=den/D,zeta=6*(D+1)*(4*L+1),s=24*R,
 S=2*(b*zeta-den),M=S-m*s,C=2*(R*den-zeta);
 assert([den,delta,zeta,s,S,M,C].every(Number.isSafeInteger),'exact integer angle grid');
 assert(R*zeta-den===delta&&delta===L*s+s/4&&M>den/R&&M>s,'strict small parameter');
 let U=[],T=[],lambdas=[],pos=0,gaps=[],J=[];
 const A=2*zeta-R*s;
 assert(A-M===s/2&&A> M,'two gap values');
 for(let i=0;i<m;i++){
  let j=mod(R*i,m);
  J.push(j);
  let small=(j===0||j>=m-R+1);
  U.push(pos);let gap=small?s/2:M+s/2;gaps.push(gap);pos+=gap;
  let lam=j===0?(M+s)/2:j>=m-R?2*s/3:s/3;
  assert(Number.isSafeInteger(lam)&&lam>0,'integer strict center');
  lambdas.push(lam);
 }
 assert(pos===C&&gaps.every(x=>x>0),'exact physical circumference');
 for(let i=0;i<m;i++)T.push(mod(U[i]+den-lambdas[i],C));
 const theta=i=>U[mod(i,m)]+Math.floor(i/m)*C;
 let short=0,long=0,pairShort=0,flipped=0,tShort=0;
 for(let i=0;i<m;i++){
  let j=J[i],sig=j===0?M+s:s;
  assert(theta(i+b)-theta(i)===2*den-sig,'b-step deficit');
  assert(lambdas[i]<sig&&lambdas[i]<gaps[mod(i-1,m)]&&sig-lambdas[i]<gaps[mod(i+b,m)],'true T row endpoint and outside margin');
  let aa=theta(i+h)-theta(i),ab=theta(i+2*h)-theta(i+h);
  const expectShort=j===0||j>=m-H+1;
  assert(aa===(expectShort?den-s/4:den-s/4+M),'h exact sliding mass');
  let am=theta(i+h-1)-theta(i),ap=theta(i+h+1)-theta(i);
  assert(am<=den-3*s/4&&ap>den,'U h−1/h+1 strict');
  assert(am<den-lambdas[i]&&den-lambdas[i]<aa,'T inside distinct U gap');
  if(aa<den)short++;else long++;
  assert(aa<den||theta(i)-theta(i-h)<den,'U q row');
  let ta=aa+lambdas[i]-lambdas[mod(i+h,m)],
    tb=ab+lambdas[mod(i+h,m)]-lambdas[mod(i+2*h,m)],
    tp=ap+lambdas[i]-lambdas[mod(i+h+1,m)],
    tm=am+lambdas[i]-lambdas[mod(i+h-1,m)];
  assert(ta!==den&&tp>den&&tm<den,'T exact strict h−1/h/h+1');
  assert(!(ta<den&&tb<den),'T at most q');
  if(aa<den&&ab<den){pairShort++;assert(j===0||j>=m-R,'double short exact start');assert(ta>den,'flipped first T edge');flipped++}
  if(ta<den)tShort++;
 }
 assert(short===H&&long===L&&pairShort===R+1&&flipped===R+1,'short spectrum');
 let out={...testStock(m,q,den,C,U,T),R,D,r:C+'/'+(2*den),short,long,pairShort,flipped,tShort};
 assert(out.K===R&&R*q*R>(R+1)*m,'strictly greater than plateau');
 if(save)out.coordinates={den,C,U,T,lambdas,gaps};
 return out;
}
let stocks=[];
for(let R=4;R<=24;R+=2)for(let mult of [101,1009])stocks.push(left(R,mult*R*R,R===4&&mult===101||R===6&&mult===101));
const all={banks:stocks.length,sites:stocks.reduce((s,x)=>s+x.total,0),comparisons:stocks.reduce((s,x)=>s+x.comparisons,0),true:stocks.reduce((s,x)=>s+x.trueCount,0),false:stocks.reduce((s,x)=>s+x.falseCount,0),ties:stocks.reduce((s,x)=>s+x.ties,0),doubleShortFlips:stocks.reduce((s,x)=>s+x.flipped,0),samples:stocks};
console.log(JSON.stringify(all,null,2));