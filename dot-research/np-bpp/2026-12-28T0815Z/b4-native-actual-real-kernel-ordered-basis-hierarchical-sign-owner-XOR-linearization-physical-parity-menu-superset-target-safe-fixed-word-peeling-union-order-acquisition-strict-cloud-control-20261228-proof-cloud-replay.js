// Analytic same-basis order failure and strict physical menu vs latent hierarchy control.
function assert(x,m){if(!x)throw Error(m)}
function sat(n,eq){let a=Array.from({length:n},()=>[]);for(let [u,v,c] of eq){a[u].push([v,c]);if(u!==v)a[v].push([u,c])}let s=Array(n).fill(-1);for(let j=0;j<n;j++)if(s[j]<0){s[j]=0;let q=[j];while(q.length){let u=q.pop();for(let [v,c] of a[u]){let z=s[u]^c;if(s[v]<0){s[v]=z;q.push(v)}else if(s[v]!==z)return null}}}return s}
const d=5,E=[[0,1],[1,2],[2,3],[3,4]],M=E.length,D=d+6*M,N=21*M;
const old=Array.from({length:d+M},(_,i)=>Array.from({length:D},(_,j)=>i<d?+(i===j):-(+E[i-d].includes(j))));
let V=[],R=[],owner=[];function label(u,who){let i=V.length;V.push(u);owner.push(who);return i}
for(let rep=0;rep<3;rep++)for(let e=0;e<M;e++)R.push([...E[e],d+e].map(i=>label(old[i],i)));
let high=V.length,p=0;
for(let i=0;i<d+M;i++){let a=[...Array(high).keys()].filter(j=>owner[j]===i);for(let sh of [0,1])for(let q=0;q<a.length;q+=3){let h=Array(D).fill(0);h[d+p++]=1;let u=label(h,-1),v=label(h.map((x,j)=>-x-old[i][j]),-1);for(let t=0;t<3;t++)R.push([a[(q+t+sh)%a.length],u,v])}}
assert(V.length===N&&R.length===N&&p===6*M,'full size');let degree=Array(N).fill(0);for(let row of R){assert(new Set(row).size===3,'proper');for(let i of row)degree[i]++;for(let j=0;j<D;j++)assert(row.reduce((s,i)=>s+V[i][j],0)===0,'sum')};assert(degree.every(x=>x===3),'cubic');
function run(name,W,order){
 let tier=W.map(v=>order.findIndex(j=>v[j]!==0)),sg=W.map((v,i)=>+(v[order[tier[i]]]<0));assert(tier.every(x=>x>=0),'nonzero');
 let flags=Array.from({length:N},()=>[]),eq=[],menus=[],payload=[];
 for(let [r,row] of R.entries()){let h=Math.min(...row.map(i=>tier[i])),hi=row.filter(i=>tier[i]===h);
  if(hi.length===3){let P=hi.filter(i=>sg[i]===1),o=P.length===1?P[0]:hi.find(i=>sg[i]===0);menus.push([o]);for(let i of row){let c=+(i===o);eq.push([i,N,c]);flags[i].push({bits:[],c})}}
  else {assert(hi.length===2&&sg[hi[0]]!==sg[hi[1]],'high2');let low=row.find(i=>!hi.includes(i));menus.push(hi);eq.push([low,N,0],[...hi,1]);for(let i of row)flags[i].push(i===low?{bits:[],c:0}:{bits:[tier[i],tier[low]],c:sg[i]^sg[low]})}
  if(r<M)payload.push(menus.at(-1).map(i=>owner[i]));
 }
 let se=[];for(let f of flags)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){let bits=f[a].bits.concat(f[b].bits).filter(t=>f[a].bits.includes(t)!==f[b].bits.includes(t));let c=f[a].c^f[b].c;assert(bits.length===2||!bits.length,'pair');
  se.push(bits.length?[...bits,c]:[D,D,c]);}
 let hs=sat(D+1,se),xs=sat(N+1,eq),out={name,latentSat:!!hs,physicalMenuSat:!!xs,payload};
 if(xs){let w=xs[N];let x=xs.slice(0,N).map(a=>a^w);assert(R.every(row=>row.reduce((s,i)=>s+x[i],0)===1),'physical exact');out.W=x.reduce((s,v)=>s+v,0);out.D=0;out.oldBits=Array.from({length:d+M},(_,i)=>x[owner.indexOf(i)]);}
 if(hs){let Q=BigInt(2*Math.max(...W.flat().map(Math.abs))+2),latent=Array(D).fill(0n);order.forEach((j,t)=>latent[j]=(hs[t]?-1n:1n)*Q**BigInt(D-1-t));let v=W.map(row=>row.reduce((s,a,j)=>s+BigInt(a)*latent[j],0n));assert(v.every(x=>x!==0n),'exact hierarchy');
  let own=Array.from({length:N},()=>[]);for(let row of R){let pos=row.filter(i=>v[i]>0n),o=pos.length===1?pos[0]:row.find(i=>v[i]<0n);for(let i of row)own[i].push(+(i===o))};assert(own.every(a=>new Set(a).size===1),'latent exact');out.latentW=own.reduce((s,a)=>s+a[0],0);}
 return out;
}
let order=[...Array(D).keys()],rev=[...order.slice(d),...order.slice(0,d)];
let forward=run('standard-core-first',V,order),backward=run('same-basis-private-first',V,rev);
let w=[-1,2,0,1,1];let W=V.map(v=>[v.slice(0,d).reduce((s,a,j)=>s+a*w[j],0),v[0],v[2],v[3],v[4],...v.slice(d)]);
let strict=run('mixed-first-vector',W,order);
assert(forward.latentSat&&forward.physicalMenuSat&&!backward.latentSat&&!backward.physicalMenuSat&&!strict.latentSat&&strict.physicalMenuSat,'strict comparisons');
return {N,D,rows:R.length,results:[forward,backward,strict]};