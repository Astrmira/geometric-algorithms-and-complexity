"use strict";
const abs=x=>x<0n?-x:x,sq=x=>x*x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a||1n;};
function rat(a,b=1n){if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const add=(a,b)=>rat(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),cm=(a,b)=>a[0]*b[1]-b[0]*a[1];
let assertions=0;
function ok(x){if(!x)throw Error("assertion "+assertions);assertions++;}
let seed=0x3acf4011>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
const n=28,U=8n**BigInt(n),U2=U*U,L=24,T=8n**BigInt(2*n-L),idx=[15,12,9,6,3],jdx=idx.map(i=>L-i);
const place=(i)=>8n**BigInt(n-i);
function addr(bits){return bits.reduce((r,v)=>8n*r+BigInt(v),0n);}
function makeBlock(qbits,i,sigma){
 let pbits=qbits.slice();pbits[i-1]=sigma>0?1:0;
 let vals=[];for(let a=0;a<4;a++){let b=pbits.slice();b[n-2]=(a>>1)&1;b[n-1]=a&1;vals.push(addr(b));}return vals;
}
function lowBlock(qbits){let vals=[];for(let a=0;a<4;a++){let b=qbits.slice();b[n-2]=(a>>1)&1;b[n-1]=a&1;vals.push(addr(b));}return vals;}
function point(X,Y){return[X*U,Y*U,X*Y];}
const dist=(p,c)=>p.reduce((r,v,j)=>r+sq(v-c[j]),0n);
const pairs=(X,Y)=>X.flatMap(x=>Y.map(y=>({x,y,p:point(x,y)})));
const report=[];
for(let mode=0;mode<4;mode++)for(let sigma of [-1,1]){
 const before=assertions;
 let qbX=Array.from({length:n},(_,i)=>mode===0?(sigma>0?0:1):mode===1?i%2:mode===2?(i*7+3)%2:rand()%2),qbY=qbX.slice();
 for(let i of idx)qbX[i-1]=sigma>0?0:1;
 for(let j of jdx)qbY[j-1]=sigma>0?0:1;
 let x=addr(qbX),y=addr(qbY),X=idx.map(i=>makeBlock(qbX,i,sigma)),Y=jdx.map(i=>makeBlock(qbY,i,sigma)),Y0=lowBlock(qbY);
 let P=X.map((z,i)=>pairs(z,Y[i])),low=X.map(z=>pairs(z,Y0)),upper=X.map((z,i)=>i?pairs(z,Y[i-1]):[]);
 function isBand(z){let p=(z.x-x)*(z.y-y);return 2n*p>T&&p<2n*T;}
 for(let r=0;r<5;r++){
  ok(P[r].every(isBand));ok(low[r].every(z=>!isBand(z)));ok(upper[r].every(z=>!isBand(z)));
  if(r){for(let a of X[r])for(let b of X[r-1])ok(abs(a-x)>=256n*abs(b-x));}
 }
 let sphereCases=0,open=0,closed=0,probes=0,interpolations=0,excludedLower=0,excludedUpper=0,probabilityCases=0,minIncluded=Infinity;
 for(let rep=0;rep<160;rep++){
  const base=point(x,y),amp=rep%4===0?U2/16n:rep%4===1?U2:rep%4===2?U:U2/1024n;
  let C=base.map(v=>v+BigInt((rand()%2001)-1000)*amp/1000n);
  let maxMin=0n;for(let r=0;r<5;r++){let z=P[r].map(v=>dist(v.p,C)).reduce((a,b)=>a<b?a:b);if(z>maxMin)maxMin=z;}
  let isClosed=rep%2===0,r2=maxMin+(isClosed?0n:1n)+(rep%3===0?amp**2n/1000000n:0n);
  let inside=z=>isClosed?dist(z.p,C)<=r2:dist(z.p,C)<r2;
  let hit=P.map(z=>z.filter(inside)),m=hit.map(z=>z.length);ok(m.every(a=>a>0));
  minIncluded=Math.min(minIncluded,...m);sphereCases++;if(isClosed)closed++;else open++;
  let pr=[],fr=[];
  for(let r=0;r<5;r++){
   let c=0;for(let a of hit[r])for(let yy of Y0){if(inside({p:point(a.x,yy)}))c++;}
   let den=m[r]*Y0.length,numRect=low[r].filter(inside).length;
   pr.push(rat(BigInt(c),BigInt(den)));fr.push(numRect);
   if(r){let u=0;for(let a of hit[r])for(let b of hit[r-1])if(inside({p:point(a.x,b.y)}))u++;
    pr.push(rat(BigInt(u),BigInt(m[r]*m[r-1])));fr.push(upper[r].filter(inside).length);
   }
  }
  let sum=pr.reduce(add,rat(0n));ok(cm(sum,rat(1n))>=0n);let minM=BigInt(Math.min(...m)),some=false;
  for(let j=0;j<pr.length;j++){
   let [num,den]=pr[j];ok(num*minM*minM<=den*BigInt(fr[j])*16n);
   if(9n*num>=den){some=true;ok(144n*BigInt(fr[j])>=minM*minM);}
  }ok(some);probabilityCases++;
  const D=xi=>{let X=x+BigInt(sigma)*xi;return BigInt(sigma)*(C[1]*U+C[2]*X-(U2+X*X)*y);};
  for(let z=0;z<4;z++){
   let chosen=hit.map(r=>r[rand()%r.length]),xi=chosen.map(p=>abs(p.x-x)),eta=chosen.map(p=>abs(p.y-y)),dn=xi.map(D);
   let val=rat(0n);
   for(let r=2;r<5;r++){
    let l=rat(1n);for(let s=2;s<5;s++)if(s!==r)l=rat(l[0]*(xi[0]-xi[s]),l[1]*(xi[r]-xi[s]));
    ok(abs(l[0])<=4n*l[1]);val=add(val,rat(l[0]*dn[r],l[1]));
   }
   ok(val[0]===dn[0]*val[1]);interpolations++;
   let hitProbe=false;
   for(let r=0;r<5;r++){
    const y0=Y0[rand()%Y0.length],v0=BigInt(sigma)*(y0-y),A2=U2+chosen[r].x**2n;
    ok(16n*abs(v0)<=eta[r]);
    const z0={p:point(chosen[r].x,y0)};
    if(inside(z0))hitProbe=true;else{ok(2n*dn[r]>A2*(eta[r]+v0));ok(5n*xi[r]*dn[r]>T*U2);excludedLower++;}
    probes++;
    if(r){
     const z1={p:point(chosen[r].x,chosen[r-1].y)};
     if(inside(z1))hitProbe=true;else{ok(2n*dn[r]<A2*(eta[r]+eta[r-1]));ok(xi[r-1]*dn[r]<4n*T*U2);excludedUpper++;}
     probes++;
    }
   }ok(hitProbe);
  }
 }
 report.push({mode,sigma,sphereCases,open,closed,probabilityCases,probes,interpolations,excludedLower,excludedUpper,minIncluded,assertions:assertions-before});
}
console.log(JSON.stringify({report,assertions}));
