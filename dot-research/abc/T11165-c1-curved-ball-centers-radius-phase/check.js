
"use strict";
const C=128n;
function ck(ok,m){count.assertions++;if(!ok)throw Error(m);}
const norm=v=>v.reduce((s,x)=>s+x*x,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const scale=(a,k)=>a.map(x=>x*k),sub=(a,b)=>a.map((x,i)=>x-b[i]);
let count={assertions:0,banks:0,models:0,trueCenters:0,radiusChecks:0,oneSidedRadii:0,physicalPowChecks:0,exactSwitchSigns:0,otherGroupExclusions:0,fillerExclusions:0,featureSignChecks:0,featureTies:0};
function strings(radices){let a=[[]];for(let m of radices)a=a.flatMap(h=>Array.from({length:m},(_,i)=>[...h,i]));return a;}
const banks=[{radices:[2,2],mode:1},{radices:[2,2],mode:2},{radices:[3],mode:1}];
const offsets=[64n,48n];
const mkout=(h,m,mode)=>{let v=[];for(let i=0;i<h.length;i++){let z=h[i],j=(mode+i+h.slice(i+1).reduce((a,b)=>a+b,0)+v.reduce((a,b)=>a+b,0))%m[i];v.push(z<j?z:z===j?m[i]-1:z-1);}return v;};
function angle(n,d){return {a:d*d-n*n,b:d*d+n*n,s:2n*n*d};}
const fp=(x,y,r)=>({p:[y.b,r*x*y.a,r*x*y.s],d:x*y.b,y});
function center(kind,w,s){
 let u=16n*w,b=s.b,a=s.a,z=s.s,den=kind===0?b*b*(u*u+1n):kind===1?u*u*b*b+z*z:u*u*b*b-z*z;
 return {c:[2n*u*a*b,2n*a*a,2n*a*z],d:den,l:2n*a*b};
}
let results=[];
for(let b of banks){
 let arr=strings(b.radices),B=[1];
 for(let i=0;i<b.radices.length-1;i++)B.push(16*3**(b.radices[i]-1)*B[i]);
 const W=h=>C**BigInt(4*(1+h.reduce((a,z,i)=>a+3**z*B[i],0)));
 const V=(h,g)=>{let exps=h.map((z,i)=>3*3**z*B[i]),m=Math.max(...exps),base=C**BigInt(m),n=base+g*exps.reduce((a,e)=>a+C**BigInt(m-e),0n);return angle(n,g*base);};
 let H=arr.map(h=>({h,w:W(h),v:mkout(h,b.radices,b.mode)}));
 for(let kind=0;kind<3;kind++){
   let hits=0,qs=0,r0=kind===2?2n:1n;count.models++;
   let stock=offsets.flatMap((g,j)=>H.map(h=>({...h,j,...fp(h.w,V(h.v,g),r0)})));
   for(let g=0;g<2;g++)for(let ah of H)for(let t of arr){
     let s=V(t,offsets[g]),{c,d,l}=center(kind,ah.w,s),rn=r0*r0*d*d+norm(c)-2n*r0*l*d;
     if(kind===0)ck(norm(c)===2n*d*c[1],"true sphere center");
     else ck(2n*c[1]*d===c[0]*c[0]+(kind===1?1n:-1n)*c[2]*c[2],"true paraboloid center");
     count.trueCenters++;
     ck(rn>0n&&rn>norm(c),"positive radius and common interior");
     ck(100n*rn>81n*r0*r0*d*d&&100n*rn<121n*r0*r0*d*d,"narrow positive band");count.radiusChecks++;
     if(kind===0){ck(rn<d*d,"strict below sphere radius");count.oneSidedRadii++;}
     qs++;
     for(let z of stock){
       let want=false;
       if(z.j===g){let i=z.h.length-1;while(i>=0&&z.h[i]===ah.h[i])i--;if(i>=0&&z.h[i]>ah.h[i]&&z.v.slice(0,i).every((x,j)=>x===t[j]))want=z.v[i]===t[i]||Math.min(z.v[i],t[i])>=z.h[i];}
       let power=norm(sub(scale(z.p,d),scale(c,z.d)))-rn*z.d*z.d;
       let product=z.y.b*s.b,delta=product-z.y.a*s.a-z.y.s*s.s;
       let expansion=(z.p[0]*z.p[0]*d-2n*c[0]*z.p[0]*z.d)*product+2n*r0*l*z.d*z.d*delta;
       ck(power*product===d*expansion,"actual sphere power expansion");count.physicalPowChecks++;
       ck(power!==0n&&(power<0n)===want,"strict bank sign");count.exactSwitchSigns++;
       if(want)hits++;if(z.j!==g)count.otherGroupExclusions++;
     }
     for(let off of offsets){
       let z=fp(ah.w,angle(1n,off),r0);z.p[0]=-z.p[0];
       ck(norm(sub(scale(z.p,d),scale(c,z.d)))>rn*z.d*z.d,"true exterior filler");count.fillerExclusions++;
     }
   }
   results.push({radices:b.radices,mode:b.mode,centerSurface:["sphere","elliptic paraboloid","hyperbolic paraboloid"][kind],sites:stock.length,queries:qs,positiveTraceSigns:hits});
 }
 count.banks++;
}
const centerStock=Array.from({length:11},(_,i)=>{let a=angle(BigInt(i-5),3n);return {P:[a.a,a.s,0n],d:a.b};}).concat([{P:[0n,0n,1n],d:1n},{P:[0n,0n,-1n],d:1n}]);
const data=[[0n,0n,0n],[6n,0n,0n],[0n,6n,0n],[0n,0n,6n],...Array.from({length:30},(_,i)=>[BigInt((i%5-2)*3),BigInt((i%3-1)*3),BigInt((i%7-3)*2)])];
let classCounts={positive:0,zero:0,negative:0};
for(let [rn,rd] of [[1n,2n],[1n,1n],[2n,1n],[3n,1n]])for(let P of data){
 let pd=6n,Dn=(norm(P)+pd*pd)*rd*rd-rn*rn*pd*pd;
 let psi=Dn?scale(P,pd*rd*rd):P,psid=Dn<0n?-Dn:Dn>0n?Dn:pd,th=Dn>0n?1n:Dn<0n?-1n:0n;
 classCounts[Dn>0n?"positive":Dn<0n?"negative":"zero"]++;
 for(let c of centerStock){
  let half=2n*dot(c.P,psi)-th*c.d*psid;
  let pow=norm(sub(scale(P,c.d),scale(c.P,pd)))*rd*rd-rn*rn*pd*pd*c.d*c.d;
  ck((half>0n)===(pow<0n)&&(half===0n)===(pow===0n),"halfspace feature signs including ties");count.featureSignChecks++;if(half===0n)count.featureTies++;
 }
}
console.log(JSON.stringify({scope:"exact homogeneous-integer sphere powers, true center loci, finite switch bank signs",counter:count,classCounts,results},null,2)+"\n");
