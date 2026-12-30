// Exact integer control: free balls, robust projected disk and arbitrary-height comb.
const assert=(x,msg)=>{if(!x)throw Error(msg||"assert")};
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b]}return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const sq=x=>x*x;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const plus=(a,b)=>a.map((x,i)=>x+b[i]);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const mul=(a,b)=>a.map(x=>x*b);
const pow2=k=>1n<<BigInt(k);
const abs=x=>x<0n?-x:x;
const u=[4n,0n,3n],v=[0n,5n,0n],normal=[-3n,0n,4n];
let L=1n;const circle=[];
for(let j=1n;j<=25n;j++){const d=1000000n+j*j;L=lcm(L,d);circle.push([1000000n-j*j,2000n*j,d])}
const Q=4n*25n,H=24,h=12,s=2;
function bank(kind,m){
 const T=kind==='dense'?pow2(14):pow2(6+8*(m-1));
 let ts=[];
 if(kind==='dense')ts=Array.from({length:m},(_,i)=>BigInt(i)-BigInt(m>>1));
 else{
  let pos=Array.from({length:m},(_,i)=>pow2(8*(m-1-i)));
  ts=kind==='double'?[...pos.map(x=>-x),0n,...pos.reverse()]:[0n,...pos.reverse()];
 }
 const D=5n*64n*T*T*L;
 const c=[],R=[],t5=[],P=[],marks=ts.map(()=>[]),expected=[];
 const put=(p,rows,ring=-1)=>{let j=P.length;P.push(p);expected.push(rows);for(let i of rows)marks[i].push(j);return j};
 const tc=ts.map(t=>t*D/(5n*T));
 const gs=ts.map((t,i)=>((i&1)?-1n:1n)*(kind==='dense'?1n:t*t));
 for(let i=0;i<ts.length;i++){
   const shift=gs[i]*D/(5n*64n*T*T);
   c.push(plus(mul(normal,tc[i]),mul(u,shift)));
   t5.push(ts[i]*D*5n/(4n*T)); // actual vertical height of row plane at x=y=0
   let delta=0n;
   if(i)delta=ts[i]-ts[i-1];
   if(i+1<ts.length && (!delta||ts[i+1]-ts[i]<delta))delta=ts[i+1]-ts[i];
   assert(delta>0n,'ordered nondegenerate');
   R.push(D*D+sq(delta*D/T)/64n);
 }
 let anchorChecks=0;
 const targets=[[4n*D/5n,0n],[0n,D],[-4n*D/5n,0n],[0n,-D]];
 for(let i=0;i<ts.length;i++)for(let r=0;r<4;r++)for(const [a,b,d] of circle){
   let x=a,y=b;
   for(let l=0;l<r;l++)[x,y]=[-y,x];
   const p=plus(c[i],plus(mul(u,x*D/(5n*d)),mul(v,y*D/(5n*d))));
   assert(sq(p[0]-targets[r][0])+sq(p[1]-targets[r][1])<=sq(D)/64n,'quarter anchor');
   assert(dot(normal,p)===5n*ts[i]*D/T,'row plane');
   put(p,[i]);anchorChecks++;
 }
 const all=ts.map((_,i)=>i);
 put([0n,0n,0n],all);
 if(kind==='dense'){
  for(let i=0;i+1<ts.length;i++){
   const p=plus(mul(normal,(ts[i]+ts[i+1])*D/(10n*T)),
       mul(u,D/5n-D/(20n*T*T)));
   put(p,[i,i+1]);
  }
 }
 let distinct=new Set(P.map(p=>p.toString()));assert(distinct.size===P.length,'distinct labels');
 let tests=0,strictHits=0,overlapChecks=0,projChecks=0;
 const B=ts.map((_,i)=>new Set());
 for(let j=0;j<P.length;j++){
   const p=P[j],w=new Set(expected[j]);assert(sq(p[0])+sq(p[1])<=4n*D*D,'projection bound');projChecks++;
   for(let i=0;i<ts.length;i++){
     const gain=R[i]-dot(sub(p,c[i]),sub(p,c[i]));
     assert(gain!==0n,kind+' actual boundary equality');
     const hit=gain>0n;assert(hit===w.has(i),kind+' actual incidence mismatch '+i+' '+j);
     if(hit){B[i].add(j);strictHits++};tests++;
   }
 }
 for(let i=0;i<ts.length;i++)for(let j=0;j<i;j++){
    assert(marks[i].filter(p=>B[j].has(p)).length<=s,'low pair overlap');overlapChecks++;
 }
 function plane(i,j){
   assert(i<j,'ordered directed plane');
   const a=mul(sub(c[j],c[i]),2n);
   const b=R[j]-R[i]+dot(c[i],c[i])-dot(c[j],c[j]);
   assert(a[2]>0n,'physical vertical direction');
   const den=a[2],num=-(b);
   assert(t5[i]*den<num&&num<t5[j]*den,'plane separates robust center heights');
   return {ax:-a[0],ay:-a[1],b:num,d:den};
 }
 const val=(A,p)=>A.ax*p[0]+A.ay*p[1]+A.b;
 let clusterTests=0,stripTests=0,affDiffTests=0,sharedInteriorTests=0;
 function testCluster(ids){
   if(ids.length<3)return;
   ++clusterTests;
   const lo=ids[0],hi=ids.at(-1),ref=ids[ids.length>>1],A=plane(lo,ref),delta=t5[hi]-t5[lo];
   function diff(P,Q){
      const b=P.b*Q.d-Q.b*P.d,x=P.ax*Q.d-Q.ax*P.d,y=P.ay*Q.d-Q.ay*P.d,den=P.d*Q.d;
      assert(b>0n&&b<=delta*den,'positive on robust disk intercept');
      assert(sq(x)+sq(y)<=16n*sq(delta*den)/sq(D),'slope bound');affDiffTests++;
   }
   for(const r of ids.slice(1,-1)){
     const A1=plane(lo,r), A2=plane(r,hi);
     diff(A2,A1);
     if(r<ref){diff(plane(r,ref),A1);diff(plane(ref,hi),plane(r,ref));diff(plane(ref,hi),A)}
     if(r>ref){diff(plane(ref,r),A);diff(A2,plane(ref,r));diff(A2,A1)}
     for(const j of B[r])if(!B[lo].has(j)&&!B[hi].has(j)){
       const p=P[j];
       assert(val(A1,p)<p[2]*A1.d&&p[2]*A2.d<val(A2,p),'actual shared label bracket');
       assert(abs(p[2]*A.d-val(A,p))<=36n*delta*A.d,'cluster slab');
       ++stripTests;if(expected[j].length>1)sharedInteriorTests++;
     }
   }
 }
 const n=ts.length;
 for(let len=3;len<=Math.min(10,n);len++)for(let i=0;i+len<=n;i++)testCluster(Array.from({length:len},(_,j)=>i+j));
 for(let i=0;i+4<n;i+=3)testCluster([i,i+2,i+3,i+4]);
 let farRounds=0,privateLabels=0,charged=new Set(),maxRat=0;
 if(kind!=='dense'){
   let rem=all.slice();
   while(rem.length>2){
     const outside=kind==='double'?[rem[0],rem.at(-1)]:[rem.at(-1)];
     const core=rem.filter(i=>!outside.includes(i));
     if(core.length===0)break;
     let delta=t5[core.at(-1)]-t5[core[0]];
     for(const i of outside){
       const gap=t5[i]<t5[core[0]]?t5[core[0]]-t5[i]:t5[i]-t5[core.at(-1)];
       if(core.length>=3)assert(gap>36n*delta,'far core gap');
       const privateMark=marks[i].filter(p=>rem.every(j=>j===i||!B[j].has(p)));
       assert(privateMark.length>=h-(outside.length+1)*s+1,'private charge');
       for(const p of privateMark){assert(!charged.has(p),'unique across rounds');charged.add(p)}
       privateLabels+=privateMark.length;
     }
     if(core.length>=3)testCluster(core);
     ++farRounds;rem=core;
   }
 }
 return {kind,rows:n,points:P.length,parameter_bits:T.toString(2).length,signs:tests,strictHits,anchorChecks,projChecks,overlapChecks,clusterTests,affDiffTests,stripTests,sharedInteriorTests,farRounds,privateLabels};
}
const results=[bank('single',22),bank('double',15),bank('dense',18)];
console.log(JSON.stringify(results,null,2));