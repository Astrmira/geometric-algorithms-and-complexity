function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return n===undefined?x/4294967296:Math.floor(x/4294967296*n)}}

function simulateComponents(n,seed){
 const m=Math.floor(1309*n/1000),D=3,R=rng(seed),rankR=rng(seed^0xa8be31c7),lab=new Uint8Array(n),rank=new Float64Array(n),deg=new Int32Array(n),slots=new Int32Array(3*m);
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

 const limit=100000,low=new Uint8Array(n),cid=new Int32Array(n).fill(-1),local=new Int32Array(n).fill(-1),component=[],eligibleByDegree=Array(4).fill(0),pairByDegree=Array.from({length:4},()=>Array(4).fill(0)),lostByDegree=Array(4).fill(0),f=[0,25/13,25/169,3925/2197],pr=[12/25,13/25];
 for(let v=0;v<n;v++)if(remain[v]&&K[v]<=D){low[v]=1;eligibleByDegree[K[v]]++}
 let sizeHistogram={},maxSize=0,sizeSum=0,active=0;
 for(let root=0;root<n;root++)if(low[root]&&cid[root]<0){let W=[root],id=component.length;cid[root]=id;for(let i=0;i<W.length;i++)for(let t of adj[W[i]])for(let j=0;j<3;j++){let v=slots[3*t+j];if(low[v]&&cid[v]<0){cid[v]=id;W.push(v)}}component.push(W);W.sort((a,b)=>rank[a]-rank[b]||a-b);for(let i=0;i<W.length;i++)local[W[i]]=i;sizeHistogram[W.length]=(sizeHistogram[W.length]||0)+1;maxSize=Math.max(maxSize,W.length);sizeSum+=W.length**2;if(W.length<=limit)active+=W.length;else for(let v of W)lostByDegree[K[v]]++}
 let templates=new Map,logfac=new Float64Array(n+1);for(let v=1;v<=n;v++)logfac[v]=logfac[v-1]+Math.log(v);
 const template=(id,W,L)=>{
  let ts=new Set;for(let v of W)for(let t of adj[v])ts.add(t);
  let arr=[];for(let t of ts){let inside=[],outside=0;for(let j=0;j<3;j++){let v=slots[3*t+j];if(cid[v]===id)inside.push(local[v]);else{if(low[v])throw Error("cross-component slot");outside+=L[v]}}
   inside.sort((a,b)=>a-b);arr.push(inside.join(".")+":"+outside)}
  return W.length+"|"+arr.sort().join(";")
 };
 let singletonSurprise=0;const single=(v)=>{let w=pr.slice();for(let t of adj[v]){let j=0;for(let k=0;k<3;k++){let u=slots[3*t+k];if(u!==v)j+=lab[u]}for(let x=0;x<2;x++)w[x]*=f[x+j]}if(w[lab[v]]<=0)throw Error("truth zero");return Math.log((w[0]+w[1])/w[lab[v]])};
 for(let id=0;id<component.length;id++){let W=component[id];if(W.length>limit)continue;for(let v of W)singletonSurprise+=single(v);let key=template(id,W,lab),state=W.map(v=>lab[v]).join(""),G=templates.get(key)||[];G.push({id,state});templates.set(key,G)}
 let copy=lab.slice(),changed=0,orbit=0,groupsWithChange=0;
 for(let [key,G]of templates){let hist=new Map;for(let x of G)hist.set(x.state,(hist.get(x.state)||0)+1);orbit+=logfac[G.length]-[...hist.values()].reduce((s,x)=>s+logfac[x],0);if(hist.size>1)groupsWithChange++;
   let S=G.map(x=>x.state);for(let i=S.length-1;i>0;i--){let j=R(i+1);[S[i],S[j]]=[S[j],S[i]]}
   for(let i=0;i<G.length;i++){let W=component[G[i].id],z=S[i];for(let j=0;j<W.length;j++){let x=+z[j];copy[W[j]]=x;changed+=+(x!==lab[W[j]])}}
 }
 for(let [key,G] of templates)for(let x of G)if(template(x.id,component[x.id],copy)!==key)throw Error("unstable template");
 let newProf=new Int32Array(4),nh2=0;for(let v=0;v<n;v++)if(remain[v])nh2+=copy[v];for(let t=0;t<m;t++)if(keepSlot[t]){let a=slots[3*t],b=slots[3*t+1],c=slots[3*t+2];newProf[copy[a]+copy[b]+copy[c]]++}if(profile.some((v,i)=>v!==newProf[i])||nh!==nh2)throw Error("orbit invariance");
 let par=Int32Array.from({length:n},(_,i)=>i),find=x=>{while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x},pairCount=0,cyclePruned=0,pointMI=0,multiShared=0;
 function pairPoint(u,v){
   let W=[[0,0],[0,0]],ts=new Set([...adj[u],...adj[v]]),shared=0;for(let t of ts){if(adj[u].includes(t)&&adj[v].includes(t))shared++}if(shared!==1)multiShared++;
   for(let x=0;x<2;x++)for(let y=0;y<2;y++){let w=pr[x]*pr[y];for(let t of ts){let j=0;for(let k=0;k<3;k++){let z=slots[3*t+k];j+=z===u?x:z===v?y:lab[z]}w*=f[j]}W[x][y]=w}
   let x=lab[u],y=lab[v],total=W[0][0]+W[0][1]+W[1][0]+W[1][1];if(W[x][y]<=0)throw Error("truth pair zero");return Math.log(W[x][y]*total/((W[x][0]+W[x][1])*(W[0][y]+W[1][y])))
 }
 for(let t=0;t<m;t++)if(keepSlot[t]){let P=[];for(let j=0;j<3;j++){let v=slots[3*t+j];if(low[v]&&component[cid[v]].length<=limit)P.push(v)}P.sort((a,b)=>rank[a]-rank[b]||a-b);for(let j=1;j<P.length;j++){let u=P[0],v=P[j],a=find(u),b=find(v);if(a===b){cyclePruned++;continue}par[a]=b;pairCount++;pairByDegree[K[u]][K[v]]+=.5;pairByDegree[K[v]][K[u]]+=.5;pointMI+=pairPoint(u,v)}}
 if(pairCount!==active-[...templates.values()].reduce((s,G)=>s+G.length,0))throw Error("not spanning forest");
 return{n,m,seed,proposals,rounds,coreV:nv/n,coreE:ne/n,coreP:nh/nv,profile:Array.from(profile).map(x=>x/ne),eligible:eligibleByDegree.map(x=>x/n),lost:lostByDegree.map(x=>x/n),maxSize,sizeSum:sizeSum/n,componentCount:component.length,active,templates:templates.size,groupsWithChange,orbit:orbit/n,singletonSurprise:singletonSurprise/n,pairCount,pairByDegree:pairByDegree.map(A=>A.map(x=>x/n)),pointMI:pointMI/n,cyclePruned,multiShared,changed}
}
function simPacket(mode){let sizes=mode==="small"?[5000,20000]:[5000,20000,100000,250000],rep=mode==="small"?2:5,rows=[],examples=[];
 for(let n of sizes){let L=[];for(let i=0;i<rep;i++){let W=simulateComponents(n,(0x836bd2a3+Math.imul(n,1049)+Math.imul(i+1,0x9e3779b9))>>>0);L.push(W);if(i===0)examples.push(W)}
 let avg=k=>L.reduce((s,x)=>s+x[k],0)/rep;rows.push({n,rep,coreV:avg("coreV"),coreE:avg("coreE"),coreP:avg("coreP"),eligible:Array.from({length:4},(_,i)=>L.reduce((s,x)=>s+x.eligible[i],0)/rep),profile:Array.from({length:4},(_,i)=>L.reduce((s,x)=>s+x.profile[i],0)/rep),sizeSum:avg("sizeSum"),maxSize:Math.max(...L.map(x=>x.maxSize)),active:avg("active"),lost:L.reduce((s,x)=>s+x.lost.reduce((a,b)=>a+b,0),0)/rep,templates:avg("templates"),groupsWithChange:avg("groupsWithChange"),orbit:avg("orbit"),singleEntropy:avg("singletonSurprise"),pairEntropy:avg("pointMI"),changed:L.reduce((s,x)=>s+x.changed,0),cyclePruned:L.reduce((s,x)=>s+x.cyclePruned,0),multiShared:L.reduce((s,x)=>s+x.multiShared,0)})
 }return{rows,examples}
}
console.log(JSON.stringify(simPacket(process.argv[2]||"small"),null,2))
