
"use strict";
let count={assertions:0,banks:0,physicalTraceComparisons:0,limitSigns:0,positivePhysicalSigns:0,otherGroupExclusions:0,fillerExclusions:0,exactResidualIdentities:0};
const C=128n, L=8n;
const norm=v=>v.reduce((s,x)=>s+x*x,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),scale=(a,k)=>a.map(x=>x*k),sub=(a,b)=>a.map((x,i)=>x-b[i]);
function ck(p){count.assertions++;if(!p)throw Error("failed")}
function strings(radices){let a=[[]];for(let m of radices)a=a.flatMap(h=>Array.from({length:m},(_,i)=>[...h,i]));return a;}
const mkout=(h,radices,mode)=>{let v=[];for(let i=0;i<h.length;i++){let z=h[i],m=radices[i],j=(mode+i+h.slice(i+1).reduce((a,b)=>a+b,0)+v.reduce((a,b)=>a+b,0))%m;v.push(z<j?z:z===j?m-1:z-1);}return v;};
function V(n,d){return {a:d*d-n*n,s:2n*n*d,b:d*d+n*n};}
function power(p,c){return norm(sub(scale(p.P,c.d),scale(c.P,p.d)))-p.d*p.d*c.d*c.d;}
const banks=[{radices:[2,2],mode:1},{radices:[3],mode:2}],offsets=[64n,48n];
let records=[];
for(const b of banks){
 let B=[1];for(let i=0;i<b.radices.length-1;i++)B.push(16*3**(b.radices[i]-1)*B[i]);
 const code=h=>1+h.reduce((a,z,i)=>a+3**z*B[i],0);
 const W=h=>C**BigInt(4*code(h));
 const baseY=(h,o)=>{let exps=h.map((z,i)=>3*3**z*B[i]),m=Math.max(...exps),den=C**BigInt(m),num=den+o*exps.reduce((a,e)=>a+C**BigInt(m-e),0n);return V(num,o*den);};
 let H=strings(b.radices).map(h=>({h,X:W(h),v:mkout(h,b.radices,b.mode)}));
 let bound=H.reduce((m,h)=>Math.max(m,code(h.h)),0);
 for(let shape=0;shape<=1;shape++)for(let qscale of [1,2]){
  const Q=C**BigInt(20*qscale*bound);
  const mk=(X,y)=>({P:[2n*Q*X*y.b,X*X*y.a,X*X*y.s],d:2n*Q*Q*y.b,X,y});
  const stock=offsets.flatMap((o,j)=>H.map(h=>({...h,j,...mk(h.X,baseY(h.v,o))})));
  let qs=0,inside=0;
  for(const ah of H)for(let j=0;j<2;j++)for(const tt of H){
   const S=L*ah.X,s=baseY(tt.h,offsets[j]),t=tt.h;
   let gn=shape?8n*s.b+s.a:2n,gd=shape?4n*s.b:1n;
   const rn=2n*gd*Q*Q+(gn-gd)*S*S,cd=2n*gd*Q*Q*s.b;
   const c={P:[2n*gd*Q*S*s.b,rn*s.a,rn*s.s],d:cd};
   qs++;
   for(const p of stock){
    let want=false;if(p.j===j){let i=p.h.length-1;while(i>=0&&p.h[i]===ah.h[i])i--;if(i>=0&&p.h[i]>ah.h[i]&&p.v.slice(0,i).every((v,t)=>v===tt.h[t]))want=p.v[i]===t[i]||Math.min(p.v[i],t[i])>=p.h[i]}
    const X=p.X,y=p.y,bb=y.b*s.b,dd=y.a*s.a+y.s*s.s;
    const limnum=(gn*S*S-2n*gd*X*S+gd*X*X)*bb-gd*X*X*dd;
    ck(limnum!==0n&&(limnum<0n)===want);count.limitSigns++;
    const phys=power(p,c);ck(phys!==0n&&(phys<0n)===want);count.physicalTraceComparisons++;if(want){inside++;count.positivePhysicalSigns++}if(p.j!==j)count.otherGroupExclusions++;
    // F/q² = L0 + q²/4 |(g-1)S² V(s) - X² V(y)|², exact.
    const den0=gd*bb,errden=gd*gd*bb,errnum=(gn-gd)**2n*S**4n*bb+gd*gd*X**4n*bb-2n*gd*(gn-gd)*X*X*S*S*dd;
    ck(errnum>=0n);
    ck(phys*Q*Q*den0*(4n*Q*Q*errden)===(limnum*(4n*Q*Q*errden)+errnum*den0)*p.d*p.d*c.d*c.d);count.exactResidualIdentities++;
   }
   const fill=mk(-ah.X,s);ck(power(fill,c)>0n);count.fillerExclusions++;
  }
  records.push({radices:b.radices,shape,qscale,queries:qs,sites:stock.length,inside});count.banks++;
 }
}
process.stdout.write(JSON.stringify({count,records})+"\n");
