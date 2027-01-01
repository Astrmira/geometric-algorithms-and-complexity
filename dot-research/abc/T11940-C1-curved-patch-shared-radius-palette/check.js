"use strict";
const C=128n;
const sq=x=>x*x;
let counts={assertions:0,banks:0,queries:0,actualPhysicalSphereChecks:0,sharedRadiusChecks:0,positiveRadiusChecks:0,strictSwitchTraces:0,crossGroupExclusion:0,positivePowerSquareComparisons:0,uniqueRadii:0};
function ck(x,label){counts.assertions++;if(!x)throw Error(label)}
const V=(n,d)=>({a:d*d-n*n,b:2n*n*d,D:d*d+n*n});
function strings(radices){let a=[[]];for(let m of radices)a=a.flatMap(h=>Array.from({length:m},(_,i)=>[...h,i]));return a;}
function mkout(h,radices,mode){let v=[];for(let i=0;i<h.length;i++){let z=h[i],m=radices[i],j=(mode+i+h.slice(i+1).reduce((a,b)=>a+b,0)+v.reduce((a,b)=>a+b,0))%m;v.push(z<j?z:z===j?m-1:z-1);}return v;}
function want(h,out,a,t){let i=h.length-1;while(i>=0&&h[i]===a[i])--i;if(i<0||h[i]<a[i]||!out.slice(0,i).every((o,j)=>o===t[j]))return false;return out[i]===t[i]||Math.min(out[i],t[i])>=h[i];}
for(let cfg of [{radices:[2,2],mode:1,groups:3},{radices:[3],mode:2,groups:7},{radices:[2,3],mode:3,groups:2}])
for(let [dn,dd] of [[1n,2n],[2n,1n]]){
  const sig=dn<dd?1n:-1n;
  let radices=cfg.radices,B=[1];for(let i=0;i<radices.length-1;i++)B.push(16*3**(radices[i]-1)*B[i]);
  const W=h=>C**BigInt(4*(1+h.reduce((a,z,i)=>a+3**z*B[i],0)));
  // circle t=1/8+g/(32q)+T(h), exact rational
  const groupV=(g,h)=>{const e=h.map((z,i)=>3*3**z*B[i]),m=Math.max(...e),d=C**BigInt(m),n=e.reduce((a,z)=>a+C**BigInt(m-z),0n),Q=BigInt(cfg.groups),G=BigInt(g);return V((4n*Q+G)*d+32n*Q*n,32n*Q*d);};
  const H=strings(radices).map(h=>({h,W:W(h),out:mkout(h,radices,cfg.mode)}));
  const radii=new Set;
  const sites=Array.from({length:cfg.groups},(_,g)=>H.map(h=>({g,...h,v:groupV(g,h.out)}))).flat();
  for(let a of H){
    // desired r²=d²+sig/(256 W_a²)
    const offsetDen=256n*a.W*a.W, rnum=dn*dn*offsetDen+sig*dd*dd,rden=dd*dd*offsetDen;
    ck(rnum>0n,"positive radius");counts.positiveRadiusChecks++;
    // W unique; offset strictly monotone
    ck(!radii.has(offsetDen),"distinct radii per start");radii.add(offsetDen);counts.uniqueRadii++;
    for(let g=0;g<cfg.groups;g++)for(const t of H){
      const v=groupV(g,t.h);
      // center [sqrt(z), lambda*v0, lambda*v1] sphere centered at [0,1,0].
      // lambda=offset/[2(cos(theta)-d)]
      let ln=sig*dd*v.D, ld=2n*offsetDen*(v.a*dd-dn*v.D);
      if(ld<0n){ld=-ld;ln=-ln}
      const zn=2n*ln*v.a*ld-ln*ln*v.D,zd=v.D*ld*ld;
      ck(ln>0n&&zn>0n,"actual real coordinates");
      ck(v.a*v.a+v.b*v.b===v.D*v.D,"unit circle");
      ck(zn*v.D+sq(ln*v.a-ld*v.D)+sq(ln*v.b)===sq(ld*v.D),"true center sphere");counts.actualPhysicalSphereChecks++;
      // r²-d²=z+lambda²-2*d*lambda
      ck((zn*dd+ln*ln*v.D*dd-2n*dn*ln*v.D*ld)*offsetDen===sig*zd*dd,"EXACT shared radius");counts.sharedRadiusChecks++;
      ck(16n*zn*a.W*a.W<zd,"outside start scale");counts.queries++;
      for(let p of sites){
        let bb=v.D*p.v.D,Ddot=bb-v.a*p.v.a-v.b*p.v.b;
        ck(Ddot>=0n,"nonnegative angular difference");
        // actual power = rest - 2*sqrt(z)/W_h
        const rn=dd*ld*bb+2n*dn*ln*Ddot*p.W*p.W,rd=p.W*p.W*dd*ld*bb;
        ck(rn>0n,"positive nonsqrt term");
        const comp=rn*rn*p.W*p.W*zd-4n*zn*rd*rd;
        ck(comp!==0n,"strict actual power");counts.positivePowerSquareComparisons++;
        ck((comp<0n)===(g===p.g&&want(p.h,p.out,a.h,t.h)),"exact switch and cross-group isolation");counts.strictSwitchTraces++;
        if(g!==p.g)counts.crossGroupExclusion++;
      }
    }
  }
  ck(radii.size===H.length,"palette cardinality");
  counts.banks++;
}
process.stdout.write(JSON.stringify(counts)+"\n");