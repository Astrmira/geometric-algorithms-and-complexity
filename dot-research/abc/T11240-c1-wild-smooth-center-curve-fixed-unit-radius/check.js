
"use strict";
let count={assertions:0,banks:0,squeezes:0,trueUnitCenters:0,strictInputOutputSigns:0,spherePowerIdentityChecks:0,otherGroupExclusions:0,fillerExclusions:0,baselineDeviationIdentities:0,arbitraryTinySqueezes:0,rigidPlacementChecks:0,distinctCenterParameterBanks:0};
const norm=v=>v.reduce((s,x)=>s+x*x,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),scale=(a,k)=>a.map(x=>x*k),sub=(a,b)=>a.map((x,i)=>x-b[i]);
function ck(x,m){count.assertions++;if(!x)throw Error(m);}
const C=128n;
function strings(radices){let a=[[]];for(let m of radices)a=a.flatMap(h=>Array.from({length:m},(_,i)=>[...h,i]));return a;}
const mkout=(h,radices,mode)=>{let v=[];for(let i=0;i<h.length;i++){let z=h[i],m=radices[i],j=(mode+i+h.slice(i+1).reduce((a,b)=>a+b,0)+v.reduce((a,b)=>a+b,0))%m;v.push(z<j?z:z===j?m-1:z-1);}return v;};
function V(n,d){return {a:d*d-n*n,s:2n*n*d,b:d*d+n*n,yn:n,yd:d};}
function site(w,y,E){
 let rd=2n*E**4n*w*w,rn=rd+E*E-1n,d=rd*y.b;
 return {P:[(rd/(E*E*w))*y.b,rn*y.a,rn*y.s],d,w,y};
}
function center(w,y,j){
 let un=100n+BigInt(j),ud=1600n*w,L=ud*ud+un*un,d=L*y.b;
 return {P:[2n*un*ud*y.b,2n*un*un*y.a,2n*un*un*y.s],d,l:2n*un*un*y.b,un,ud,y};
}
function sign(p,c){return norm(sub(scale(p.P,c.d),scale(c.P,p.d)))-p.d*p.d*c.d*c.d;}
function rotate(x,rot){
 // orthogonal rotation around z + a translation to a rational circular anchor,
 // implemented directly in homogeneous integer arithmetic.
 const b=rot.b,a=rot.a,s=rot.s;
 // baseline anchor gamma0=(sin t,1-cos t,0); local e_x=(cos t,sin t,0), e_y=(-sin t,cos t,0)
 return {...x,P:[a*x.P[0]-s*x.P[1]+s*x.d,s*x.P[0]+a*x.P[1]+(b-a)*x.d,b*x.P[2]],d:x.d*b};
}
const banks=[{radices:[2,2],mode:1},{radices:[3],mode:2}],offsets=[64n,48n],es=[1n,2n**8n,2n**40n,2n**120n,2n**256n];
let results=[];
for(let b of banks){
 let B=[1];for(let i=0;i<b.radices.length-1;i++)B.push(16*3**(b.radices[i]-1)*B[i]);
 const W=h=>C**BigInt(4*(1+h.reduce((a,z,i)=>a+3**z*B[i],0)));
 const baseY=(h,g)=>{let exps=h.map((z,i)=>3*3**z*B[i]),m=Math.max(...exps),den=C**BigInt(m),num=den+g*exps.reduce((a,e)=>a+C**BigInt(m-e),0n);return [num,g*den];};
 const scaledY=(h,g,E)=>{let [n,d]=baseY(h,g);return V(n,d*E);};
 let H=strings(b.radices).map(h=>({h,w:W(h),v:mkout(h,b.radices,b.mode)}));
 for(let E of es){
   let stock=offsets.flatMap((g,j)=>H.map(h=>({...h,j,...site(h.w,scaledY(h.v,g,E),E)})));
   let seenParams=[],qs=0,inside=0;count.squeezes++;
   if(E>=2n**120n)count.arbitraryTinySqueezes++;
   for(let ah of H){let jidx=0;for(let g=0;g<2;g++)for(let tt of H){
     let t=tt.h,s=scaledY(t,offsets[g],E),c=center(ah.w,s,jidx++),qidx=qs++;
     ck(norm(c.P)===2n*c.l*c.d&&norm(c.P)<c.d*c.d,"exact unit sphere common interior center");count.trueUnitCenters++;
     // A is rational and remains inside the desired open relative interval.
     ck(10n*c.P[0]*ah.w>c.d&&6n*c.P[0]*ah.w<c.d,"actual distinct A in allowed comparison interval");
     ck(!seenParams.some(a=>a[0]*c.d===c.P[0]*a[1]),"every query has its distinct A");
     seenParams.push([c.P[0],c.d]);
     let dsq=(c.P[1]-c.l)**2n+c.P[2]**2n;
     // |d|^2=lambda^2*4(eps*s0)^2/(1+(eps*s0)^2)
     ck(dsq*(s.yd*s.yd+s.yn*s.yn)===4n*c.l*c.l*s.yn*s.yn,"true circular baseline deviation identity");count.baselineDeviationIdentities++;
     const rot=V(1n,17n);
     for(let p of stock){
       let actual=sign(p,c),want=false;
       if(p.j===g){let i=p.h.length-1;while(i>=0&&p.h[i]===ah.h[i])i--;if(i>=0&&p.h[i]>ah.h[i]&&p.v.slice(0,i).every((x,j)=>x===t[j]))want=p.v[i]===t[i]||Math.min(p.v[i],t[i])>=p.h[i];}
       ck(actual!==0n&&(actual<0n)===want,"all finite bank signs remain strict after squeeze");count.strictInputOutputSigns++;
       if(want)inside++;if(p.j!==g)count.otherGroupExclusions++;
       // Exact independent five-term expression after division by beta.
       let w=p.w,BB=p.y.b*s.b,Dnum=p.y.a*s.a+p.y.s*s.s;
       let common=4n*E**6n*w**4n*c.d*BB;
       let rhs=common/(w*w)-2n*c.P[0]*(common/(c.d*w))
           +(E*E-1n)**2n*(common/(4n*E**6n*w**4n))
           +2n*c.l*E*E*(BB-Dnum)*(common/(c.d*BB))
           -c.l*(E*E-1n)*Dnum*(common/(c.d*E*E*w*w*BB));
       ck(actual*E*E*common===rhs*p.d*p.d*c.d*c.d,"full squeezed physical unit power identity");count.spherePowerIdentityChecks++;
       if(qidx<2){let pr=rotate(p,rot),cr=rotate(c,rot);ck(sign(pr,cr)===actual*rot.b**4n,"rigid placement exact power");count.rigidPlacementChecks++;}
     }
     let filler=site(ah.w,scaledY(t,offsets[g],E),E);filler.P[0]=-filler.P[0];ck(sign(filler,c)>0n,"physical filler outside all balls");count.fillerExclusions++;
   }}
   count.distinctCenterParameterBanks++;
   results.push({radices:b.radices,epsilonDyadicDenominator:E.toString(),sites:stock.length,distinctQueries:qs,positiveSigns:inside});
 }
 count.banks++;
}
console.log(JSON.stringify({scope:"exact rational unit-ball physical trace replay including epsilon=2^-256, baseline node deviation and rigid placement",counter:count,results},null,2)+"\n");
