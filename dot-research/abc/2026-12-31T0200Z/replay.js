'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)},key=(a,b)=>a<b?a+','+b:b+','+a,eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x)),eset=E=>new Set(E.map(e=>key(...e))),phys=(n,l)=>l<2*n?l>>1:n+l-2*n,pc=x=>{let n=0;while(x){n++;x&=x-1}return n};
const cyc=(A,B)=>A.length===B.length&&A.some((_,i)=>A.every((x,j)=>x===B[(j+i)%B.length]));
function faces(rot,ports=new Set){
 const seen=new Set,fs=[];let E=0;
 for(const[a,L]of rot){E+=L.length;for(const b of L)ok(rot.get(b)?.includes(a),'asymmetric dart')}E/=2;
 for(const[a,L]of rot)for(const b of L){const start=a+','+b;if(seen.has(start))continue;let u=a,v=b,F=[],length=0;
  do{const k=u+','+v;ok(!seen.has(k),'face repeated dart');seen.add(k);if(ports.has(v))F.push(v);length++;const L=rot.get(v),j=L.indexOf(u),z=L[(j+L.length-1)%L.length];u=v;v=z}while(u!==a||v!==b);fs.push({length,ports:F})
 }return{V:rot.size,E,F:fs.length,euler:rot.size-E+fs.length,fs};
}
function project(n,t,w){
 const N=2*(n+t),g=Array.from({length:N},()=>[]),E=new Set;
 for(const[a,b]of w){g[a].push(b^1);g[b].push(a^1)}
 for(let a=0;a<n;a++){const Q=[2*a],S=new Set(Q);for(let k=0;k<Q.length;k++)for(const v of g[Q[k]])if(!S.has(v)){S.add(v);Q.push(v)}ok(!S.has(2*a+1),'self reach');for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return E;
}
function actual(n,t,w,rot){
 const E=eset(w.map(e=>e.map(l=>phys(n,l))));for(let k=0;k<t;k++)E.add(key(n+2*k,n+2*k+1));
 for(const[a,L]of rot)for(const b of L)ok(E.has(key(a,b)),'phantom actual wire');
 const F=faces(rot);ok(F.V===n+2*t&&F.E===E.size&&F.euler===2,'invalid actual sphere');
 return {V:F.V,E:F.E,F:F.F,euler:F.euler}
}
function oldAdj(n,E){const H=Array.from({length:n},()=>new Set);for(const[a,b]of E){H[a].add(b);H[b].add(a)}return H}
function squares(H){let d=0;for(let a=0;a<H.length;a++)for(let b=a+1;b<H.length;b++){let c=0;for(const v of H[a])if(H[b].has(v))c++;d+=c*(c-1)/2}return d/2}
function outside(H,P,S){
 const omit=new Set([...P,...S]),seen=new Set;
 for(let a=0;a<H.length;a++)if(!omit.has(a)&&!seen.has(a)){
  const Q=[a],touch=new Set;seen.add(a);
  for(let k=0;k<Q.length;k++)for(const v of H[Q[k]])if(omit.has(v)){if(S.includes(v))touch.add(v)}else if(!seen.has(v)){seen.add(v);Q.push(v)}
  if(touch.size===S.length)return true
 }return false;
}
function central(r){
 const h=i=>r+2+(i+r)%r,R=new Map;R.set(0,Array.from({length:r},(_,i)=>h(r-1-i)));R.set(1,Array.from({length:r},(_,i)=>h(i)));
 for(let i=0;i<r;i++){R.set(2+i,[h(i),h(i+1)]);R.set(h(i),[0,2+i,1,2+(i+r-1)%r])}
 const F=faces(R);ok(F.euler===2&&F.fs.every(f=>f.length===4),'central quad sphere');
 return{R,h};
}
function perm(L){if(!L.length)return[[]];const a=[];for(let i=0;i<L.length;i++)for(const p of perm([...L.slice(0,i),...L.slice(i+1)]))a.push([L[i],...p]);return a}
function allCentralRotations(r){
 // Suppress degree-two v_i; base is a simple bipyramid over a rim of r hubs.
 const A=r,B=r+1,N=r+2,adj=Array.from({length:N},()=>new Set);
 for(let i=0;i<r;i++)for(const j of[(i+r-1)%r,(i+1)%r,A,B]){adj[i].add(j);adj[j].add(i)}
 const lists=adj.map(S=>[...S].sort((a,b)=>a-b)),choices=lists.map(L=>perm(L.slice(1)).map(p=>[L[0],...p])),R=new Map;let attempts=0,plane=0;
 function walk(i){
  if(i===N){attempts++;const F=faces(R);if(F.euler===2){plane++;for(let h=0;h<r;h++){const L=R.get(h),p=L.indexOf(A),j=L.indexOf(B);ok((p-j+4)%4===2,'plane bipyramid apex darts not alternate')}}return}
  for(const L of choices[i]){R.set(i,L);walk(i+1)}
 }
 walk(0);ok(plane===2,'bipyramid not uniquely oriented');return{r,attempts,plane};
}
function family(r,mask){
 const n=5*r+2,center=central(r),ports=[],P=[],E=[],W=[],R=new Map,tgt=[];
 for(let i=0;i<r;i++){
  const L=[0,2+i,1,2+(i+r-1)%r],bad=!!(mask&(1<<i)),order=bad?[L[0],L[2],L[1],L[3]]:L;
  const p=Array.from({length:4},(_,j)=>r+2+4*i+j); // private old vertices
  ports.push(order);P.push(p);tgt.push(L);
  for(let j=0;j<4;j++){E.push([p[j],p[(j+1)%4]],[p[j],order[j]])}
 }
 ok(n===r+2+4*r,'old count');
 const H=oldAdj(n,E);ok(squares(H)===r,'crossed or extra square');
 for(let i=0;i<r;i++)ok(outside(H,P[i],ports[i]),'full-port external connectivity failed');
 let t=0;
 for(let i=0;i<r;i++){
  const order=ports[i],target=tgt[i],p=P[i],S=new Set(order),bad=!!(mask&(1<<i)),L=new Map;
  for(let j=0;j<4;j++){W.push([2*p[j],2*order[j]]);L.set(order[j],[p[j]])}
  if(!bad){
   for(let j=0;j<4;j++){L.set(p[j],[p[(j+3)%4],order[j],p[(j+1)%4]]);W.push([2*p[j],2*p[(j+1)%4]])}
  }else{
   const v=n+2*t,u=v+1;const h=2*n+2*t;t++;
   for(let j=0;j<4;j++){const q=j%2===0?u:v;L.set(p[j],[order[j],q]);W.push([2*p[j],h+(j%2===0?1:0)])}
   L.set(u,[p[0],p[2],v]);L.set(v,[p[1],p[3],u]);
   let found=false;
   for(let m=0;m<4;m++){
    const M=new Map([...L].map(([a,ls])=>[a,[...ls]]));if(m&1)M.set(u,[...M.get(u)].reverse());if(m&2)M.set(v,[...M.get(v)].reverse());
    const F=faces(M,S);ok(F.euler===2&&F.F===1,'bad split must be tree');
    if(cyc(F.fs[0].ports,[...target].reverse())){L.clear();for(const e of M)L.set(...e);found=true;break}
   }
   // If only global reflection is needed, its reversal can be selected.
   if(!found){
    for(let m=0;m<4;m++){
     const M=new Map([...L].map(([a,ls])=>[a,[...ls]]));if(m&1)M.set(u,[...M.get(u)].reverse());if(m&2)M.set(v,[...M.get(v)].reverse());
     const f=faces(M,S).fs[0].ports;if(cyc(f,target)){L.clear();for(const[a,l]of M)L.set(a,[...l].reverse());found=true;break}
    }
   }
   ok(found,'bad local tree cannot achieve prescribed order');
  }
  let F=faces(L,S),outer=F.fs.find(f=>f.ports.length===4);ok(F.euler===2&&outer,'local disk face absent');
  if(!cyc(outer.ports,[...target].reverse())){ok(cyc(outer.ports,target),'local order mismatch');for(const[a,l]of L)L.set(a,[...l].reverse());F=faces(L,S);outer=F.fs.find(f=>f.ports.length===4)}
  ok(cyc(outer.ports,[...target].reverse()),'wrong disk orientation');
  for(const[a,l]of L)if(!S.has(a))R.set(a,l)
 }
 // Replace each hub in the central old rotations by its own actual private rim leaf neighbor.
 for(let a=0;a<r+2;a++)R.set(a,center.R.get(a).map(h=>{const i=h-(r+2),j=ports[i].indexOf(a);ok(j>=0,'wrong central port');return P[i][j]}));
 ok(t===pc(mask)&&eq(project(n,t,W),eset(E)),'paid family projection/count');
 return{n,demand:E.length,paid:t,actual:actual(n,t,W,R)};
}
function allFamilies(){
 const out=[];for(let r=3;r<=8;r++){let count=0,paid=0,vertices=0,edges=0,checks=0;for(let mask=0;mask<1<<r;mask++){const R=family(r,mask);count++;paid+=R.paid;vertices+=R.actual.V;edges+=R.actual.E;checks+=r}
  ok(paid===r*(1<<(r-1)),'subset paid sum');out.push({r,count,paid,vertices,edges,externalConnectivityChecks:checks})
 }return out;
}
function noExternalCondition(){
 // Four shared S leaves, two at each nonadjacent apex of a subdivided K5-e.
 const S=[0,1,2,3],u=4,v=5,x=6,y=7,c=8,rot=new Map,E=[],base=[];
 // Base triangular bipyramid rotation from the rational straight-line base.
 const pts=new Map([[u,[0,-1]],[v,[0,4]],[x,[-4,-4]],[y,[4,-4]],[c,[0,0]]]);
 for(const a of [u,v,x,y,c])rot.set(a,[]);
 for(let a=u;a<=c;a++)for(let b=a+1;b<=c;b++)if(!(a===u&&b===v)){base.push([a,b]);rot.get(a).push(b);rot.get(b).push(a)}
 const cmp=(a,b,d)=>{const p=pts.get(a),q=pts.get(b),s=pts.get(d),X=q[0]-p[0],Y=q[1]-p[1],x=s[0]-p[0],y=s[1]-p[1],h=Y>0||Y===0&&X>0?0:1,H=y>0||y===0&&x>0?0:1;return h-H||-(X*y-Y*x)};
 for(const[a,L]of rot)L.sort((b,d)=>cmp(a,b,d));ok(faces(rot).euler===2,'base plane');
 let n=9;for(const[a,b]of base){const t=n++;E.push([a,t],[t,b]);rot.set(a,rot.get(a).map(x=>x===b?t:x));rot.set(b,rot.get(b).map(x=>x===a?t:x));rot.set(t,[a,b])}
 const private0=Array.from({length:n-4},(_,i)=>4+i);
 rot.get(u).push(0,1);rot.get(v).push(2,3);for(const s of S){const a=s<2?u:v;rot.set(s,[a]);E.push([a,s])}
 const F=faces(rot,new Set(S));ok(F.euler===2&&F.fs.every(f=>f.ports.length!==4),'base leaves all cofacial unexpectedly');
 for(let i=0;i<2;i++){const a=2*i,b=2*i+1,x=n++,y=n++;E.push([a,x],[x,y],[y,b]);rot.get(a).push(x);rot.set(x,[a,y]);rot.set(y,[x,b]);rot.get(b).push(y)}
 const H=oldAdj(n,E);ok(!outside(H,private0,S)&&squares(H)===0,'full-port failure example wrong');
 const R=actual(n,0,E.map(e=>e.map(a=>2*a)),rot);return{n,edges:E.length,squares:0,outside:false,actual:R};
}
function run(){return{central:[3,4].map(allCentralRotations),families:allFamilies(),noExternal:noExternalCondition()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
