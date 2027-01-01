d&1)),...A]
  }else{
   let Q=runs(M,S[v-N]),W=[];
   for(let B of Q){
    // sources=0 -> incoming odd, sinks=1 -> outgoing even
    let L=A.filter(d=>(d&1)===(1-B.s)&&sub(lbl(d),B.L));
    let left=d=>Math.min(...lbl(d).map(x=>B.L.indexOf(x)));
    L.sort((a,b)=>left(a)-left(b));chk(L.length>0&&L.every((d,i)=>!i||left(L[i-1])<left(d)),"nonempty distinct blocks");
    W.push(...L)
   }
   chk(W.length===A.length&&new Set(W).size===A.length,"run nesting");rot[v]=W
  }
 }
 let seen=new Set,F=[];
 for(let d0 of rot.flat())if(!seen.has(d0)){
  let d=d0,w=0,W=[];
  do{chk(!seen.has(d));seen.add(d);W.push(d);w+=delta(d);let R=rot[end(d^1)];d=R[(R.indexOf(d^1)+1)%R.length]}while(d!==d0);
  F.push({W,w})
 }
 let Z0=F.filter(f=>f.w===0),Z1=F.filter(f=>f.w!==0);chk(V-E.length+Z0.length===0&&Z1.length===2&&Z1.every(f=>Math.abs(f.w)===1&&f.W.every(d=>keyD(d)==="rim")),"annular euler "+JSON.stringify({V,e:E.length,F}));
 // Involution acts on period indices: q(v,k)=(v',m_v-k).
 let tauV=Array(V),tauK=Array(V);
 for(let v=0;v<V;v++){
  if(v<N){tauV[v]=v^1;tauK[v]=M.tauShift[v];continue}
  let R=S[v-N],q=norm(R.Y.map(M.tau),R.X.map(M.tau));tauV[v]=index.get(kR(q.R));tauK[v]=q.k;chk(tauV[v]!==undefined&&tauV[v]!==v,"free dual R")
 }
 chk(tauV.every((w,v)=>tauV[w]===v&&tauK[w]===tauK[v]),"period involution");
 let tauD=Array(2*E.length);
 for(let i=0;i<E.length;i++){
  let {a,b,k,kind}=E[i],u=tauV[a],v=tauV[b],l=tauK[b]-k-tauK[a],j=-1,flip;
  if(kind==="rim"){j=E.findIndex(e=>e.kind===kind&&e.a===u&&e.b===v&&e.k===l);flip=0}
  else{j=E.findIndex(e=>e.kind===kind&&e.a===v&&e.b===u&&e.k===-l);flip=1}
  chk(j>=0&&j!==i,"free dual edge "+JSON.stringify({i,a,b,k,kind,u,v,l}));
  tauD[2*i]=2*j+flip;tauD[2*i+1]=2*j+1-flip
 }
 const cyclic=(A,B)=>A.length===B.length&&A.every((x,i)=>x===B[(B.indexOf(A[0])+i)%B.length]);
 chk(tauD.every((e,d)=>tauD[e]===d),"dual dart involution");
 for(let v=0;v<V;v++)chk(cyclic(rot[v].map(d=>tauD[d]),rot[tauV[v]]),"dual rotation");
 // Compare each base orbit once and quotient its rotation before expanding stars.
 let baseV=Array(V),rep=[];
 for(let v=0;v<V;v++)if(baseV[v]===undefined){let i=rep.length;rep.push(v);baseV[v]=baseV[tauV[v]]=i}
 chk(rep.slice(0,n).every((v,i)=>v===2*i),"old orbit order");
 let bD=Array(2*E.length),bE=[],bR=Array.from({length:rep.length},()=>[]);
 for(let e=0;e<E.length;e++)if(bD[2*e]===undefined){
  let i=bE.length,{a,b,kind}=E[e],s=a<N?0:+(rep[baseV[a]]!==a),t=b<N?0:+(rep[baseV[b]]===b);
  // in rep outgoing uses sign0, incoming sign1; mate reverses.
  bE.push({a:baseV[a],b:baseV[b],s,t,kind});
  bD[2*e]=bD[tauD[2*e]]=2*i;bD[2*e+1]=bD[tauD[2*e+1]]=2*i+1
 }
 for(let i=0;i<rep.length;i++)bR[i]=rot[rep[i]].map(d=>bD[d]);
 
 // Reroute the entire old fan, not merely residual edges, through one full star pair.
 for(let a=0;a<n;a++)if(Z.Z>>a&1){
  let W=bR[a].filter(d=>bE[d>>1].kind!=="rim"),rim=bR[a].filter(d=>bE[d>>1].kind==="rim"),v=bR.length,j=bE.length;
  chk(W.some(d=>bE[d>>1].kind==="res"),"selected star nonempty residual");
  for(let d of W){let e=bE[d>>1];if(d&1){chk(e.b===a);e.b=v;e.t=0}else{chk(e.a===a);e.a=v;e.s=0}}
  bE.push({a,b:v,s:0,t:1,kind:"comp"});bR[a]=[...rim,2*j];bR.push([2*j+1,...W])
 }
 chk(bE.every(e=>e.kind==="rim"||e.a>=n||e.b>=n),"no old-old comp");
 let pr=[],pe=[],match=[],pmap=new Map,physicalOld=[],Pmeta=[];
 function pv(){let x=pr.length;pr.push([]);return x}
 function edge(a,b,kind){let i=pe.length;pe.push({a,b,kind});if(kind==="match")match.push([a,b]);return i}
 function dart(i,a){return 2*i+(pe[i].a===a?0:1)}
 const bit=d=>d&1?bE[d>>1].t:bE[d>>1].s;
 for(let x=0;x<bR.length;x++){
  if(x<n){let p=pv();physicalOld.push(p);for(let d of bR[x])pmap.set(d,p);Pmeta.push({poles:[p],groups:[bR[x]],ring:null});continue}
  let W=bR[x],i=W.findIndex((d,i)=>bit(d)===0&&bit(W[(i+W.length-1)%W.length])===1);chk(i>=0,"two macro signs");
  W=W.slice(i).concat(W.slice(0,i));let B=[];
  for(let d of W){if(!B.length||bit(B.at(-1)[0])!==bit(d))B.push([]);B.at(-1).push(d)}
  chk(B.length%2===0&&B.length>=2,"valid runs");
  let P=B.map(()=>pv());for(let j=0;j<B.length;j++)for(let d of B[j])pmap.set(d,P[j]);let ring=[];
  if(B.length===2)ring.push(edge(P[0],P[1],"match"));
  else for(let j=0;j<B.length;j++)ring.push(edge(P[j],P[(j+1)%P.length],j%2===0?"match":"comp"));
  Pmeta.push({poles:P,groups:B,ring})
 }
 let em=bE.map((e,i)=>edge(pmap.get(2*i),pmap.get(2*i+1),e.kind));
 for(let {poles,groups,ring} of Pmeta)for(let j=0;j<poles.length;j++){
  let p=poles[j],A=groups[j].map(d=>dart(em[d>>1],p));
  if(!ring)pr[p]=A;
  else if(poles.length===2)pr[p]=[dart(ring[0],p),...A];
  else pr[p]=[dart(ring[(j+poles.length-1)%poles.length],p),...A,dart(ring[j],p)]
 }
 let faces=[],seenP=new Set;
 for(let d0 of pr.flat())if(!seenP.has(d0)){
  let d=d0,W=[];do{chk(!seenP.has(d));seenP.add(d);W.push(d);let e=pe[d>>1],b=d&1?e.a:e.b,R=pr[b];d=R[(R.indexOf(d^1)+1)%R.length]}while(d!==d0);faces.push(W)
 }
 chk(pr.length-pe.length+faces.length===2,"actual plane Euler");
 let outer=faces.find(W=>W.length===n&&W.every(d=>pe[d>>1].kind==="rim"));chk(outer,"actual exterior");
 let order=outer.map(d=>physicalOld.indexOf(d&1?pe[d>>1].b:pe[d>>1].a)),i0=order.indexOf(0);
 chk(order.every((x,i)=>x===((i-i0+n)%n))||order.every((x,i)=>x===((i0-i+n)%n)),"actual old order "+order);
 let mate=Array(pr.length).fill(-1),adj=Array.from({length:pr.length},()=>[]),H=[];
 for(let[a,b]of match){mate[a]=b;mate[b]=a}
 for(let e of pe)if(e.kind!=="match"&&e.kind!=="rim"){adj[e.a].push(e.b);adj[e.b].push(e.a)}
 for(let a=0;a<n;a++){
  let x=physicalOld[a],Q=[x],seen=new Set(Q),R=new Set;
  for(let v of Q)for(let y of adj[v]){
   if(mate[y]<0){let b=physicalOld.indexOf(y);chk(b>=0&&b!==a,"no self");R.add(b);continue}
   let w=mate[y];if(!seen.has(w)){seen.add(w);Q.push(w)}
  }
  for(let b of R)if(a<b)H.push([a,b])
 }
 const key=e=>e.join(",");
 chk(H.length===M.H.length&&M.H.every(e=>H.some(f=>key(e)===key(f))),"exact actual H");
 chk(match.length===Z.ns+Z.c,"exact paid");
 return {E,rot,F,tauV,tauK,tauD,rep,bD,bE,bR,pr,pe,match,stat:{vertices:V,edges:E.length,faces:F.length,baseHidden:rep.length-n,paid:match.length,physicalDarts:pe.length*2}}

}


