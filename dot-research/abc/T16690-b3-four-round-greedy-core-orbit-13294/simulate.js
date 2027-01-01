function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return n===undefined?x/4294967296:Math.floor(x/4294967296*n)}}

function simulateCore(n,seed){
 const m=Math.floor(6647*n/5000),D=6,R=rng(seed),rankR=rng(seed^0xa8be31c7),lab=new Uint8Array(n),rank=new Float64Array(n),deg=new Int32Array(n),slots=new Int32Array(3*m);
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
 const I=new Uint8Array(n),eligible=[];for(let v=0;v<n;v++)if(remain[v]&&K[v]<=D)eligible.push(v);
 eligible.sort((a,b)=>K[a]-K[b]||rank[a]-rank[b]||a-b);let blocked=new Uint8Array(n);
 for(let v of eligible)if(!blocked[v]){I[v]=1;for(let t of adj[v])for(let j=0;j<3;j++)blocked[slots[3*t+j]]=1}
 let N=new Uint8Array(3*n);
 for(let t=0;t<m;t++)if(keepSlot[t]){let a=slots[3*t],b=slots[3*t+1],c=slots[3*t+2];if(I[a]+I[b]+I[c]>1)throw Error("not independent core");
  if(I[a])N[3*a+lab[b]+lab[c]]++;if(I[b])N[3*b+lab[a]+lab[c]]++;if(I[c])N[3*c+lab[a]+lab[b]]++}
 let G=new Map,selected=Array(D+1).fill(0),hs=Array(D+1).fill(0),logs=new Float64Array(n+1);for(let i=1;i<=n;i++)logs[i]=logs[i-1]+Math.log(i);
 for(let v=0;v<n;v++)if(I[v]){let d=K[v],key=[d,N[3*v],N[3*v+1],N[3*v+2]].join(),L=G.get(key)||[];if(N[3*v]+N[3*v+1]+N[3*v+2]!==d)throw Error("signature");L.push(v);G.set(key,L);selected[d]++}
 let copy=lab.slice(),changed=0,counts=[];
 for(let [key,L]of G){let d=+key.split(",")[0],h=L.reduce((a,v)=>a+lab[v],0);hs[d]+=logs[L.length]-logs[h]-logs[L.length-h];counts.push([key,L.length-h,h]);
  let V=L.map(v=>lab[v]);for(let i=V.length-1;i>0;i--){let j=R(i+1);[V[i],V[j]]=[V[j],V[i]]}for(let i=0;i<L.length;i++){copy[L[i]]=V[i];changed+=+(copy[L[i]]!==lab[L[i]])}}
 let newProf=new Int32Array(4),nh2=0;for(let v=0;v<n;v++)if(remain[v])nh2+=copy[v];for(let t=0;t<m;t++)if(keepSlot[t]){let a=slots[3*t],b=slots[3*t+1],c=slots[3*t+2];newProf[copy[a]+copy[b]+copy[c]]++}
 if(profile.some((v,i)=>v!==newProf[i])||nh!==nh2)throw Error("core orbit invariance");
 let c=6647/5000,lambda=3*c,p=13/25,q=12/25,x=1,xp=1;for(let r=0;r<4;r++){xp=x;x=1-Math.exp(-lambda*x*x)}
 let a=lambda*x*x,b=lambda*xp*xp-a,pa=Math.exp(-a),pb=Math.exp(-b),mu=[],nu=[],s=[],surv=1;
 for(let d=0;d<=D;d++){mu.push(d===0?pa*(1-pb*(1+b)):d===1?pa*(1-pb):pa);pa*=a/(d+1)}
 pa=Math.exp(-a);for(let d=1;d<=D;d++){nu.push(pa*(d===1?1-pb:1)/x);pa*=a/d}
 for(let d=0;d<=D;d++){if(!d)s.push(mu[0]);else{let w=nu[d-1],A=surv,k=2*d-3;if(d===1)surv-=w;else surv=(A**(-k)+k*w)**(-1/k);s.push(mu[d]*(A**3-surv**3)/(3*w))}}
 let r0=[0,24/25,1/25],r1=[144/325,24/325,157/325],fact=d=>{let r=1;for(let i=2;i<=d;i++)r*=i;return r};
 let empirical=new Map(counts.map(([k,a,b])=>[k,[a/n,b/n]])),l1=0;
 for(let d=0;d<=D;d++)for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++){let k=d-i-j,C=fact(d)/(fact(i)*fact(j)*fact(k)),u=s[d]*q*C*r0[0]**i*r0[1]**j*r0[2]**k,v=s[d]*p*C*r1[0]**i*r1[1]**j*r1[2]**k,key=[d,i,j,k].join(),[A,B]=empirical.get(key)||[0,0];l1+=Math.abs(A-u)+Math.abs(B-v)}
 return{n,m,seed,proposals,rounds,coreV:nv/n,coreE:ne/n,coreP:nh/nv,profile:Array.from(profile).map(x=>x/ne),selected:selected.map(x=>x/n),entropy:hs.map(x=>x/n),Lambda:hs.reduce((a,b)=>a+b,0)/n,changed,l1,counts}
}
function simPacket(mode){let sizes=mode==="small"?[5000,20000]:[5000,20000,100000,250000],rep=mode==="small"?2:5,rows=[],examples=[];
 for(let n of sizes){let L=[];for(let i=0;i<rep;i++){let W=simulateCore(n,(0x836bd2a3+Math.imul(n,1049)+Math.imul(i+1,0x9e3779b9))>>>0);L.push(W);if(i===0)examples.push(W)}
  let avg=k=>L.reduce((s,x)=>s+x[k],0)/rep;rows.push({n,rep,coreV:avg("coreV"),coreE:avg("coreE"),coreP:avg("coreP"),profile:Array.from({length:4},(_,i)=>L.reduce((s,x)=>s+x.profile[i],0)/rep),selected:Array.from({length:7},(_,i)=>L.reduce((s,x)=>s+x.selected[i],0)/rep),Lambda:avg("Lambda"),l1:avg("l1"),changed:L.reduce((s,x)=>s+x.changed,0)})
 }return{rows,examples}
}
console.log(JSON.stringify(simPacket(process.argv[2]||"small"),null,2))
