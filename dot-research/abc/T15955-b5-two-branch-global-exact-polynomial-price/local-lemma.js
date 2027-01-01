
"use strict";
function make(bits){
 const old=[{name:"u",p:[{x:4,y:0},{x:0,y:1}],side:"seam"},{name:"v",p:[{x:0,y:0},{x:4,y:1}],side:"seam"}];
 for(let i=0;i<4;i++){let x=(i<2?0:4)+(i%2?3:1), a={x,y:0},b={x:(i<2?4:12)-x,y:1},s=bits>>i&1;
  old.push({name:"abcd"[i],p:s?[b,a]:[a,b],side:i<2?"L":"R"})
 }
 const shift=(a,k)=>({x:a.x+8*k,y:a.y}),tau=a=>({x:4-a.x,y:a.y^1}),eq=(a,b)=>a.x===b.x&&a.y===b.y;
 const E=[],idx=new Map;
 for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){
  let ranges, U=old[a],V=old[b],s=U.p[0],t=V.p[1];
  if(a<2||b<2)ranges=[-1,0,1].filter(k=>Math.abs(s.x-shift(t,k).x)<4||(a===0&&b===1&&s.x===shift(t,k).x));
  else if(U.side===V.side)ranges=[0];else ranges=[-1,0];
  if(a===0&&b===1)ranges=ranges.filter(k=>eq(s,{x:shift(t,k).x,y:s.y}));
  if(ranges.length!==(a>=2&&b>=2&&U.side!==V.side?2:1))throw Error("domain");
  let opts=ranges.map((k,j)=>{
   let x=shift(t,k),sr=tau(x),tr=tau(s),d=(V.p[0].x-sr.x)/8;
   if(!Number.isInteger(d)||!eq(shift(sr,d),V.p[0]))throw Error("reverse");
   return [{a,b,s,t:x},{a:b,b:a,s:V.p[0],t:shift(tr,d)}]
  });
  idx.set(a+","+b,E.length);E.push({a,b,opts})
 }
 function alt(A,B){
  let P=[A.s,A.t,B.s,B.t];
  if(P.some((v,i)=>P.some((w,j)=>j>i&&eq(v,w))))return false;
  let order=[0,1,2,3].sort((i,j)=>P[i].y-P[j].y||(P[i].y?P[j].x-P[i].x:P[i].x-P[j].x));
  return ((order[0]<2)!==(order[1]<2))&&((order[0]<2)===(order[2]<2))
 }
 function need(a,b,s,t){
  if(a===b)return null;
  let i=idx.get(Math.min(a,b)+","+Math.max(a,b)),z=E[i],k=z.opts.findIndex(O=>{
   let f=O[a===z.a?0:1],d=(s.x-f.s.x)/8;
   return Number.isInteger(d)&&eq(shift(f.s,d),s)&&eq(shift(f.t,d),t)
  });
  return k<0?null:[i,k];
 }
 let cache=new Map;
 function effect(i,x,j,y){
  if(i>j)return effect(j,y,i,x);
  let ky=[i,x,j,y].join(",");
  if(cache.has(ky))return cache.get(ky);
  const Q=[],force=new Map([[i,x],[j,y]]);
  let ok=true;
  for(let A of E[i].opts[x])for(let B0 of E[j].opts[y])for(let d=-2;d<=2;d++){
   let B={...B0,s:shift(B0.s,d),t:shift(B0.t,d)};
   if(!alt(A,B))continue;
   for(let n of [need(A.a,B.b,A.s,B.t),need(B.a,A.b,B.s,A.t)]){
    if(!n){ok=false;continue}
    let [v,k]=n;
    if(force.has(v)&&force.get(v)!==k){ok=false;continue}
    force.set(v,k);Q.push(n)
   }
  }
  const res=ok?[...force]:null;
  cache.set(ky,res);return res
 }
 return{old,E,idx,effect,alt,need};
}