function corePacket(mode,priceTable){
 let stats={stocks:0,homotopyAssignments:0,flags:0,vertices:0,edges:0,faces:0,paid:0,physicalDarts:0,bestPrice:{},mismatch:0,timeout:0},examples=[];
 let maxN=mode==="small"?5:6,cap=mode==="small"?1000:20000;
 for(let n=4;n<=maxN;n++){
  let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
  for(let z=0;z<1<<E.length;z++){
   let H=E.filter((_,i)=>z>>i&1),A=spineCSP(n,H,{maxB:2});if(A.b!==2||!A.ok||!A.D)continue;
   stats.stocks++;let Q=exactAll(A,cap);if(Q.timeout){stats.timeout++;continue}
   let best=99;for(let X of Q.sol){
    stats.homotopyAssignments++;let M=annular(n,H,A,X),D=priceData(M),P;
    try{P=optPrice(M,D,Z=>{let C=periodicCore(M,Z);stats.flags++;for(let a of ["vertices","edges","faces","paid","physicalDarts"])stats[a]+=C.stat[a];if(!examples.some(e=>e.kind==="nonstar")&&Z.S.length)examples.push({kind:"nonstar",n,H,X,Z,C});if(!examples.some(e=>e.kind==="split")&&Z.split.length)examples.push({kind:"split",n,H,X,Z,C});if(!examples.some(e=>e.kind==="large")&&Z.ns>=4)examples.push({kind:"large",n,H,X,Z,C})})}
    catch(e){return {stats,fail:{n,z,H,X,error:String(e),stack:e.stack,D}}}
    best=Math.min(best,P.price)
   }
   if(n===5&&best!==priceTable[z].price){stats.mismatch++;return{stats,fail:{n,z,H,best,actual:priceTable[z].price}}}
   let k=n+"_"+best;stats.bestPrice[k]=(stats.bestPrice[k]||0)+1
  }
 }return {stats,examples}
}

