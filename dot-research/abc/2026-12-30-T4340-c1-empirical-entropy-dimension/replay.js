"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},sq=j=>Math.floor(Math.sqrt(j))**2===j,range=n=>Array.from({length:n},(_,i)=>i),B=BigInt,abs=x=>x<0n?-x:x;
let R={banks:[],exactSupportLabels:0,forcedDigitChecks:0,exactPrefixCounts:0,dyadicMarginals:0,entropyEqualities:0,entropyContinuityProducts:0,tvMonotonicity:0,largePrefixDeficiencies:0};
function active(h){
 let p=[0];for(let j=1;j<=h;j++)p=p.flatMap(x=>sq(j)?[2*x]:[2*x,2*x+1]);return p;
}
function hist(P,h,total){let H=new Map;for(let p of P){let key=p.map(x=>String(x>>B(total-h))).join(",");H.set(key,1+(H.get(key)||0))}return H;}
function entropyProduct(counts){let freq=new Map;for(let c of counts.values())freq.set(c,1+(freq.get(c)||0));let D=1n;for(let [c,m] of freq)D*=B(c)**B(c*m);return D;}
function p0(a,b){return a===0?1n:B(a)**B(b)}
for(let [h,rep,move] of [[4,4,16],[5,8,31],[6,2,23]]){
 let d=3,act=active(h),M=act.length**3,n=M*rep,tuples=[];
 for(let x of act)for(let y of act)for(let z of act)for(let j=0;j<rep;j++)tuples.push([x,y,z]);
 // encode every actual label with a distinct tail in first coordinate, obeying
 // all perfect-square zeros even beyond the tested prefix.
 let nbits=Math.ceil(Math.log2(n))+1,tailPos=[],last=h;while(tailPos.length<nbits){last++;if(!sq(last))tailPos.push(last);}
 let tailBits=last-h;let encode=i=>{let z=0n;for(let k=0;k<nbits;k++)if((i>>k&1)||k===nbits-1)z|=1n<<B(last-tailPos[k]);return z;};
 let P0=tuples.map((p,i)=>p.map((x,j)=>(B(x)<<B(tailBits))+(j===0?encode(i):0n)));
 let P1=P0.map(p=>[...p]);
 for(let i=0;i<move;i++){let index=n-1-i;P1[index]=P1[index].map((x,j)=>(B(act[0])<<B(tailBits))+(j===0?encode(index):0n));}
 A(new Set(P1.map(p=>p.join(","))).size===n,'actual distinct dyadic support labels');R.exactSupportLabels+=n;
 for(let p of P1)for(let v of p)for(let j=1;j<=last;j++)if(sq(j)){A(((v>>B(last-j))&1n)===0n,'actual prescribed zero digit');R.forcedDigitChecks++;}
 let prev=-1, tv=[];
 for(let j=1;j<=h;j++){
  let mAct=active(j).length**3,truth=hist(P0,j,last),emp=hist(P1,j,last),mCells=2**(d*j);
  A(truth.size===mAct&&n%mAct===0&&[...truth.values()].every(c=>c===n/mAct),'exact balanced true prefix counts');R.exactPrefixCounts+=truth.size;
  A(mAct===2**(d*(j-Math.floor(Math.sqrt(j)))),'exact forced-digit entropy deficiency');
  let diff=0;for(let [key,c] of truth)diff+=Math.abs(c-(emp.get(key)||0));for(let [key,c] of emp)if(!truth.has(key))diff+=c;
  A(diff%2===0&&diff/2<=move&&diff/2>=prev,'exact TV monotonicity coarsening');prev=diff/2;R.tvMonotonicity++;
  tv.push(diff/2);
  let prod=entropyProduct(emp),numer=B(n)**B(n),denom=B(mAct)**B(n)*prod;
  let qn=numer,qd=denom;if(qn<qd)[qn,qd]=[qd,qn];
  let t=diff/2,entNum=B(n)**B(n)*B(mCells-1)**B(t),entDen=p0(t,t)*p0(n-t,n-t);
  A(qn*entDen<=qd*entNum,'exact integer-product entropy continuity inequality');R.entropyContinuityProducts++;
  A(entropyProduct(truth)*B(mAct)**B(n)===B(n)**B(n),'exact Shannon entropy of uniform active prefixes');R.entropyEqualities++;
  if(j>1){
   let prevhist=hist(P1,j-1,last),marg=new Map;for(let [key,c] of emp){let k=key.split(",").map(x=>String(B(x)>>1n)).join(",");marg.set(k,c+(marg.get(k)||0));}
   A(marg.size===prevhist.size&&[...marg].every(([k,c])=>prevhist.get(k)===c),'actual dyadic empirical marginal');R.dyadicMarginals+=marg.size;
  }
 }
 R.banks.push({h,rep,changedLabels:move,n,activeCells:M,actualTVNumerators:tv,denominator:n,tailBits});
}
for(let h of [10,31,64,127,256,1024,4096]){
 let dim=3,s=Math.floor(Math.sqrt(h)),count=1n<<B(dim*(h-s)),all=1n<<B(dim*h),def=all/count;
 A(count*def===all&&def.toString(2).length-1===dim*s,'exact large forced-prefix entropy deficit');R.largePrefixDeficiencies++;
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
