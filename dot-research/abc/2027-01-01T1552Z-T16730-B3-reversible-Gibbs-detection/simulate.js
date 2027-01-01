function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return n===undefined?x/4294967296:Math.floor(x/4294967296*n)}}

function simulateSweep(n,seed){
 const m=Math.floor(521*n/400),D=6,R=rng(seed),rankR=rng(seed^0xa8be31c7),lab=new Uint8Array(n),rank=new Float64Array(n),deg=new Int32Array(n),slots=new Int32Array(3*m);
 for(let v=0;v<n;v++){lab[v]=+(R(25)<13);rank[v]=rankR()}
 let weight=[0,4225,325,3925],proposals=0;
 for(let t=0;t<m;){let a=R(n),b=R(n),c=R(n);if(a===b||a===c||b===c)continue;proposals++;if(R(4225)>=weight[lab[a]+lab[b]+lab[c]])continue;slots[3*t]=a;slots[3*t+1]=b;slots[3*t+2]=c;deg[a]++;deg[b]++;deg[c]++;t++}
 let remain=new Uint8Array(n).fill(1),K=deg,keepSlot=new Uint8Array(m).fill(1),nv=0,nh=0,ne=0,profile=new Int32Array(4),rounds=[];
 for(let r=0;r<4;r++){
  let lostV=0,lostE=0;
  for(let v=0;v<n;v++)if(remain[v]&&K[v]<=1){remain[v]=0;lostV++}
  let newK=new Int32Array(n);
  for(let t=0;t<m;t++)if(keepSlot[t]){let a=slots[3*t],b=slots[3*t+1],c=slots[3*t+2];
   if(remain[a]&&remain[b]&&remain[c]){newK[a]++;newK[b]++;newK[c]++}else{if(K[a]!==1&&K[b]!==1&&K[c]!==1)throw Error("no unique leaf in removed slot");keepSlot[t]=0;lostE++}
  }
  K=newK;rounds.push({lostV,lostE})
 }
 for(let v=0;v<n;v++)if(remain[v]){nv++;nh+=lab[v]}
 let adj=Array.from({length:n},()=>[]);for(let t=0;t<m;t++)if(keepSlot[t]){let a=slots[3*t],b=slots[3*t+1],c=slots[3*t+2];ne++;profile[lab[a]+lab[b]+lab[c]]++;adj[a].push(t);adj[b].push(t);adj[c].push(t)}


 const limit=100000,low=new Uint8Array(n),cid=new Int32Array(n).fill(-1),component=[],pr=[12/25,13/25],f=[0,25/13,25/169,3925/2197],before=lab.slice();
 for(let v=0;v<n;v++)if(remain[v]&&K[v]<=3)low[v]=1;
 for(let root=0;root<n;root++)if(low[root]&&cid[root]<0){let W=[root],id=component.length;cid[root]=id;for(let i=0;i<W.length;i++)for(let t of adj[W[i]])for(let j=0;j<3;j++){let v=slots[3*t+j];if(low[v]&&cid[v]<0){cid[v]=id;W.push(v)}}component.push(W)}
 const blocks=[],assigned=new Uint8Array(n);let cyclicFallback=0,oversize=0,maxSize=0;
 for(let W of component){
  if(W.length>limit){oversize+=W.length;continue}let set=new Set(W),ts=new Set;for(let v of W)for(let t of adj[v])ts.add(t);
  let edgeCount=0;for(let t of ts){let k=0;for(let j=0;j<3;j++)k+=+set.has(slots[3*t+j]);edgeCount+=k-1}
  if(edgeCount!==W.length-1){cyclicFallback+=W.length;continue} // connected low-component; hyperedge star graph acyclic iff k-1 edges
  blocks.push({W,rank:rankR()});maxSize=Math.max(maxSize,W.length);for(let v of W)assigned[v]=1
 }
 for(let v=0;v<n;v++)if(remain[v]&&K[v]<=D&&!assigned[v]){blocks.push({W:[v],rank:rankR()});assigned[v]=1}
 blocks.sort((a,b)=>a.rank-b.rank);
 let logW=L=>{let z=0;for(let v=0;v<n;v++)if(remain[v])z+=Math.log(pr[L[v]]);for(let t=0;t<m;t++)if(keepSlot[t]){let j=0;for(let k=0;k<3;k++)j+=L[slots[3*t+k]];if(!f[j])throw Error("zero core weight");z+=Math.log(f[j])}return z};
 let oldLog=logW(lab),sumOld=0,sumNew=0,singleOld=0,multiOld=0,checkedSmall=0,maxSmallErr=0,updated=0,changed=0;
 function updateBlock(W){
  const k=W.length,index=new Map(W.map((v,i)=>[v,i])),ts=new Set;for(let v of W)for(let t of adj[v])ts.add(t);
  let unary=Array.from({length:k},(_,i)=>pr.slice()),fac=[],varAdj=Array.from({length:k},()=>[]);
  for(let t of ts){let ins=[],outside=0;for(let j=0;j<3;j++){let v=slots[3*t+j],i=index.get(v);if(i===undefined)outside+=lab[v];else ins.push(i)}if(ins.length===1){for(let x=0;x<2;x++)unary[ins[0]][x]*=f[outside+x]}else{let id=fac.length;fac.push({ins,outside});for(let i of ins)varAdj[i].push(id)}}
  // alternating bipartite tree order
  let vpar=new Int32Array(k).fill(-2),fpar=new Int32Array(fac.length).fill(-2),order=[0];vpar[0]=-1;
  for(let z=0;z<order.length;z++){let a=order[z];if(a>=0){for(let t of varAdj[a])if(t!==vpar[a]){if(fpar[t]!==-2)throw Error("cyclic block factor");fpar[t]=a;order.push(-t-1)}}else{let t=-a-1;for(let v of fac[t].ins)if(v!==fpar[t]){if(vpar[v]!==-2)throw Error("cyclic block var");vpar[v]=t;order.push(v)}}}
  if(order.length!==k+fac.length)throw Error("disconnected block");
  let vm=Array(k),fm=Array(fac.length);
  const norm=a=>{let s=a.reduce((x,y)=>x+y,0);if(!(s>0))throw Error("impossible boundary");return a.map(x=>x/s)};
  const childWeights=(t,x)=>{let F=fac[t],children=F.ins.filter(v=>v!==fpar[t]),weights=[];for(let z=0;z<(1<<children.length);z++){let w=f[x+F.outside+children.reduce((s,v,i)=>s+((z>>i)&1),0)];for(let i=0;i<children.length;i++)w*=vm[children[i]][(z>>i)&1];weights.push(w)}return{children,weights}};
  for(let z=order.length-1;z>=0;z--){let a=order[z];if(a>=0){let V=unary[a].slice();for(let t of varAdj[a])if(t!==vpar[a])for(let x=0;x<2;x++)V[x]*=fm[t][x];vm[a]=norm(V)}else{let t=-a-1;fm[t]=norm([0,1].map(x=>childWeights(t,x).weights.reduce((s,z)=>s+z,0)))}}
  const pick=w=>{let s=w.reduce((a,b)=>a+b,0),u=R()*s;for(let j=0;j<w.length;j++){if(u<w[j])return j;u-=w[j]}for(let i=w.length-1;i>=0;i--)if(w[i]>0)return i;throw Error("sample zero")};
  let old=Uint8Array.from(W,v=>lab[v]),neu=new Uint8Array(k);neu[0]=pick(vm[0]);let oldLP=Math.log(vm[0][old[0]]),newLP=Math.log(vm[0][neu[0]]);
  for(let a of order)if(a<0){let t=-a-1,v=fpar[t],O=childWeights(t,old[v]),N=childWeights(t,neu[v]),oi=O.children.reduce((s,w,i)=>s+(old[w]<<i),0),ni=pick(N.weights),os=O.weights.reduce((s,x)=>s+x,0),ns=N.weights.reduce((s,x)=>s+x,0);oldLP+=Math.log(O.weights[oi]/os);newLP+=Math.log(N.weights[ni]/ns);for(let i=0;i<N.children.length;i++)neu[N.children[i]]=(ni>>i)&1}
  if(!Number.isFinite(oldLP)||!Number.isFinite(newLP))throw Error("invalid block prob");
  if(k<=8){
   let M=0,ow=0,nw=0,oldMask=old.reduce((s,x,i)=>s+(x<<i),0),newMask=neu.reduce((s,x,i)=>s+(x<<i),0);
   for(let z=0;z<(1<<k);z++){let w=1;for(let i=0;i<k;i++)w*=unary[i][(z>>i)&1];for(let F of fac){let j=F.outside;for(let v of F.ins)j+=(z>>v)&1;w*=f[j]}M+=w;if(z===oldMask)ow=w;if(z===newMask)nw=w}
   let err=Math.max(Math.abs(oldLP-Math.log(ow/M)),Math.abs(newLP-Math.log(nw/M)));maxSmallErr=Math.max(maxSmallErr,err);checkedSmall++;if(err>1e-10)throw Error("brute block prob")
  }
  for(let i=0;i<k;i++){lab[W[i]]=neu[i];changed+=+(old[i]!==neu[i])}
  sumOld-=oldLP;sumNew-=newLP;if(k===1)singleOld-=oldLP;else multiOld-=oldLP;updated+=k;
 }
 for(let B of blocks)updateBlock(B.W);
 let newLog=logW(lab),balanceErr=Math.abs((oldLog-sumNew)-(newLog-sumOld));if(balanceErr>1e-6*Math.max(1,n/250000))throw Error("detailed balance mismatch "+balanceErr);
 let nh2=0,endProf=new Int32Array(4);for(let v=0;v<n;v++)if(remain[v])nh2+=lab[v];for(let t=0;t<m;t++)if(keepSlot[t]){let j=0;for(let k=0;k<3;k++)j+=lab[slots[3*t+k]];endProf[j]++}
 return{n,m,seed,proposals,rounds,coreV:nv/n,coreE:ne/n,startP:nh/nv,endP:nh2/nv,startProfile:Array.from(profile).map(x=>x/ne),endProfile:Array.from(endProf).map(x=>x/ne),maxSize,cyclicFallback,oversize,blockCount:blocks.length,updated,changed,reverseSurprise:sumOld/n,forwardSurprise:sumNew/n,single:singleOld/n,multi:multiOld/n,oldLog:oldLog/n,newLog:newLog/n,lowerExponent:(oldLog+sumOld)/n,balanceErr,checkedSmall,maxSmallErr}
}
function simPacket(mode){let sizes=mode==="small"?[5000,20000]:[5000,20000,100000,250000],rep=mode==="small"?2:5,rows=[],examples=[];
 for(let n of sizes){let L=[];for(let i=0;i<rep;i++){let W=simulateSweep(n,(0x836bd2a3+Math.imul(n,1049)+Math.imul(i+1,0x9e3779b9))>>>0);L.push(W);if(i===0)examples.push(W)}
 let avg=k=>L.reduce((s,x)=>s+x[k],0)/rep;rows.push({n,rep,coreV:avg("coreV"),coreE:avg("coreE"),startP:avg("startP"),endP:avg("endP"),startProfile:Array.from({length:4},(_,i)=>L.reduce((s,x)=>s+x.startProfile[i],0)/rep),endProfile:Array.from({length:4},(_,i)=>L.reduce((s,x)=>s+x.endProfile[i],0)/rep),maxSize:Math.max(...L.map(x=>x.maxSize)),cyclicFallback:L.reduce((s,x)=>s+x.cyclicFallback,0),blockCount:avg("blockCount"),updated:avg("updated"),changed:L.reduce((s,x)=>s+x.changed,0),reverseEntropy:avg("reverseSurprise"),forwardEntropy:avg("forwardSurprise"),singleEntropy:avg("single"),multiEntropy:avg("multi"),lowerExponent:avg("lowerExponent"),maxBalanceError:Math.max(...L.map(x=>x.balanceErr)),checkedSmall:L.reduce((s,x)=>s+x.checkedSmall,0),maxSmallErr:Math.max(...L.map(x=>x.maxSmallErr))})
 }return{rows,examples}
}
console.log(JSON.stringify(simPacket(process.argv[2]||"small"),null,2))
