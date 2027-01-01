
"use strict";
const ck=(x,m)=>{if(!x)throw Error(m)};
const cross2=(a,b)=>a[0]*b[1]-a[1]*b[0],sign=x=>x<0n?-1:x>0n?1:0;
const vec=(a,b)=>[b[0]*a[2]-a[0]*b[2],b[1]*a[2]-a[1]*b[2]];
function shadow(n,u,v,al,be,N){
 // al/be: finite contact positions 0..N-1 or sentinels N+1/-1, u/v excluded.
 const L=Array.from({length:v-u-1},(_,i)=>u+i+1),R=[...Array.from({length:u},(_,i)=>u-i-1),...Array.from({length:n-v-1},(_,i)=>n-i-1)],sides=[L,R],fa=x=>al[x]>=0&&al[x]<N,fb=x=>be[x]>=0&&be[x]<N;
 let block=Array(n).fill(-1),gid=0,V=L.concat(R),order=new Map;for(let side of sides){
  let last=null;
  for(let i=0;i<side.length;i++){let x=side[i];order.set(x,i);if(!fa(x)&&!fb(x))continue;if(!fa(x)||!fb(x)||last===null||!fa(last)||!fb(last)||al[x]!==al[last]||be[x]!==be[last])gid++;block[x]=gid;last=x}
  for(let k of [fa,fb]){let A=side.filter(k),v=k===fa?al:be;for(let i=1;i<A.length;i++)ck(v[A[i-1]]<=v[A[i]],"monotone profile")}
  for(let i=0;i<side.length;i++)for(let j=i+1;j<side.length;j++){let y=side[i],x=side[j];if(fb(y)&&fa(x))ck(be[y]<=al[x],"reverse order")}
 }
 for(let x of V)ck(be[x]<al[x]||!fa(x)||!fb(x),"own interval");
 let G=[],rot=[],E=[],rawLabels=[],P=[],spokes=[],X=[],old=Array.from({length:n},(_,i)=>i);
 const T=BigInt((L.length+1)*(R.length+1)*(N+1));
 function vertex(p){let j=G.length;G.push(p);rot.push([]);return j}
 for(let i=0;i<n;i++)vertex(null);
 G[u]=[0n,0n,1n];G[v]=[T,0n,1n];
 for(let k=0;k<2;k++){let A=sides[k];for(let i=0;i<A.length;i++){let x=T*BigInt(i+1)/BigInt(A.length+1),y=x*(T-x)*(k?-1n:1n);G[A[i]]=[x,y,1n]}}
 for(let i=0;i<N;i++)P.push(vertex([T*BigInt(i+1)/BigInt(N+1),0n,1n]));
 for(let x of V){
  if(fa(x))spokes.push({x,kind:0,a:x,b:P[al[x]],cross:[]});
  if(fb(x))spokes.push({x,kind:1,a:P[be[x]],b:x,cross:[]});
 }
 function point(a,b,c,d){
  // All endpoints are integer homogeneous points here.
  let A=G[a],B=G[b],C=G[c],D=G[d],r=vec(A,B),s=vec(C,D),q=vec(A,C),dd=cross2(r,s);
  if(!dd)return null;
  let t=cross2(q,s),z=cross2(q,r);if(dd<0n){dd=-dd;t=-t;z=-z}
  if(!(t>0n&&t<dd&&z>0n&&z<dd))return null;
  return {p:[A[0]*dd+r[0]*t,A[1]*dd+r[1]*t,dd],t,z,dd}
 }
 let crossing=0,opposite=0;
 for(let i=0;i<spokes.length;i++)for(let j=i+1;j<spokes.length;j++){
  let a=spokes[i],b=spokes[j],Q=point(a.a,a.b,b.a,b.b);
  if(!Q)continue;
  ck(a.kind!==b.kind,"same kind crossing");
  let I=a.kind===0?a:b,O=a.kind===1?a:b;
  ck((L.includes(I.x)===L.includes(O.x))&&order.get(I.x)<order.get(O.x)&&al[I.x]>be[O.x],"mixed crossing order");
  let v=vertex(Q.p),opp=+(block[I.x]===block[O.x]);if(opp){ck(fa(I.x)&&fb(I.x)&&fa(O.x)&&fb(O.x)&&al[I.x]===al[O.x]&&be[I.x]===be[O.x],"full block");opposite++}
  a.cross.push({v,s:a.kind===1?opp:0,t:Q.t,d:Q.dd});b.cross.push({v,s:b.kind===1?opp:0,t:Q.z,d:Q.dd});crossing++;
 }
 function edge(a,s,b,t){ck(a!==b,"loop");let i=E.length;E.push({a,s,b,t});rot[a].push(2*i);rot[b].push(2*i+1)}
 function route(A){for(let i=1;i<A.length;i++){let [a,s]=A[i-1],[b,t]=A[i];edge(a,s,b,1-t)}}
 route([[u,0],...P.map(x=>[x,0]),[v,1]]);
 for(let a of spokes){
  a.cross.sort((x,y)=>sign(x.t*y.d-y.t*x.d));
  route([[a.a,0],...a.cross.map(z=>[z.v,z.s]),[a.b,a.b<n?1:0]])
 }
 const end=d=>d&1?E[d>>1].b:E[d>>1].a,bit=d=>d&1?E[d>>1].t:E[d>>1].s;
 function angle(a,b){let h=x=>x[1]>0n||x[1]===0n&&x[0]>=0n?0:1;return h(a)-h(b)||-sign(cross2(a,b))}
 for(let v0=0;v0<G.length;v0++)rot[v0].sort((a,b)=>angle(vec(G[v0],G[end(a^1)]),vec(G[v0],G[end(b^1)])));
 // Split arbitrary macro sign runs into actual matched SCC ring.
 let pr=[],pe=[],match=[],pmap=new Map,physicalOld=[];
 function pv(){let x=pr.length;pr.push([]);return x}
 function comp(a,b,M=false){let i=pe.length;pe.push({a,b,M});if(M)match.push([a,b]);return i}
 function dart(i,a){return 2*i+(pe[i].a===a?0:1)}
 let meta=[];
 for(let x=0;x<G.length;x++){
  if(x<n){let p=pv();physicalOld.push(p);for(let d of rot[x])pmap.set(d,p);meta.push({x,poles:[p],groups:[rot[x]],ring:null});continue}
  let W=rot[x],i=W.findIndex((d,i)=>bit(d)===0&&bit(W[(i+W.length-1)%W.length])===1);ck(i>=0,"two macro signs");
  W=W.slice(i).concat(W.slice(0,i));let B=[];
  for(let d of W){if(!B.length||bit(B.at(-1)[0])!==bit(d))B.push([]);B.at(-1).push(d)}
  ck(B.length%2===0&&B.length>=2,"valid runs");
  let P=B.map(()=>pv());for(let j=0;j<B.length;j++)for(let d of B[j])pmap.set(d,P[j]);
  let ring=[];
  if(B.length===2){ring.push(comp(P[0],P[1],true))}
  else for(let j=0;j<B.length;j++)ring.push(comp(P[j],P[(j+1)%P.length],j%2===0));
  meta.push({x,poles:P,groups:B,ring});
 }
 let em=E.map((e,i)=>comp(pmap.get(2*i),pmap.get(2*i+1)));
 for(let {x,poles,groups,ring}of meta)for(let j=0;j<poles.length;j++){
  let p=poles[j],A=groups[j].map(d=>dart(em[d>>1],p));
  if(!ring)pr[p]=A;
  else if(poles.length===2)pr[p]=[dart(ring[0],p),...A];
  else pr[p]=[dart(ring[(j+poles.length-1)%poles.length],p),...A,dart(ring[j],p)];
 }
 
 // Artificial outer ring through gap vertices, rotation certificate only.
 let rg=Array.from({length:n},()=>pv()),re=[];
 for(let i=0;i<n;i++){
  let a=comp(physicalOld[i],rg[i]),b=comp(rg[i],physicalOld[(i+1)%n]);pe[a].ring=pe[b].ring=true;re.push([a,b]);pr[rg[i]]=[dart(a,rg[i]),dart(b,rg[i])]
 }
 for(let i=0;i<n;i++){
  const p=physicalOld[i],a=(i+n-1)%n,b=(i+1)%n;
  let A=rot[i].map(d=>({d:dart(em[d>>1],p),v:vec(G[i],G[end(d^1)])}));
  let pa=vec(G[a],G[i]),pb=vec(G[i],G[b]),eps=1000000n;
  A.push({d:dart(re[a][1],p),v:[-eps*pa[0]-pa[1],-eps*pa[1]+pa[0]]},{d:dart(re[i][0],p),v:[eps*pb[0]-pb[1],eps*pb[1]+pb[0]]});
  A.sort((x,y)=>angle(x.v,y.v));pr[p]=A.map(x=>x.d)
 }
 // Exact face Euler and outer old order.
 let faces=[],seen=new Set;
 for(let d0 of pr.flat()){if(seen.has(d0))continue;let d=d0,F=[];do{ck(!seen.has(d),"face repeat");seen.add(d);let e=pe[d>>1],a=d&1?e.b:e.a,b=d&1?e.a:e.b;F.push(a);let R=pr[b],j=R.indexOf(d^1);ck(j>=0);d=R[(j+R.length-1)%R.length]}while(d!==d0);faces.push(F)}
 ck(pr.length-pe.length+faces.length===2,"plane Euler");
 const outer=faces.find(F=>F.length===2*n&&physicalOld.every(x=>F.includes(x))&&rg.every(x=>F.includes(x)));ck(outer,"all old exterior");let A=outer.filter(x=>physicalOld.includes(x)),B=physicalOld.slice();ck(A.length===n,"old once");
 let p0=A.indexOf(B[0]);ck(B.every((x,i)=>A[(p0+i)%n]===x)||B.every((x,i)=>A[(p0+n-i)%n]===x),"old order");
 let mate=Array(pr.length).fill(-1),adj=Array.from({length:pr.length},()=>[]);
 for(let[a,b]of match){mate[a]=b;mate[b]=a}
 for(let e of pe)if(!e.M&&!e.ring){adj[e.a].push(e.b);adj[e.b].push(e.a)}
 let H=[],S=new Set;
 for(let a=0;a<n;a++){
  let x=physicalOld[a],Q=[x],seen=new Set([x]),reach=new Set;
  for(let i=0;i<Q.length;i++)for(let y of adj[Q[i]]){
   if(mate[y]<0){let v=physicalOld.indexOf(y);ck(v>=0);ck(v!==a,"self");reach.add(v);continue}
   let w=mate[y];if(!seen.has(w)){seen.add(w);Q.push(w)}
  }for(let b of reach)if(a<b){H.push([a,b]);S.add(a+","+b)}
 }
 H.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const key=(a,b)=>Math.min(a,b)+","+Math.max(a,b),K=new Set([key(u,v)]);
 for(let x of V){if(fa(x))K.add(key(x,v));if(fb(x))K.add(key(u,x))}
 for(let x of V)for(let y of V)if(x<y){
  let yes=fa(x)&&fb(y)&&al[x]<=be[y]||fa(y)&&fb(x)&&al[y]<=be[x];
  if(L.includes(x)===L.includes(y)){
   let a=order.get(x)<order.get(y)?x:y,b=a===x?y:x;
   yes||=(fa(a)&&fb(b)&&block[a]!==block[b]);
  }
  if(yes)K.add(key(x,y))
 }
 ck(K.size===S.size&&[...K].every(k=>S.has(k)),"exact shadow relation");
 return{n,u,v,N,al,be,block,H,crossing,opposite,paid:match.length,macro:G.length-n,physicalEdges:pe.length,faces:faces.length}
}
function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;return(x>>>0)%n}}
function run(mode="default"){
 let R=rng(0x59a225c1),st={stocks:0,old:0,edges:0,paid:0,crossings:0,opposite:0,maxPaid:0},example=null;
 for(let k=0;k<(mode==="small"?80:1200);k++){
  let n=3+R(24),u=0,v=1+R(n-1),N=3+R(10),al=Array(n).fill(N+1),be=Array(n).fill(-1),L=Array.from({length:v-1},(_,i)=>i+1),Y=Array.from({length:n-v-1},(_,i)=>n-i-1);
  for(let side of [L,Y]){
   let a=1+R(N-1),b=R(a);
   for(let i=0;i<side.length;i++){
    let x=side[i];if(R(3)===0){a=Math.min(N-1,a+R(3));b=Math.min(a-1,b+R(3))}
    if(R(4)!==0)al[x]=a;if(R(4)!==0)be[x]=b;
   }
  }
  let Q=shadow(n,u,v,al,be,N);st.stocks++;st.old+=n;st.edges+=Q.H.length;st.paid+=Q.paid;st.crossings+=Q.crossing;st.opposite+=Q.opposite;st.maxPaid=Math.max(st.maxPaid,Q.paid);
  if(!example||Q.crossing>example.crossing)example=Q
 }
 return{st,example}
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(run(process.argv[2]||"default")));
module.exports={shadow,run};
