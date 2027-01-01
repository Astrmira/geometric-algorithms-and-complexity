
"use strict";
let count={assertions:0,banks:0,referenceStrictSigns:0,actualFlatSignsCertified:0,physicalPowerIdentities:0,otherGroupExclusions:0,fillerExclusions:0,maxDenominatorBits:0,minExponentialHeadroom:null};
const L=8n,norm=v=>v.reduce((s,x)=>s+x*x,0n),scale=(a,k)=>a.map(x=>x*k),sub=(a,b)=>a.map((x,i)=>x-b[i]);
const ck=p=>{count.assertions++;if(!p)throw Error("failed")};
function strings(radices){let a=[[]];for(let m of radices)a=a.flatMap(h=>Array.from({length:m},(_,i)=>[...h,i]));return a;}
const mkout=(h,radices,mode)=>{let v=[];for(let i=0;i<h.length;i++){let z=h[i],m=radices[i],j=(mode+i+h.slice(i+1).reduce((a,b)=>a+b,0)+v.reduce((a,b)=>a+b,0))%m;v.push(z<j?z:z===j?m-1:z-1);}return v;};
function V(n,d){return {a:d*d-n*n,s:2n*n*d,b:d*d+n*n,n,d};}
function power(p,c){return norm(sub(scale(p.P,c.d),scale(c.P,p.d)))-p.d*p.d*c.d*c.d;}
const banks=[{radices:[2,2],mode:1},{radices:[3],mode:2}],offsets=[64n,48n];
let records=[];
for(const M of [1024n,2048n])for(const b of banks){
 const C=M**4n;let B=[1];for(let i=0;i<b.radices.length-1;i++)B.push(16*3**(b.radices[i]-1)*B[i]);
 const code=h=>1+h.reduce((a,z,i)=>a+3**z*B[i],0),W=h=>C**BigInt(4*code(h));
 const yV=(h,o)=>{let exps=h.map((z,i)=>3*3**z*B[i]),m=Math.max(...exps),den=C**BigInt(m),num=den+o*exps.reduce((a,e)=>a+C**BigInt(m-e),0n);ck(8n*num<=o*den);return V(num,o*den*M);};
 let H=strings(b.radices).map(h=>({h,X:W(h),v:mkout(h,b.radices,b.mode)}));
 const Q=C**BigInt(20*H.reduce((m,h)=>Math.max(m,code(h.h)),0));
 const stock=offsets.flatMap((o,j)=>H.map(h=>({...h,j,y:yV(h.v,o)})));
 let inside=0,queries=0;
 function certify(X,y,S,s,want,independent){
  ck(2n*(X<0n?-X:X)<=Q&&S<=Q); // ideal physical data norm<1, center norm<2
  ck(2n*s.n*M<=s.d); // angular |phi|<=2|epsilon*s0|<=1/M
  const bb=y.b*s.b,dd=y.a*s.a+y.s*s.s;
  const lim=(S*S-2n*S*X+X*X)*bb-X*X*dd;
  ck(lim!==0n&&(lim<0n)===want);
  const num=4n*Q*Q*lim+X**4n*bb,den=4n*Q**4n*bb;
  ck(num!==0n&&(num<0n)===want);count.referenceStrictSigns++;
  // Since e>2, flat power error < 7*2^(-M^2), and nonzero ideal rational margin >=1/den.
  const bits=den.toString(2).length,headroom=M*M-BigInt(bits);
  ck(headroom>4n);count.actualFlatSignsCertified++;count.maxDenominatorBits=Math.max(count.maxDenominatorBits,bits);
  if(count.minExponentialHeadroom===null||headroom<BigInt(count.minExponentialHeadroom))count.minExponentialHeadroom=headroom.toString();
  if(independent){
   const p={P:[2n*Q*X*y.b,X*X*y.a,X*X*y.s],d:2n*Q*Q*y.b};
   const c={P:[S*s.b,Q*s.a,Q*s.s],d:Q*s.b};
   ck(power(p,c)*den===num*p.d*p.d*c.d*c.d);count.physicalPowerIdentities++;
  }
 }
 for(const ah of H)for(let j=0;j<2;j++)for(const tt of H){const S=L*ah.X,s=yV(tt.h,offsets[j]);queries++;
  for(let ii=0;ii<stock.length;ii++){const p=stock[ii],t=tt.h;let want=false;
   if(p.j===j){let i=p.h.length-1;while(i>=0&&p.h[i]===ah.h[i])i--;if(i>=0&&p.h[i]>ah.h[i]&&p.v.slice(0,i).every((v,k)=>v===t[k]))want=p.v[i]===t[i]||Math.min(p.v[i],t[i])>=p.h[i]}
   certify(p.X,p.y,S,s,want,queries<=1&&ii<2);if(want)inside++;if(p.j!==j)count.otherGroupExclusions++;
  }
  certify(-ah.X,s,S,s,false,false);count.fillerExclusions++;
 }
 records.push({M:M.toString(),radices:b.radices,queries,sites:stock.length,inside});count.banks++;
}
process.stdout.write(JSON.stringify({scope:"ideal rational true ball plus certified actual flat tame perturbation via strict power error < rational margin",count,records})+"\n");
