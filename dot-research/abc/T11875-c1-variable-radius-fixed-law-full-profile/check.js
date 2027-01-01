
"use strict";
let assertions=0,banks=0,traceChecks=0,exposureChecks=0,crossParentExclusions=0,centerSphereChecks=0,identityChecks=0;const ck=p=>{assertions++;if(!p)throw Error("failed")}, C=128n;
const norm=v=>v.reduce((s,x)=>s+x*x,0n),scale=(v,k)=>v.map(x=>x*k),sub=(a,b)=>a.map((x,i)=>x-b[i]);
const sqdist=(p,c)=>norm(sub(scale(p.P,c.d),scale(c.P,p.d)));
const V=(n,d)=>({a:d*d-n*n,s:2n*d*n,b:d*d+n*n});
function strings(radices){let a=[[]];for(let m of radices)a=a.flatMap(h=>Array.from({length:m},(_,i)=>[...h,i]));return a;}
const mkout=(h,radices,mode)=>{let v=[];for(let i=0;i<h.length;i++){let z=h[i],m=radices[i],j=(mode+i+h.slice(i+1).reduce((a,b)=>a+b,0)+v.reduce((a,b)=>a+b,0))%m;v.push(z<j?z:z===j?m-1:z-1);}return v;};
function center(D,v){const den=v.b*v.b*(D*D+1n),P=[2n*v.a*D*v.b,2n*v.a*v.a,2n*v.a*v.s],L=2n*v.a*v.b;
 ck(norm([P[0],P[1]-den,P[2]])===den*den);centerSphereChecks++;return {P,d:den,L,v}}
const transform=(p,id)=>id?{...p,P:[p.P[0],2n*p.d-p.P[1],p.P[2]]}:p;
const bank=[{radices:[2,2],mode:1},{radices:[3],mode:2}];
for(const b of bank){
 let B=[1];for(let i=0;i<b.radices.length-1;i++)B.push(16*3**(b.radices[i]-1)*B[i]);
 const W=h=>C**BigInt(4*(1+h.reduce((a,z,i)=>a+3**z*B[i],0)));
 const yV=h=>{let exps=h.map((z,i)=>3*3**z*B[i]),m=Math.max(...exps),den=C**BigInt(m),num=exps.reduce((a,e)=>a+C**BigInt(m-e),0n);return V(den+4n*num,4n*den);};
 let H=strings(b.radices).map(h=>({h,W:W(h),out:mkout(h,b.radices,b.mode)}));
 let states=[];
 for(let id=0;id<2;id++){
  let sites=H.map(h=>{const v=yV(h.out),D=h.W,c=center(D,v),local={P:[8n*v.a*D,v.a*(D*D+1n),v.s*(D*D+1n)],d:4n*v.b*(D*D+1n)},p=transform(local,id);return {...h,v,c,local,p,id}});
  states.push(sites);
 }
 for(let id=0;id<2;id++)for(const h of states[id]){
 const c=h.c,global=transform(c,id),self=sqdist(h.p,global);ck(self>0n);
 ck(norm([global.P[0],global.P[1]-global.d,global.P[2]])===global.d*global.d);centerSphereChecks++;
 for(let j=0;j<2;j++)for(const p of states[j])if(h!==p){
 const diff=sqdist(p.p,global)*h.p.d*h.p.d-self*p.p.d*p.p.d;ck(diff>0n);exposureChecks++;
 if(id===j){
 const bb=p.v.b*h.v.b,dd=p.v.a*h.v.a+p.v.s*h.v.s;
 const wx=p.local.P[0]*h.local.d-h.local.P[0]*p.local.d;
 // Multiply distance diff, denominator p.d² h.d² c.d², by 2*bb.
 const rhs=2n*bb*wx*wx*c.d*c.d+c.L*(bb-dd)*p.p.d*p.p.d*h.p.d*h.p.d*c.d;
 ck(diff*2n*bb===rhs);identityChecks++;
 }else crossParentExclusions++;
 }
 }
 for(let id=0;id<2;id++)for(const ah of states[id])for(const tt of H){
  const v=yV(tt.h),q=center(8n*ah.W,v),global=transform(q,id);
  const rnum=q.d*q.d+16n*norm(q.P)-8n*q.L*q.d;ck(rnum>0n);
  for(let j=0;j<2;j++)for(const p of states[j]){
   const actual=16n*sqdist(p.p,global)-rnum*p.p.d*p.p.d;
   let want=false;if(id===j){let i=p.h.length-1;while(i>=0&&p.h[i]===ah.h[i])i--;if(i>=0&&p.h[i]>ah.h[i]&&p.out.slice(0,i).every((v,k)=>v===tt.h[k]))want=p.out[i]===tt.h[i]||Math.min(p.out[i],tt.h[i])>=p.h[i];}
   ck(actual!==0n&&(actual<0n)===want);traceChecks++;
   if(id===j){const bb=p.v.b*v.b,dd=p.v.a*v.a+p.v.s*v.s,w=p.local.P[0];
    const exact=bb*(16n*w*w*q.d*q.d-32n*w*q.P[0]*p.p.d*q.d)+8n*q.L*q.d*p.p.d*p.p.d*(bb-dd);
    ck(actual*bb===exact);identityChecks++;
   }else crossParentExclusions++;
  }
 }
 banks++;
}
process.stdout.write(JSON.stringify({assertions,banks,traceChecks,exposureChecks,crossParentExclusions,centerSphereChecks,identityChecks})+"\n");
