
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
function run(){
 const n=5,H=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)H.push([a,b]);
 // Every maximal noncrossing triangulation of K5 is a fan. Use the fan at 4.
 const F=[[0,1],[0,4],[1,2],[1,4],[2,3],[2,4],[3,4]],key=(a,b)=>a<b?a+","+b:b+","+a;
 const idx=new Map(H.map((e,i)=>[e.join(","),i])),cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((a<c&&c<b)!==(a<d&&d<b));
 const C=[];for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++)if(cross(...H[i],...H[j]))C.push([i,j]);
 assert(C.length===5,"pentagram crossings");
 // Distinct parabola points t=0,1,2,3,4; exact rational intersection x-order.
 let lists=H.map(()=>[]),inter=[];
 for(let k=0;k<C.length;k++){
  let[i,j]=C[k],[a,b]=H[i],[c,d]=H[j],num=a*b-c*d,den=a+b-c-d;if(den<0){num=-num;den=-den}assert(den>0,"proper crossing");
  inter.push({num,den});lists[i].push(k);lists[j].push(k)
 }
 for(let L of lists)L.sort((i,j)=>inter[i].num*inter[j].den-inter[j].num*inter[i].den);
 // Fixed bit order: each H old edge in lex order and each crossed F old edge in lex order.
 let bitOrder=[];for(let i=0;i<H.length;i++)for(let j=0;j<F.length;j++)if(cross(...H[i],...F[j])){
  let e=idx.get(F[j].join(",")),k=C.findIndex(([p,q])=>p===i&&q===e||p===e&&q===i);assert(k>=0);bitOrder.push({i,j,k,reverse:+!(F[j][0]<H[i][0]&&H[i][0]<F[j][1])})
 }
 function physical(z){
  let sign=C.map((_,i)=>z>>i&1),h=C.length,oldFans=Array.from({length:n},()=>[]),arms=new Map,E=[];
  const arm=(a,other,b)=>{let R=arms.get(a)||[];R.push([other,b]);arms.set(a,R)};
  const edge=(a,s,b,t)=>E.push({a,s,b,t});
  for(let i=0;i<H.length;i++){
   let[a,b]=H[i],Q=lists[i].map(k=>[n+k,C[k][0]===i?0:sign[k]]);
   if(!Q.length)Q.push([n+h++,0]);
   let R=[[a,0],...Q,[b,1]];
   oldFans[a].push([b,R[1][0]]);oldFans[b].push([a,R[R.length-2][0]]);
   for(let j=1;j<R.length-1;j++){arm(R[j][0],a,R[j-1][0]);arm(R[j][0],b,R[j+1][0])}
   for(let j=1;j<R.length;j++)edge(R[j-1][0],R[j-1][1],R[j][0],1-R[j][1]);
  }
  let N=n+h,emap=new Map;
  for(let e of E){let k=key(e.a,e.b);assert(!emap.has(k),"parallel virtual edge");emap.set(k,e)}
  const sgn=(a,b)=>{let e=emap.get(key(a,b));return e.a===a?e.s:e.t},phys=(a,s=0)=>a<n?a:n+2*(a-n)+s;
  const mate=p=>p<n?-1:n+((p-n)^1),pcomp=Array.from({length:n+2*h},()=>[]),M=[],rot=Array.from({length:n+2*h+2*n},()=>[]);
  for(let e of E){let a=phys(e.a,e.s),b=phys(e.b,e.t);pcomp[a].push(b);pcomp[b].push(a)}
  for(let i=0;i<n;i++){
   let A=oldFans[i].sort((a,b)=>((a[0]-i+n)%n)-((b[0]-i+n)%n));
   rot[i]=[n+2*h+(i+n-1)%n,n+2*h+i,...A.map(([_,w])=>phys(w,sgn(w,i)))];
   let q=n+2*h+i;rot[q]=[i,(i+1)%n];
  }
  // Only n artificial boundary-gap vertices are used; remove unused tail.
  rot.length=n+2*h+n;
  for(let a=n;a<N;a++){
   let W=arms.get(a).sort((x,y)=>x[0]-y[0]).map(x=>x[1]),start=W.findIndex((w,i)=>sgn(a,w)===0&&sgn(a,W[(i+W.length-1)%W.length])===1);
   assert(start>=0,"sign run");W=W.slice(start).concat(W.slice(0,start));
   let A=W.filter(w=>sgn(a,w)===0),B=W.filter(w=>sgn(a,w)===1);assert(A.length&&B.length&&A.concat(B).join()===W.join(),"contiguous poles");
   let p=phys(a,0),q=phys(a,1);M.push([p,q]);rot[p]=A.map(w=>phys(w,sgn(w,a))).concat(q);rot[q]=B.map(w=>phys(w,sgn(w,a))).concat(p)
  }
  let seen=new Set,Faces=[],darts=0;
  for(let a=0;a<rot.length;a++)for(let b of rot[a]){
   assert(rot[b].includes(a),"twin");darts++;let K=a+","+b;if(seen.has(K))continue;
   let x=a,y=b,V=[];do{let k=x+","+y;assert(!seen.has(k),"facial repeat");seen.add(k);V.push(x);let A=rot[y],w=A[(A.indexOf(x)+1)%A.length];x=y;y=w}while(x!==a||y!==b);Faces.push(V)
  }
  assert(rot.length-darts/2+Faces.length===2,"physical plane Euler");
  assert(Faces.some(V=>V.length===2*n&&V.every(x=>x<n||x>=n+2*h)),"outer ring");
  let self=[],demands=[];
  for(let a=0;a<n;a++){
   let Q=[a],reach=new Set([a]),sink=new Set;
   for(let i=0;i<Q.length;i++)for(let b of pcomp[Q[i]]){
    if(b<n){sink.add(b);continue}
    let p=mate(b);if(!reach.has(p)){reach.add(p);Q.push(p)}
   }
   if(sink.has(a))self.push(a);for(let b of sink)if(a<b)demands.push([a,b])
  }
  let bits=bitOrder.map(({k,reverse})=>sign[k]^reverse);
  return{sign,bits,self,demands:demands.length,paid:h,darts,rot}
 }
 let table=[],valid=[];
 for(let z=0;z<32;z++){let Q=physical(z),ok=!Q.self.length&&Q.demands===10;table.push({sign:Q.sign,bits:Q.bits,self:Q.self,demands:Q.demands});if(ok)valid.push(Q)}
 let words=valid.map(x=>x.bits.join("")).sort(),expected=["0000","0001","0111","1100","1111"];assert(words.join()===expected.join(),"exact word set");let w=["0000","0111","1100"],major=[0,1,2,3].map(i=>+(w.filter(x=>x[i]==="1").length>=2)).join("");assert(major==="0100"&&!words.includes(major),"median hole");
 return{n,H,F,C:C.map(([i,j])=>[H[i],H[j]]),lists,bitOrder:bitOrder.map(({i,j})=>[H[i],F[j]]),validWords:words,majorityOf:w,majorityMissing:major,table,valid}
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(run()));
module.exports={run};