const oldPrice5=[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,null,null,1,2,null,null,2,2,null,null,2,2,null,null,1,1,null,null,2,2,1,2,2,2,null,null,2,2,2,2,1,1,null,null,null,null,null,null,1,2,null,null,null,null,null,null,1,1,null,null,null,null,null,null,2,2,1,2,null,null,null,null,1,1,null,null,null,null,null,null,2,2,null,null,1,2,null,null,1,1,null,null,null,null,null,null,2,2,null,null,2,2,1,2,1,2,1,2,1,2,2,2,2,2,2,2,2,2,2,2,1,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,1,2,null,1,1,2,null,2,2,2,null,2,2,2,null,2,2,2,null,2,2,2,2,3,3,3,null,3,3,3,3,3,2,2,null,null,null,null,null,null,2,3,null,null,null,null,null,null,2,2,null,null,null,null,null,null,2,3,2,3,null,null,null,null,2,2,null,null,null,null,null,null,2,3,null,null,2,3,null,null,2,2,null,null,null,null,null,null,3,3,null,null,2,3,2,3,1,2,1,2,null,null,null,null,1,2,2,2,null,null,null,null,1,2,1,2,null,null,null,null,2,2,2,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,2,null,1,null,null,null,null,1,2,null,2,null,null,null,null,2,2,null,2,null,null,null,null,2,2,2,3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,2,1,2,null,null,null,null,2,2,2,2,1,2,2,2,1,2,1,2,null,null,null,null,2,2,2,2,2,2,2,3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,2,null,2,null,null,null,null,2,3,null,3,null,null,null,null,2,2,null,2,null,null,null,null,2,3,2,3,null,null,null,null,1,2,null,1,null,null,null,null,2,2,null,2,1,2,null,2,2,2,null,2,null,null,null,null,3,3,null,3,2,2,2,3,1,2,2,2,1,2,2,2,1,2,2,2,2,2,2,2,2,2,2,3,2,2,2,3,2,2,2,3,3,3,3,3,1,2,null,null,1,2,null,null,2,2,null,null,2,2,null,null,2,2,null,null,2,2,2,3,2,2,null,null,3,3,2,3,1,2,null,null,null,1,null,null,1,2,null,null,null,2,null,null,2,2,null,null,null,2,null,null,2,2,2,3,null,3,null,null,2,2,null,null,null,2,null,null,2,2,null,null,2,3,null,null,2,2,null,null,null,2,null,null,2,2,null,null,3,3,2,3,1,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,2,2,2,3,2,3,2,3,3,3,3,3,1,2,null,2,1,2,null,2,2,2,null,2,2,2,null,3,2,2,null,3,2,2,2,3,3,3,null,3,3,3,3,3,2,2,null,null,null,2,null,null,2,3,null,null,null,3,null,null,2,2,null,null,null,2,null,null,2,3,2,3,null,3,null,null,2,2,null,null,null,2,null,null,2,3,null,null,2,3,null,null,2,2,null,null,null,3,null,null,3,3,null,null,3,3,2,3,1,2,2,2,null,null,1,2,1,2,2,2,null,null,2,2,2,2,2,3,null,null,2,2,2,2,2,3,null,null,3,3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,2,null,null,null,null,1,2,2,2,null,null,null,null,2,2,1,2,null,2,null,null,null,1,1,2,null,2,null,null,null,2,2,2,null,3,null,null,null,2,2,2,2,3,null,null,null,3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,2,null,null,null,null,null,2,2,3,null,null,null,null,2,3,2,3,2,3,null,null,2,3,2,3,2,3,2,3,3,3,2,3,2,3,null,null,2,3,2,3,2,3,3,3,3,3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,3,null,null,null,null,2,3,3,3,null,null,null,null,3,3,2,3,null,2,null,null,null,2,2,3,null,3,null,null,null,3,2,3,null,3,null,null,null,2,2,3,3,3,null,null,null,3,2,3,null,2,null,null,null,2,2,3,null,2,2,3,null,3,3,3,null,3,null,null,null,3,3,3,null,3,3,3,3,4].map(price=>({price}));
if(typeof module!=="undefined"&&require.main===module) console.log(JSON.stringify(corePacket(process.argv[2]||"default",oldPrice5)));
