
"use strict";
let count={assertions:0,banks:0,trueAnalyticCenters:0,focalCurvatureSigns:0,MeridionalNonfocalChecks:0,physicalRectangleLabels:0,actualUnitSphereSigns:0,oldCylinderSigns:0,limitPowerCertificates:0,exactPerturbationIdentity:0};
const abs=x=>x<0n?-x:x,norm=v=>v.reduce((a,x)=>a+x*x,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sc=(v,c)=>v.map(x=>x*c),sub=(a,b)=>a.map((x,i)=>x-b[i]);
function ck(x,m){count.assertions++;if(!x)throw Error(m);}
function cmul(a,b){return {V:[a.V[0]*b.V[0]-a.V[1]*b.V[1],a.V[0]*b.V[1]+a.V[1]*b.V[0]],d:a.d*b.d};}
function angular(t,l,K){
 let v={V:[1n,0n],d:1n};for(let j=1;j<=l;j++)if(t&(1<<(l-j))){let u=K*8n**BigInt(j);v=cmul(v,{V:[u*u-1n,2n*u],d:u*u+1n});}return v;
}
function power(p,c){return norm(sub(sc(p.P,c.d),sc(c.P,p.d)))-p.d*p.d*c.d*c.d;}
const rows=[];
for(let depth of [2,3]){
 let N=1<<depth,K=16n,D=K*8n**BigInt(depth),B=4096n*D*D,Q=10n**6n*B**BigInt(5*(depth+1)),Vs=Array.from({length:N},(_,i)=>angular(i,depth,K));
 const code=s=>{let x=0n;for(let i=depth-1;i>=0;i--)x=x*B+BigInt((s>>i)&1);return x;};
 const shift=code(N-1)/2n;
 let sites=[];
 for(let i=0;i<=depth;i++)for(let u=0;u<N;u+=1<<i)for(let w=0;w<N;w+=1<<(depth-i)){
   // X=code(u)-shift + theta*(1-h²/4), theta=B^i/16, h=1/(K8^i).
   let H=K*8n**BigInt(i),Th=B**BigInt(i),Xd=64n*H*H,Xn=(code(u)-shift)*Xd+Th*(4n*H*H-1n),tn=Th*Th,td=256n,W=Vs[w],den=Q*Q*Xd*2n*td*W.d,
       P=[Q*Xn*2n*td*W.d,tn*Xd*W.V[0],tn*Xd*W.V[1]];
   sites.push({i,u,w,Xn,Xd,tn,td,W,P,d:den});
 }
 for(let order of [3,4]){
   let kexp=BigInt(order),pos=0,errBound=100000;
   for(let s=0;s<N;s++)for(let t=0;t<N;t++){
      let S=code(s)-shift,V=Vs[t],Rn=Q**kexp+S**kexp,Dc=Q**kexp*V.d,C={P:[S*Q**(kexp-1n)*V.d,Rn*V.V[0],Rn*V.V[1]],d:Dc},
          old={P:[S*V.d,Q*V.V[0],Q*V.V[1]],d:Q*V.d};
      ck(C.P[1]**2n+C.P[2]**2n===Rn*Rn*V.d*V.d,"actual analytic revolution center");count.trueAnalyticCenters++;
      let G=Q**(2n*kexp-2n)+kexp*kexp*S**(2n*kexp-2n),AN=Rn*Rn*G,AD=Q**(4n*kexp-2n);
      ck(S===0n?AN===AD:order===3?((AN-AD>0n)===(S>0n))&&AN!==AD:AN>AD,"angular curvature exactly focal only at x=0");count.focalCurvatureSigns++;
      ck(kexp*kexp*(kexp-1n)**2n*S**(2n*kexp-4n)*Q**(4n*kexp-2n)<G**3n,"strict meridian curvature away from ±1");count.MeridionalNonfocalChecks++;
      for(let p of sites){
        let want=s>=p.u&&s<p.u+(1<<p.i)&&t>=p.w&&t<p.w+(1<<(depth-p.i)),Pnew=power(p,C),Pold=power(p,old);
        ck(Pnew!==0n&&(Pnew<0n)===want,"actual fixed unit ball on analytic focal-circle surface");count.actualUnitSphereSigns++;
        ck(Pold!==0n&&(Pold<0n)===want,"actual cylinder signs");count.oldCylinderSigns++;
        let Wdot=dot(p.W.V,V.V),limn=(S*p.Xd-p.Xn)**2n*p.td*p.W.d*V.d-p.tn*Wdot*p.Xd*p.Xd,
            limd=p.Xd*p.Xd*p.td*p.W.d*V.d;
        ck(limn!==0n&&(limn<0n)===want,"strict cylinder true limit sign");
        let err=abs(Pnew*Q*Q*limd-limn*p.d*p.d*Dc*Dc),eden=abs(limn)*p.d*p.d*Dc*Dc;
        ck(4n*err<eden,"strict physical power error below quarter physical limit");count.limitPowerCertificates++;
        if(err){let b=eden.toString(2).length-err.toString(2).length;if((err<<BigInt(b))>=eden)b--;errBound=Math.min(errBound,b);}
        let common=Q**(2n*kexp+2n)*p.td*p.W.d*V.d,
          rhs=2n*S**kexp*Q**(kexp+2n)*p.td*p.W.d*V.d
             +S**(2n*kexp)*Q*Q*p.td*p.W.d*V.d - S**kexp*Q**kexp*p.tn*Wdot;
        ck((Pnew*old.d*old.d-Pold*Dc*Dc)*common===rhs*p.d*p.d*Dc*Dc*old.d*old.d,"actual perturbation power exact identity");
        count.exactPerturbationIdentity++;if(want)pos++;
      }
   }
   count.banks++;count.physicalRectangleLabels+=sites.length;
   rows.push({depth,radialPerturbationPower:order,dataLabels:sites.length,gridCenters:N*N,positiveActualTraceSigns:pos,relativeErrorBelow2ToMinus:errBound});
 }
}
console.log(JSON.stringify({scope:"actual rational analytic center surfaces of revolution, true fixed unit balls, strict curvature/focal checks and powers",counter:count,rows},null,2)+"\n");
