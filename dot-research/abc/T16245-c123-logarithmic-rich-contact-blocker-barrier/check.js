"use strict";let assertions=0;function ok(v){assertions++;if(!v)throw Error("assert "+assertions)}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let c=a<0n?-a:a,d=b;while(d){let e=c%d;c=d;d=e}if(!c)throw Error("bad rational");return [a/c,b/c]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,eq=(a,b)=>sgn(sub(a,b))===0;
const dot=(a,b)=>a.map((x,i)=>mul(x,b[i])).reduce(add,Q(0)),norm2=p=>dot(p,p),vsub=(a,b)=>a.map((x,i)=>sub(x,b[i])),vadd=(a,b)=>a.map((x,i)=>add(x,b[i]));
const cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))];
const pint=(...a)=>a.map(x=>Q(x));
function circle(count,z=Q(0),rho=Q(1),offset=pint(0,0,0)){let p=[];for(let i=0;i<count;i++){let t=Q(i+1,count+1),t2=mul(t,t),den=add(Q(1),t2),x=mul(rho,div(sub(Q(1),t2),den)),y=mul(rho,div(mul(Q(2),t),den));p.push(vadd([x,y,z],offset))}return p}
function power(P,B){return sub(norm2(vsub(P,B.c)),B.r2)}
function bank(H,G,thickCount,perLat){let P=[],B=[],circles=[];if(H){P.push(...circle(H));let base=Array.from({length:H},(_,i)=>i);circles.push(base);
 for(let j=1;j<=G;j++)P.push(pint(1,0,2*j));
 for(let j=1;j<=G;j++)B.push({c:pint(0,0,j),r2:Q(1+j*j),expectE:[...base,H+j-1],expectJ:Array.from({length:j-1},(_,i)=>H+i),circ:base,spread:1,dom:true})}
 for(let g=0;g<thickCount;g++){let o=pint(10000+1000*g,0,0),start=P.length,p=[];for(let z of [Q(-3,5),Q(0),Q(3,5)])p.push(...circle(perLat,z,sgn(z)?Q(4,5):Q(1),o));P.push(...p);let E=Array.from({length:3*perLat},(_,i)=>start+i),C=E.slice(0,perLat);B.push({c:o,r2:Q(1),expectE:E,expectJ:[],circ:C,spread:2*perLat,dom:false})}
 let b=Math.max(...B.map(z=>z.expectJ.length)),h=Math.min(...B.map(z=>z.expectE.length));ok(h>=128*(b+1));return {P,B,b,h}
}
let banks=0,parents=0,physicalSigns=0,strictInterior=0,boundary=0,dominant=0,nonDominant=0,circleDictionaryMass=0,residueDictionaryMass=0,samples=0,sampledNoncyclic=0,sampleIncidences=0,selectedSamples=0,uniqueChecks=0,affineChecks=0,meanChecks=0,cyclicSampleEvents=0,cyclicSampleIncidences=0,belowSquareRootBanks=0;
function noncyclic(P,A){if(A.length<4)return false;let x=P[A[0]],u=vsub(P[A[1]],x),v=vsub(P[A[2]],x),n=cross(u,v);ok(sgn(norm2(n))>0);for(let i=3;i<A.length;i++)if(sgn(dot(n,vsub(P[A[i]],x)))!==0)return true;return false}
let seed=123123;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
for(let spec of [[1024,5,0,0],[0,0,8,64],[1024,8,2,350]]){
 let S=bank(...spec),{P,B,b,h}=S,N=P.length;ok(new Set(P.map(v=>v.map(x=>x.join("/")).join(","))).size===N);banks++;if(h*h<128*N*(b+1))belowSquareRootBanks++;
 let maxB=0,Cdict=new Map(),resmass=0;
 for(let sphere of B){let E=[],J=[];for(let i=0;i<N;i++){let sign=sgn(power(P[i],sphere));physicalSigns++;if(sign===0){E.push(i);boundary++}else if(sign<0){J.push(i);strictInterior++}}
 ok(E.join(",")===sphere.expectE.join(",")&&J.join(",")===sphere.expectJ.join(","));ok(E.length>=h&&J.length<=b);sphere.E=E;sphere.J=J;parents++;
 ok(sphere.circ.length===E.length-sphere.spread&&noncyclic(P,E));if(sphere.dom){dominant++;Cdict.set(sphere.circ.join(","),sphere.circ);resmass+=sphere.spread}else{nonDominant++;resmass+=E.length;ok(sphere.circ.length<E.length/2);}
 // Exact other sphere query minus parent power gives affine equation on every boundary label.
 for(let other of [{c:vadd(sphere.c,pint(1,-2,3)),r2:Q(17,3)},{c:sphere.c,r2:add(sphere.r2,Q(1,10))}]){
 let co=vsub(sphere.c,other.c).map(z=>mul(z,Q(2))),K=add(sub(norm2(other.c),norm2(sphere.c)),sub(sphere.r2,other.r2));
 for(let i of E){let a=power(P[i],other),f=add(dot(co,P[i]),K);ok(eq(a,f));affineChecks++}}
 }
 let cmass=[...Cdict.values()].reduce((s,a)=>s+a.length,0);ok(cmass<=2*N&&resmass<=2*N);circleDictionaryMass+=cmass;residueDictionaryMass+=resmass;
 let pDen=2*(b+1),nDraw=400,counted=Array(B.length).fill(0),chooseCircle=new Map();for(let z=0;z<B.length;z++){let s=B[z];if(s.spread<pDen){let id=s.circ.join(',');if(!chooseCircle.has(id))chooseCircle.set(id,z)}}
 for(let t=0;t<nDraw;t++){let Qs=new Set();for(let i=0;i<N;i++)if(rnd(pDen)===0)Qs.add(i);samples++;let uniq=new Set(),I=0;
 for(let z=0;z<B.length;z++){let s=B[z],A=s.E.filter(i=>Qs.has(i)),k=A.length,inside=s.J.some(i=>Qs.has(i)),Y=Qs.size-k-s.J.filter(i=>Qs.has(i)).length;
 if(2*k*pDen<s.E.length||k*pDen>2*s.E.length||inside||Y*pDen>2*N||!noncyclic(P,A))continue;
 ok(Qs.size*pDen<=4*N);ok(2*k*pDen>=h);ok(k>=16);ok(!inside);
 // Identity of FULL sampled true boundary set; signs remain inherited exactly.
 let id=A.join(",");ok(!uniq.has(id));uniq.add(id);uniqueChecks++;I+=k;counted[z]+=k;sampledNoncyclic++;
 }
 if(I){selectedSamples++;ok(I<=100*(Qs.size+Qs.size*Qs.size/Math.max(1,(h/(2*pDen))**2)));sampleIncidences+=I}
 let cc=new Set(),ic=0;for(let z of chooseCircle.values()){let s=B[z],core=s.circ.filter(i=>Qs.has(i)),off=s.E.filter(i=>!s.circ.includes(i)),bad=off.some(i=>Qs.has(i))||s.J.some(i=>Qs.has(i)),Y=Qs.size-core.length-off.filter(i=>Qs.has(i)).length-s.J.filter(i=>Qs.has(i)).length;
 if(bad||2*core.length*pDen<s.circ.length||core.length*pDen>2*s.circ.length||Y*pDen>2*N)continue;
 let id=core.join(',');ok(!cc.has(id)&&core.length>=16&&!noncyclic(P,core));cc.add(id);ic+=core.length;cyclicSampleEvents++;}
 if(ic){let hs=h/(4*pDen);ok(ic<=100*(Qs.size+Qs.size**3/Math.max(1,hs**6)));cyclicSampleIncidences+=ic;}
 }
 for(let j=0;j<B.length;j++){let s=B[j],expected=(s.E.length/pDen)*Math.min(1,s.spread/pDen);ok(counted[j]>0);ok(counted[j]/nDraw>=expected/50);meanChecks++}
}
console.log(JSON.stringify({assertions,banks,parents,physicalSigns,boundary,strictInterior,dominant,nonDominant,circleDictionaryMass,residueDictionaryMass,samples,sampledNoncyclic,sampleIncidences,selectedSamples,uniqueChecks,affineChecks,meanChecks,cyclicSampleEvents,cyclicSampleIncidences,belowSquareRootBanks},null,2));
