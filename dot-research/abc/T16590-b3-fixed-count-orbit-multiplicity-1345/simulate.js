function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return n===undefined?x/4294967296:Math.floor(x/4294967296*n)}}
function simulate(n,seed){
 const m=Math.floor(269*n/200),D=4,R=rng(seed),rankR=rng(seed^0xa8be31c7),lab=new Uint8Array(n),rank=new Float64Array(n),deg=new Int32Array(n),slots=new Int32Array(3*m);
 for(let v=0;v<n;v++){lab[v]=+(R(25)<13);rank[v]=rankR()}
 let weight=[0,4225,325,3925],proposals=0;
 for(let t=0;t<m;){let a=R(n),b=R(n),c=R(n);if(a===b||a===c||b===c)continue;proposals++;if(R(4225)>=weight[lab[a]+lab[b]+lab[c]])continue;slots[3*t]=a;slots[3*t+1]=b;slots[3*t+2]=c;deg[a]++;deg[b]++;deg[c]++;t++}
 const I=new Uint8Array(n);for(let v=0;v<n;v++)I[v]=+(deg[v]<=D);const lt=(u,v)=>deg[u]<deg[v]||deg[u]===deg[v]&&(rank[u]<rank[v]||rank[u]===rank[v]&&u<v);
 let N=new Uint8Array(3*n),profile=new Int32Array(4);
 for(let t=0;t<m;t++){let a=slots[3*t],b=slots[3*t+1],c=slots[3*t+2],j=lab[a]+lab[b]+lab[c];profile[j]++;if(lt(b,a)||lt(c,a))I[a]=0;if(lt(a,b)||lt(c,b))I[b]=0;if(lt(a,c)||lt(b,c))I[c]=0}
 for(let t=0;t<m;t++){let a=slots[3*t],b=slots[3*t+1],c=slots[3*t+2];if(I[a]+I[b]+I[c]>1)throw Error("not independent");
  if(I[a])N[3*a+lab[b]+lab[c]]++;if(I[b])N[3*b+lab[a]+lab[c]]++;if(I[c])N[3*c+lab[a]+lab[b]]++;
 }
 let G=new Map,selected=Array(5).fill(0),hs=Array(5).fill(0),logs=new Float64Array(n+1);
 for(let i=1;i<=n;i++)logs[i]=logs[i-1]+Math.log(i);
 for(let v=0;v<n;v++)if(I[v]){let d=deg[v],key=[d,N[3*v],N[3*v+1],N[3*v+2]].join(),L=G.get(key)||[];if(N[3*v]+N[3*v+1]+N[3*v+2]!==d)throw Error("signature");L.push(v);G.set(key,L);selected[d]++}
 let copy=lab.slice(),checked=0,counts=[];
 for(let [key,L]of G){let d=+key.split(",")[0],h=L.reduce((a,v)=>a+lab[v],0);if(h<0||h>L.length)throw Error("count");hs[d]+=logs[L.length]-logs[h]-logs[L.length-h];counts.push([key,L.length-h,h]);
  // Shuffle actual binary labels only inside selected groups.
  let V=L.map(v=>lab[v]);for(let i=V.length-1;i>0;i--){let j=R(i+1);[V[i],V[j]]=[V[j],V[i]]}for(let i=0;i<L.length;i++){copy[L[i]]=V[i];checked+=+(copy[L[i]]!==lab[L[i]])}
 }
 let newProf=new Int32Array(4);for(let t=0;t<m;t++){let a=slots[3*t],b=slots[3*t+1],c=slots[3*t+2];newProf[copy[a]+copy[b]+copy[c]]++}
 if(profile.some((v,i)=>v!==newProf[i])||lab.reduce((a,b)=>a+b,0)!==copy.reduce((a,b)=>a+b,0))throw Error("permutation invariance");
 for(let [key,l,h]of counts){let L=G.get(key),h2=L.reduce((a,v)=>a+copy[v],0);if(h!==h2)throw Error("group counts")}
 // exact predicted expected profile vector from local limit, compared by aggregate TV-like l1.
 let lam=3*269/200,p=13/25,q=12/25,r0=[0,24/25,1/25],r1=[144/325,24/325,157/325],fact=d=>{let p=1;for(let i=2;i<=d;i++)p*=i;return p},pm=d=>Math.exp(-lam)*lam**d/fact(d),s=d=>{if(!d)return pm(0);let T=1;for(let i=0;i<d;i++)T-=pm(i);let prev=pm(d-1);return pm(d)*((T+prev)**(2*d+1)-T**(2*d+1))/((2*d+1)*prev)};
 let empirical=new Map(counts.map(([k,a,b])=>[k,[a/n,b/n]])),l1=0,maxDev=0,pred=[];
 for(let d=0;d<=4;d++)for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++){let k=d-i-j,C=fact(d)/(fact(i)*fact(j)*fact(k)),u=s(d)*q*C*r0[0]**i*r0[1]**j*r0[2]**k,v=s(d)*p*C*r1[0]**i*r1[1]**j*r1[2]**k,key=[d,i,j,k].join(),[a,b]=empirical.get(key)||[0,0];l1+=Math.abs(a-u)+Math.abs(b-v);maxDev=Math.max(maxDev,Math.abs(a-u),Math.abs(b-v));pred.push([key,u,v])}
 return{n,m,seed,proposals,high:lab.reduce((a,b)=>a+b,0),profile:Array.from(profile),selected:selected.map(x=>x/n),entropy:hs.map(x=>x/n),Lambda:hs.reduce((a,b)=>a+b,0)/n,changed:checked,l1,maxDev,counts}
}
function packet(mode){
 let sizes=mode==="small"?[5000,20000]:[5000,20000,100000,250000],r=mode==="small"?2:5,rows=[],examples=[];
 for(let n of sizes){let L=[];for(let i=0;i<r;i++){let W=simulate(n,(0x7a19b302+Math.imul(n,1009)+Math.imul(i+1,0x9e3779b9))>>>0);L.push(W);if(i===0)examples.push(W)}
  const avg=key=>L.reduce((a,w)=>a+w[key],0)/r;
  rows.push({n,repeats:r,selected:Array.from({length:5},(_,d)=>L.reduce((a,w)=>a+w.selected[d],0)/r),entropy:Array.from({length:5},(_,d)=>L.reduce((a,w)=>a+w.entropy[d],0)/r),Lambda:avg("Lambda"),l1:avg("l1"),maxDev:avg("maxDev"),changed:L.reduce((a,w)=>a+w.changed,0),profile:Array.from({length:4},(_,j)=>L.reduce((a,w)=>a+w.profile[j]/w.m,0)/r)})
 }
 return{rows,examples}
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(packet(process.argv[2]||"large")));
