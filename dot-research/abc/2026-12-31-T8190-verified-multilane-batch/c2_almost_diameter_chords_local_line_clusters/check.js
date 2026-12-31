"use strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function Q(n,d=1n){if(!d)throw Error("zero");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const sq=a=>mul(a,a), int=x=>[x,1n];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const diff=(a,b)=>a.map((x,i)=>x-b[i]), norm=x=>dot(x,x);
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
function ok(x,msg){if(!x)throw Error(msg)}
const zero=Q(0n), one=Q(1n), two=Q(2n);

function vadd(a,b){return a.map((x,i)=>x+b[i])}
function scaleV(a,b){return a.map(x=>x*b)}
const st={stripBanks:0,winningChordAngles:0,stripBounds:0,matchingParentBrackets:0,transformedSphereSecants:0,ordinarySphereComparisons:0,physicalNormBounds:0,nearDiametricAnchors:0,exactReciprocalChecks:0,metricStocks:0,physicalGraphEdges:0,physicalComponents:0,shortestPathChecks:0,thinShellGroups:0,actualGroupDiamChecks:0};
for(let M of [100n,10000n,10n**30n,10n**100n]){
 // e1=(1,0,0), e2=((M²−1)/(M²+1),2M/(M²+1),0), so |sin theta|=2M/(M²+1).
 let D=M*M+1n,c=M*M-1n,sin=2n*M;
 for(let w of [-M,-M/2n,0n])for(let a of [1n,M*M,M*M*M]){
 let d=[1n,w,a];ok(abs(c+sin*w)<=D,"winning actual chord projection");st.winningChordAngles++;ok(abs(w)*sin<=2n*D,"exact off-axis slope strip");st.stripBounds++;
 // u=z is the normal of the actual plane of two reference chord directions.
 // Scale only u by a; y component remains in the true metric.
 let q0=[1n,1n,-1n],R2=norm(q0),U2=1n+a*a,T=a*a*M*100000000n, Z=[T,-T],p=vadd(q0,[-(w*Z[0]+a*Z[1]),...Z]);
 let zp=[p[1],a*p[2]],z2=norm(zp),r2=norm(p);
 ok(dot(d,p)===dot(d,q0),"actual bracket equality");st.matchingParentBrackets++;
 ok(r2>100n*R2&&z2>10000n*D*D*U2/(sin*sin),"true transverse nonexceptional");
 ok(r2<=100n*M*M*z2&&100n*M*M*r2>=z2,"strip physical norm controlled despite tiny aperture");st.physicalNormBounds++;
 let Q0=[2n,3n],D0=1n-r2+2n*dot(Q0,p.slice(1));
 ok(Q0[0]*zp[0]+Q0[1]*zp[1]/a===dot(Q0,p.slice(1)),"exact scaled transverse score");st.transformedSphereSecants++;
 for(let lam of [-7n,11n]){let c0=vadd([0n,...Q0],scaleV(d,lam)),rr=norm(diff(p,c0))+1n;ok(rr-norm(diff(p,c0))===D0+rr-norm(c0)+2n*lam*dot(d,p)-1n,"true sphere power");st.ordinarySphereComparisons++}
 st.stripBanks++;
 }
 // Reference chord near a diameter, actual anchor a=(0,R,0) and Q_y realizing x_t.
 let R=M,ell=M-1n,la=R*R-ell*ell,W=1n,g=1n;let levels=[la-1n,la,la+1n];
 for(let xt of levels){let qy=Q(xt,2n*R);ok(cmp(add(Q(ell*ell-R*R),mul(Q(2n*R),qy)),Q(xt-la))===0,"real anchor power secant");st.nearDiametricAnchors++}
 let recSpan=sub(Q(1n,la-1n),Q(1n,la+1n));ok(cmp(recSpan,Q(8n*W,la*la))<=0,"actual reciprocal span bound");
 for(let x of levels)for(let y of levels){let gain=sub(Q(g,x),Q(g,8n*y));ok(cmp(gain,Q(g,2n*la))>=0,"actual normalized gap");st.exactReciprocalChecks++;}
}
function graphTest(P,expect,expectGroups){let D2=0n;for(let a of P)for(let b of P){let z=norm(diff(a,b));if(z>D2)D2=z}let N=P.length,A=P.map(()=>[]);
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(1000n*norm(diff(P[i],P[j]))<=999n*D2){let e=diff(P[i],P[j]);ok((e[1]*e[1]+e[2]*e[2])*1000000n<=norm(e),"physical all near-diameter chords near line");A[i].push(j);A[j].push(i);st.physicalGraphEdges++}
 let seen=new Set(),comps=[];
 for(let i=0;i<N;i++)if(!seen.has(i)){let q=[i];seen.add(i);for(let j=0;j<q.length;j++)for(let w of A[q[j]])if(!seen.has(w)){seen.add(w);q.push(w)}comps.push(q)}
 ok(comps.length===expect&&comps.length<=4,"physical component count");st.metricStocks++;st.physicalComponents+=comps.length;
 for(let C of comps)for(let i of C){let dist=new Map([[i,0]]),q=[i];for(let j=0;j<q.length;j++)for(let w of A[q[j]])if(!dist.has(w)){dist.set(w,dist.get(q[j])+1);q.push(w)}for(let j of C){ok(dist.get(j)<=8,"actual shortest path");st.shortestPathChecks++}}
 let groups=0;
 if(comps.length>=2)for(let i=0;i<comps.length;i++){let C=comps[i],q=P[comps[(i+1)%comps.length][0]],parts=[C.filter(j=>P[j][0]<=q[0]),C.filter(j=>P[j][0]>q[0])].filter(x=>x.length);
 for(let group of parts){groups++;st.thinShellGroups++;for(let a of group)for(let b of group){ok(1000n*norm(diff(P[a],P[b]))<=100n*D2,"actual line-shell group small");st.actualGroupDiamChecks++}}}
 ok((expectGroups===null?groups<=2*expect:groups===expectGroups),"physical shell groups")
}
let M=1000000n;
// Entire line component.
graphTest([[-M,0n,0n],[-M/2n,0n,0n],[0n,0n,0n],[M/2n,0n,0n],[M,0n,0n]],1,0);
let tetra=[[1n,1n,1n],[1n,-1n,-1n],[-1n,1n,-1n],[-1n,-1n,1n]];
for(let k=2;k<=4;k++){let P=[];for(let i=0;i<k;i++)for(let h of [-2n,0n,2n])P.push(vadd(scaleV(tetra[i],M),[h,0n,0n]));graphTest(P,k,null)}
// Two antipodal near-line clusters belong to one connected component; another
// component is perpendicular. Thin spherical shell splits the first into two.
graphTest([[-M-1n,0n,0n],[-M,0n,0n],[M,0n,0n],[M+1n,0n,0n],[0n,3n*M,0n]],2,3);
console.log({complete:true,physical:st});