function altModel(bits){
 const points=[[4,0],[0,1],[0,0],[4,1]];
 for(let i=0;i<4;i++){let x=(i<2?0:4)+(i%2?3:1),p=[x,0],q=[(i<2?4:12)-x,1];points.push(...(bits>>i&1?[q,p]:[p,q]))}
 const coord=([t,k])=>[points[t][0]+8*k,points[t][1]];
 const mateShift=t=>(4-points[t][0]-points[t^1][0])/8;
 const cmp=(a,b)=>a[1]-b[1]||(a[1]?b[0]-a[0]:a[0]-b[0]);
 const key=(a,b,k)=>a+","+b+","+k;
 let E=[],O=[],D=new Map,byEdge=[];
 for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){
  let choices;
  if(a===0&&b===1)choices=[0];
  else if(a<2)choices=[-1,0,1].filter(k=>Math.abs(points[2*a][0]-(points[2*b+1][0]+8*k))<4);
  else if((a<4)===(b<4))choices=[0];
  else choices=[-1,0];
  let i=E.length;E.push([a,b]);let Q=[];
  for(let k of choices){
   let id=O.length,j=k+mateShift(2*a)-mateShift(2*b+1),x=Q.length;
   if(!Number.isInteger(j))throw Error("mate shift");
   let P=[[[2*a,0],[2*b+1,k]],[[2*b,0],[2*a+1,j]]];
   O.push({i,x,P});Q.push(id);
   for(let [s,t] of P){const ky=key(s[0],t[0],t[1]-s[1]);if(D.has(ky))throw Error("unique option");D.set(ky,id)}
  }byEdge.push(Q)
 }
 const between=(a,b,c)=>cmp(a,b)<0?cmp(a,c)<0&&cmp(c,b)<0:cmp(a,c)<0||cmp(c,b)<0;
 function alt(P,Q){
  const A=P.concat(Q).map(coord),[a,b,c,d]=A;
  if(A.some((v,i)=>A.some((w,j)=>j>i&&!cmp(v,w))))return false;
  return between(a,b,c)!==between(a,b,d)
 }
 let req=O.map((U,i)=>O.map((V,j)=>{
  let Z=new Set([i,j]),bad=false;
  for(let P of U.P)for(let Q0 of V.P)for(let k=-2;k<=2;k++){
   let Q=Q0.map(([t,h])=>[t,h+k]);if(!alt(P,Q))continue;
   for(let [s,t]of [[P[0],Q[1]],[Q[0],P[1]]]){
    let z=D.get(key(s[0],t[0],t[1]-s[1]));if(z===undefined){bad=true;continue}Z.add(z)
   }
  }
  return bad?null:[...Z]
 }));
 return{E,O,byEdge,req}
}
function propagateAll(bits){
 let A=altModel(bits),{E,O,byEdge,req}=A,states=0,sol=new Set,trials=0;
 function force(X,id,Q){
  let o=O[id],i=o.i,c=X[i];if(c!==-2)return c===id;
  X[i]=id;Q.push(id);return true
 }
 function propagate(X,Q){
  for(let i of Q)for(let j of X)if(j>=0){let R=req[i][j];if(!R)return false;for(let k of R)if(!force(X,k,Q))return false}
  return true
 }
 function enc(X){let H=0,W=0,k=0;for(let i=0;i<E.length;i++){if(X[i]>=0)H|=1<<i;if(byEdge[i].length===2){if(X[i]>=0)W|=O[X[i]].x<<k;k++}}return H+"|"+W}
 function rec(X){
  states++;let i=X.indexOf(-2);if(i<0){sol.add(enc(X));return}
  let A=X.slice();A[i]=-1;rec(A);
  for(let id of byEdge[i]){trials++;let A=X.slice(),Q=[];if(force(A,id,Q)&&propagate(A,Q))rec(A)}
 }
 let X=Array(E.length).fill(-2),Q=[];if(!force(X,0,Q)||!propagate(X,Q))throw Error("seam");rec(X);return {states,trials,sol}
}
function exhaustiveOne(bits){
 let A=make(bits),{E,effect}=A,m=E.length,amb=E.map((e,i)=>e.opts.length===2?i:-1).filter(i=>i>=0),B=new Map,opts=[],relations=0,exact=0,sol=new Set;
 for(let i=0;i<m;i++)for(let x=0;x<E[i].opts.length;x++)opts.push([i,x]);
 let optId=new Map(opts.map(([i,x],j)=>[i+","+x,j])),req=opts.map(([i,x])=>opts.map(([j,y])=>{
  let P=effect(i,x,j,y);return P?P.reduce((a,[k,z])=>a|(1<<optId.get(k+","+z)),0):-1
 }));
 function rec(i,H,word,mask,S){
  if(i===m){relations++;for(let i=0;i<S.length;i++)for(let j=i;j<S.length;j++){let q=req[S[i]][S[j]];if(q<0||(q&mask)!==q)return}
   exact++;if(!B.has(H))B.set(H,new Set);B.get(H).add(word);sol.add(H+"|"+word);return
  }
  if(i)rec(i+1,H,word,mask,S);
  for(let x=0;x<E[i].opts.length;x++){let j=optId.get(i+","+x);S.push(j);rec(i+1,H|(1<<i),word|(x<<amb.indexOf(i)),mask|(1<<j),S);S.pop()}
 }rec(0,0,0,0,[]);
 let max=0,multi=0,pairs=0,bad=0,hist={},structure={flex:0,bothBottom:0,allSpokes:0,uniform:0,rectangles:0,sharedPairs:0,disjointPairs:0};
 for(let[H,X]of B){max=Math.max(max,X.size);multi+=+(X.size>1);hist[X.size]=(hist[X.size]||0)+1;
  if(X.size===2){
   let [u,v]=X,mask=u^v,F=amb.filter((e,i)=>mask>>i&1),key=(a,b)=>E.findIndex(e=>e.a===Math.min(a,b)&&e.b===Math.max(a,b)),L=[...new Set(F.map(i=>E[i].a))],R=[...new Set(F.map(i=>E[i].b))];
   if(!F.length)throw Error("distinct assignment");
   for(let i of F){let {a,b}=E[i];structure.flex++;structure.bothBottom+=+((bits>>(a-2)&1)&&(bits>>(b-2)&1));structure.allSpokes+=+([key(0,a),key(1,a),key(0,b),key(1,b)].every(k=>H>>k&1))}
   structure.uniform+=+((u&mask)===0&&(v&mask)===mask||(v&mask)===0&&(u&mask)===mask);
   structure.rectangles+=+(L.every(a=>R.every(b=>F.includes(key(a,b)))));
   for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){let a=E[F[i]],b=E[F[j]];if(a.a===b.a||a.b===b.b)structure.sharedPairs++;else structure.disjointPairs++}
  }
  for(let p=0;p<amb.length;p++)for(let q=p+1;q<amb.length;q++)if((H>>amb[p]&1)&&(H>>amb[q]&1)){
   let Y=new Set([...X].map(x=>(x>>p&1)*2+(x>>q&1)));
   if(new Set([...Y].map(y=>y>>1)).size===2&&new Set([...Y].map(y=>y&1)).size===2){pairs++;bad+=+(Y.size!==2)}
  }
 }
 return{bits,relations,exact,stocks:B.size,multi,max,pairs,bad,hist,structure,sol}
}
function uniqueness(){
 let st={types:0,relations:0,exact:0,stocks:0,multi:0,maxSolutions:0,flexiblePairs:0,bad:0,propagationStates:0,propagationTrials:0,structure:{flex:0,bothBottom:0,allSpokes:0,uniform:0,rectangles:0,sharedPairs:0,disjointPairs:0}},table=[];
 for(let bits=0;bits<16;bits++){
  let A=exhaustiveOne(bits),B=propagateAll(bits);
  if(A.sol.size!==B.sol.size||[...A.sol].some(x=>!B.sol.has(x)))throw Error("independent solution set mismatch "+bits);
  st.types++;for(let k of ["relations","exact","stocks","multi","bad"])st[k]+=A[k];st.maxSolutions=Math.max(st.maxSolutions,A.max);st.flexiblePairs+=A.pairs;st.propagationStates+=B.states;st.propagationTrials+=B.trials;for(let k of Object.keys(st.structure))st.structure[k]+=A.structure[k];
  let {sol,...a}=A;table.push({...a,propagationStates:B.states,propagationTrials:B.trials})
 }
 if(st.maxSolutions>2||st.bad||st.structure.flex!==st.structure.bothBottom||st.structure.flex!==st.structure.allSpokes||st.multi!==st.structure.uniform||st.multi!==st.structure.rectangles)throw Error('uniqueness structure failed');return{st,table}
}

if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(uniqueness()));
