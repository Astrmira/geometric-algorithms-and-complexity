// Independent exact physical and rank controls for packet 256.
// Run as node check.js (BigInt rational comparisons; no third-party dependencies).
let state=123456789, assertions=0;
const rnd=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n};
const ok=(x,msg)=>{assertions++;if(!x)throw Error(msg)};
const rat=(n,d=1n)=>[BigInt(n),BigInt(d)];
const cmp=(a,b)=>{let q=a[0]*b[1]-b[0]*a[1];return q<0n?-1:q>0n?1:0};
const add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
const sub=(a,b)=>[a[0]*b[1]-b[0]*a[1],a[1]*b[1]];
const scale=(a,m,n=1n)=>[a[0]*BigInt(m),a[1]*BigInt(n)];
const circle=(p,q)=>{p=BigInt(p);q=BigInt(q);return [q*q-p*p,2n*p*q,q*q+p*p]};
const score=(u,w)=>[u[0]*w[0]+u[1]*w[1],u[2]];
const chord=(u,v)=>[2n*(u[2]*v[2]-u[0]*v[0]-u[1]*v[1]),u[2]*v[2]];
const sq=x=>x*x;
const pop=(x)=>x.reduce((a,b)=>a+Number(b),0);
function doubling(U){
 let d=1;
 for(const a of U){
   const ds=U.map(b=>chord(a,b));
   for(const s of ds){
      if(s[0]===0n)continue;
      const num=ds.filter(t=>cmp(t,s)<=0).length;
      const den=ds.filter(t=>cmp(scale(t,4),s)<=0).length;
      d=Math.max(d,Math.ceil(num/den));
   }
 }
 return d;
}
function cyclicContiguous(flag){
 if(pop(flag)===0||pop(flag)===flag.length)return true;
 let n=0;
 for(let j=0;j<flag.length;j++)if(flag[j]&&!flag[(j+flag.length-1)%flag.length])n++;
 return n===1;
}
function cart(a,b){
 const h=[3n*a[0]*b[2],3n*a[1]*b[2],4n*b[0]*a[2],4n*b[1]*a[2]];
 const d=5n*a[2]*b[2];ok(h.reduce((s,x)=>s+x*x,0n)===d*d,"S3 sphere");
 const pd=d-h[3];ok(pd>0n,"pole avoided");
 return [h[0],h[1],h[2],pd];
}
function branches(U,w){
 let q=U.map(u=>score(u,w));
 const masks=(w[0]===0n&&w[1]===0n)?[U.map(()=>true)]:
 [-1n,1n].map(sign=>U.map(u=>sign*(w[0]*u[1]-w[1]*u[0])>=0n));
 return masks.map(mask=>{
   let a=-1;
   for(let j=0;j<U.length;j++)if(mask[j]&&(a<0||cmp(q[j],q[a])>0))a=j;
   return {mask,a,s:a<0?null:q[a],q,constant:w[0]===0n&&w[1]===0n};
 }).filter(x=>x.a>=0);
}
function rectangle(U,B,T,D){
 if(B.constant)return {O:U.map(()=>true),I:U.map(()=>true),r:rat(4)};
 let r=rat(0n);
 const d=U.map(u=>chord(U[B.a],u));
 for(let j=0;j<U.length;j++)if(B.mask[j]&&cmp(sub(B.s,B.q[j]),T)<=0&&cmp(d[j],r)>0)r=d[j];
 let O=d.map(x=>cmp(x,r)<=0),I=d.map(x=>cmp(scale(x,256),r)<=0);
 ok(cyclicContiguous(O)&&cyclicContiguous(I),"metric arcs cyclic");
 ok(pop(I)*D**4>=pop(O),"four doublings");
 for(let j=0;j<U.length;j++){
   if(I[j]){ok(O[j],"inner outer");ok(cmp(scale(sub(B.s,B.q[j]),4),T)<=0,"exact inner cost");}
 }
 return {O,I,r};
}
const U0=Array.from({length:15},(_,j)=>circle(j-7,4)).concat([circle(1,0)]);
const U1=Array.from({length:16},(_,j)=>{
 let u=0;for(let i=3;i>=0;i--)u=8*u+((j>>>i)&1);
 return circle(2*u-585,4096);
});
const U2=[-50,-30,-20,-15,-10,-5,-3,-1,0,1,3,5,10,20,30,50].map(x=>circle(x,1));
const stocks=[U0,U1,U2];let sphereQueries=0,truePowers=0,groupChecks=0,innerChecks=0,closedContacts=0;
let Ds=stocks.map(doubling);
for(let bnk=0;bnk<stocks.length;bnk++){
 const U=stocks[bnk],V=stocks[(bnk+1)%stocks.length],D1=Ds[bnk],D2=Ds[(bnk+1)%stocks.length];
 const W=U.map(a=>V.map(b=>cart(a,b)));
 for(let z=0;z<150;z++){
   const C=Array.from({length:3},()=>BigInt(rnd(17)-8));
   if(z%15===0)C.fill(0n);
   let rn=BigInt(1+rnd(190)),rd=1n;
   if(z%3===0){
      const p=W[rnd(U.length)][rnd(V.length)];
      rn=C.reduce((s,c,i)=>s+sq(p[i]-c*p[3]),0n);rd=p[3]*p[3];
   }
   const kn=rn-rd*C.reduce((s,x)=>s+x*x,0n);
   const w1=[6n*rd*C[0],6n*rd*C[1]],w2=[8n*rd*C[2],-4n*(kn+rd)],constant=rat(5n*(kn-rd));
   const s1=U.map(a=>score(a,w1)),s2=V.map(b=>score(b,w2));
   const power=W.map((row,i)=>row.map((p,j)=>{
      const f=rn*sq(p[3])-rd*C.reduce((s,c,l)=>s+sq(p[l]-c*p[3]),0n);
      const q=add(constant,add(s1[i],s2[j]));
      let sign=f<0n?-1:f===0n?0:1;ok(sign===cmp(q,rat(0)),"physical cap sign");
      truePowers++;if(sign===0)closedContacts++;return sign;
   }));
   const bs1=branches(U,w1),bs2=branches(V,w2);
   for(const strict of [false,true]){
     const covered=U.map(()=>V.map(()=>false));
     for(const A of bs1)for(const B of bs2){
       const T=add(constant,add(A.s,B.s));
       if(cmp(T,rat(0))<0||(strict&&cmp(T,rat(0))===0))continue;
       const R=rectangle(U,A,T,D1),S=rectangle(V,B,T,D2);
       for(let i=0;i<U.length;i++)for(let j=0;j<V.length;j++){
         const hit=strict?power[i][j]>0:power[i][j]>=0;
         if(A.mask[i]&&B.mask[j]&&hit){ok(R.O[i]&&S.O[j],"group covered by outer");covered[i][j]=true;groupChecks++;}
         if(R.I[i]&&S.I[j]){ok(hit,"true ordinary sphere includes inner");innerChecks++;}
       }
     }
     for(let i=0;i<U.length;i++)for(let j=0;j<V.length;j++)if(strict?power[i][j]>0:power[i][j]>=0)ok(covered[i][j],"all hits covered");
   }
   sphereQueries++;
 }
}
let digitalCells=0;
for(let L=0;L<=11;L++){
 const q=2**L;
 const rev=x=>{let y=0;for(let i=0;i<L;i++)y=2*y+((x>>>i)&1);return y};
 for(let p=0;p<=L;p++)for(let s=0;s<=L-p;s++){
    const count=new Int32Array(2**(p+s));
    for(let j=0;j<q;j++)count[(j>>>(L-p))*(2**s)+(rev(j)>>>(L-s))]++;
    for(const c of count){ok(c===2**(L-p-s),"digital split count");digitalCells++;}
 }
}
let rankTests=0,rankPoints=0,smallCovers=0;
const G=1024;
function mod(a,n){return (a%n+n)%n}
for(let t=0;t<8000;t++){
 let len=8+rnd(G-7),m=8+rnd(len-7),start=rnd(G),istart=start+rnd(len-m+1);
 let h=1;while(2*h<=m/4)h*=2;
 let d=Math.floor(istart/h)*h+h;
 if(d===istart)d+=h;
 ok(h>m/8&&h<=m/4,"dyadic scale");ok(d>istart&&d+h<istart+m,"strict dyadic inner");
 let nc=G/h,idx=mod(d/h,nc),J=Math.ceil(8*len/m)+3;
 for(let i=0;i<G;i++){
    let inO=mod(i-start,G)<len,inI=mod(i-istart,G)<m,inD=mod(i-d,G)<h;
    if(inD)ok(inI,"rank inner");
    if(inI)ok(inO,"rank inclusion");
    if(inO){
      let z=Math.floor(i/h),dist=Math.min(mod(z-idx,nc),mod(idx-z,nc));
      ok(dist<=J,"padded cyclic neighbors");
    }
    rankPoints++;
 }
 rankTests++;
}
for(let t=0;t<8000;t++){
 let L=rnd(11),p0=rnd(L+1),q0=L-p0;
 let l1=rnd((G>>p0)+1),l2=rnd((G>>q0)+1);
 const p=l1===0?L:Math.floor(Math.log2(G/l1)),q=l2===0?L:Math.floor(Math.log2(G/l2));
 ok(p+q>=L,"small-cover depth");
 let i=Math.min(p,L),j=L-i;ok(j<=q,"split reduce");
 let s1=rnd(G),s2=rnd(G);
 function cover(start,l,depth){
    let h=G>>(depth),c=new Set();
    for(let k=0;k<=l;k++)c.add(Math.floor(mod(start+k,G)/h));
    return c;
 }
 ok(cover(s1,l1,i).size<=3&&cover(s2,l2,j).size<=3,"at most nine cyclic cover cells");smallCovers++;
}
console.log(JSON.stringify({scope:"256; exact real spheres + rank combinatorics; probabilistic theorem analytical",sphereQueries,truePowers,closedContacts,groupChecks,innerChecks,doublingBounds:Ds,digitalCells,rankTests,rankPoints,smallCovers,assertions}));
