"use strict";
function ck(v,m){if(!v)throw Error(m)}
const Cbits=8,Cbase=1n<<BigInt(Cbits),RATIO=64n;
class S{
 constructor(entries=[]){this.M=new Map();for(let [e,c] of entries){c=BigInt(c);if(c)this.M.set(e,(this.M.get(e)||0n)+c)}for(let [e,c] of this.M)if(!c)this.M.delete(e)}
 add(v){v=as(v);return new S([...this.M,...v.M])}
 neg(){return new S([...this.M].map(([e,c])=>[e,-c]))}
 sub(v){return this.add(as(v).neg())}
 mul(v){v=as(v);let a=[];for(let [e,c] of this.M)for(let [f,d] of v.M)a.push([e+f,c*d]);return new S(a)}
 sq(){return this.mul(this)}
 sign(){if(!this.M.size)return 0;let a=[...this.M].sort((p,q)=>q[0]-p[0]),z=a[0][1],last=a[0][0],tail=a.slice(1).reduce((t,v)=>t+(v[1]<0n?-v[1]:v[1]),0n);for(let i=1;i<a.length;i++){let [e,c]=a[i],gap=Cbits*(last-e);if(z&&gap>tail.toString(2).length)return z<0n?-1:1;let zz=z<<BigInt(gap);if(zz>tail||zz< -tail)return zz<0n?-1:1;z=zz+c;last=e;tail-=c<0n?-c:c}return z<0n?-1:z>0n?1:0}
 eq(v){return this.sub(v).sign()===0}
}
const as=v=>v instanceof S?v:new S([[0,v]]),mon=e=>new S([[e,1n]]);
function words(rad){let L=[[]];for(let m of rad)L=L.flatMap(a=>Array.from({length:m},(_,i)=>[...a,i]));return L}
let C={literal:0,trace:0,triangle:0,strict:0,hit:0,rootHits:0,farHits:0,exponentGap:0,lacunarGap:0,singleOrientation:0,polylogPerm:0,regimeChecks:0};
function make(rad,types,name){let W=words(rad),B=[1];for(let i=1;i<rad.length;i++)B.push(16*3**(rad[i-1]-1)*B[i-1]);
 let H=w=>1+w.reduce((a,z,i)=>a+3**z*B[i],0);
 let out=w=>{let v=[];for(let i=0;i<rad.length;i++){let m=rad[i],k=[...w.slice(i+1),...v].reduce((a,z,j)=>a+(j+2)*z,0);if(types[i]==='P'){let shift=k%m;v.push((w[i]+shift)%m)}else if(types[i]==='S'){let j=k%m,z=w[i];v.push(z===j?m-1:z>j?z-1:z)}else v.push(w[i])}return v};
 let T=v=>new S(v.map((z,i)=>types[i]==='P'?[-B[i],BigInt(z)]:[-3*3**z*B[i],1n]));
 let P=W.map(w=>({w,h:H(w),v:out(w),x:mon(-4*H(w))}));for(let p of P)p.y=T(p.v);
 let sorted=P.map(p=>p.h).sort((a,b)=>a-b);for(let i=1;i<sorted.length;i++){ck(sorted[i]>sorted[i-1],'unique H');C.lacunarGap++}
 let outputs=new Set(P.map(p=>p.v.join(',')));ck(outputs.size===W.length,'permutation');
 let n=P.length,maskSet=new Set(),edges=[],minExp=1e9,maxH=0,localHit=0,localFar=0,localRoot=0,localMiss=0,localTrace=0;
 for(let a of W)for(let t of W){let ha=H(a),wa=mon(-4*ha),s=T(t),s2=s.sq(),Ds=as(1).add(s2),Da=as(256).add(wa.sq()),A0=wa.mul(32),rho0=wa.sq().mul(2),mask=0n;
  for(let [idx,p] of P.entries()){let {w,h,v,x,y}=p,Dy=as(1).add(y.sq()),Y2=y.sq(),diff=y.sub(s),delta=h-ha;
   let F=x.sq().mul(Da).sub(wa.mul(x).mul(64)).mul(Dy).mul(Ds),G=wa.sq().mul(diff.sq()).mul(8),power=F.add(G);
   // exact all-site reduced power, plus independent literal-coordinate samples for larger word banks
   if(n<=6||(localTrace%53===0)){
    let qDen=Da.mul(Dy).mul(Ds),dx=x.mul(Da).sub(A0).mul(Dy).mul(Ds),
      dy=as(1).sub(Y2).mul(Da).mul(Ds).sub(rho0.mul(as(1).sub(s2)).mul(Dy)),
      dz=y.mul(2).mul(Da).mul(Ds).sub(rho0.mul(s.mul(2)).mul(Dy));
    let literal=dx.sq().add(dy.sq()).add(dz.sq()).sub(qDen.sq());
    ck(literal.eq(power.mul(qDen)),'literal Euclidean clearing');C.literal++;
   }
   let tr=power.sign()<0;ck(power.sign()!==0,'strict');C.strict++;
   let i=-1;for(let m=0;m<w.length;m++)if(w[m]!==a[m])i=m;
   let j=-1;for(let m=0;m<v.length;m++)if(v[m]!==t[m]){j=m;break}
   let predicted=false;if(i>=0&&w[i]>a[i]){if(j<0||j>i)predicted=true;else if(j===i&&types[i]!=='P')predicted=Math.min(v[i],t[i])>=w[i]}
   ck(tr===predicted,'abstract path trace');C.trace++;localTrace++;
   let triangle=delta>0&&diff.sq().sub(mon(-4*delta)).sign()<0;ck(tr===triangle,'right triangle union exact');C.triangle++;
   let uBound=mon(-2*delta);let left=delta>0&&diff.sign()<=0&&diff.neg().sub(uBound).sign()<0,right=delta>0&&diff.sign()>0&&diff.sub(uBound).sign()<0;ck(tr===(left||right),'axis-leg right triangle split');C.singleOrientation++;
   if(tr){mask|=1n<<BigInt(idx);C.hit++;localHit++;if(diff.sign()===0){C.rootHits++;localRoot++}else{ck(F.sign()<0&&G.sign()>0&&F.neg().sub(G.mul(RATIO)).sign()>0,'all nonroot hits far q>64');C.farHits++;localFar++;if(j>=0&&types[j]!=='P'){let E=3**Math.min(v[j],t[j])*B[j],gap=3*E-2*delta;ck(gap>=1,'integer exponent gap');minExp=Math.min(minExp,gap);C.exponentGap++}else C.polylogPerm++;
    }
   }else localMiss++;
   maxH=Math.max(maxH,h);if(delta<=0)ck(F.sign()>0&&G.sign()>=0,'outside prefix');
   if(tr&&diff.sign()!==0){let aDom=wa.mul(x).mul(64).mul(Dy).mul(Ds);ck(aDom.sub(G.mul(RATIO)).sign()>0,'actual far dominant linear term');C.regimeChecks++}
  }
  if(mask){maskSet.add(mask.toString());edges.push(mask)}
 }
 let unique=[...maskSet].map(BigInt),tau={};function pop(m){let n=0;while(m){n++;m&=m-1n}return n}
 for(let r=1;r<=(n<=10?Math.min(n,7):0);r++){let E=unique.filter(m=>pop(m)>=r);let best=n;if(!E.length)best=0;else{for(let s=0;s<1<<n;s++){let k=pop(BigInt(s));if(k>=best)continue;if(E.every(m=>m&BigInt(s)))best=k}}tau[r]=best}
 return {name,rad,types,n,queries:n*n,traces:unique.length,traceChecks:localTrace,hits:localHit,far:localFar,root:localRoot,miss:localMiss,minPositiveExponentGap:minExp===1e9?null:minExp,maxH,tau}
}
let stocks=[make([2,2],['I','S'],'minimal d2 binary'),make([2,2,2],['S','I','S'],'binary depth3'),make([3,2],['P','I'],'early permutation-digit control'),make([2,3],['I','P'],'late permutation-digit control'),make([3,3],['S','S'],'ternary d2'),make([2,2,2,2],['P','I','I','I'],'four-digit mini round')];
let result={checks:C,stocks};ck(C.farHits>0&&C.rootHits>0&&C.exponentGap>0&&C.polylogPerm>0,'nonvacuous every type');if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
