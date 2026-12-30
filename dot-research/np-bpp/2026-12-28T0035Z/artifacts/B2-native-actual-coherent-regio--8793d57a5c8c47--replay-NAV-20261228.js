// NAV fixed N468 coherent-region port-only iid-style control.
// Deterministic external permutation sample; not evidence of any asymptotic entropy probability.
function main(){
 const n0=9,L=4,baseRows=[];
 for(let i=0;i<3;i++)for(let s=0;s<3;s++)baseRows.push([i,3+(i+s)%3,6+(i+2*s)%3]);
 const Ns=n0*L,N=13*Ns;let seed=20261228;
 function rand(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
 function perm(){let p=Array.from({length:L},(_,i)=>i);for(let i=L-1;i>0;i--){let j=rand(i+1);[p[i],p[j]]=[p[j],p[i]]}return p}
 const perms=baseRows.map(r=>r.map(()=>perm()));
 const rows=[],regions=[],type=Array(N).fill(-1);
 for(let v=0;v<n0;v++)for(let s=0;s<L;s++)type[v*L+s]=v;
 for(let r=0;r<n0;r++)for(let s=0;s<L;s++){
   const ports=baseRows[r].map((v,j)=>v*L+perms[r][j][s]),base=Ns+12*(r*L+s);
   const priv=Array.from({length:3},(_,j)=>Array.from({length:4},(_,k)=>base+4*j+k));
   for(let j=0;j<3;j++)for(let k=0;k<4;k++)type[priv[j][k]]=n0+12*r+4*j+k;
   for(let j=0;j<3;j++){let [u,v,p,q]=priv[j];rows.push([ports[j],p,q],[u,p,q],[v,p,q]);}
   const [[ua,va],[ub,vb],[uc,vc]]=priv;
   rows.push([ua,ub,uc],[ua,vb,vc],[va,ub,vc],[va,vb,uc]);
   regions.push({r,s,ports,priv});
 }
 if(rows.length!==N)throw Error('count');
 let occ=Array.from({length:N},()=>[]),keys=new Set;
 for(let [i,R]of rows.entries()){if(new Set(R).size!==3||R.some(v=>v<0||v>=N))throw Error('proper');let q=[...R].sort((a,b)=>a-b).join(',');if(keys.has(q))throw Error('distinct');keys.add(q);for(let v of R)occ[v].push(i)}
 if(occ.some(o=>o.length!==3))throw Error('degree');
 let seen=new Set([0]),queue=[0];for(let i of queue)for(let v of rows[i])for(let j of occ[v])if(!seen.has(j)){seen.add(j);queue.push(j)}
 const components=[];let used=new Set;for(let i=0;i<N;i++)if(!used.has(i)){let Q=[i];used.add(i);for(let r of Q)for(let v of rows[r])for(let j of occ[v])if(!used.has(j)){used.add(j);Q.push(j);}components.push(Q.length)}
 // Construct one D0 private-varying word for the strict control only.
 const construct=Array(N).fill(0);
 for(let v=0;v<n0;v++)for(let s=0;s<L;s++)construct[v*L+s]=v<3?1:0;
 for(let R of regions)for(let j=0;j<3;j++){let x=construct[R.ports[j]],[u,v,p,q]=R.priv[j];construct[u]=construct[v]=x;construct[p]=x?0:R.s%2;construct[q]=1-x-construct[p]}
 const sums=w=>rows.map(r=>r.reduce((a,i)=>a+w[i],0));
 const baseSums=w=>baseRows.map(r=>r.reduce((a,i)=>a+w[i],0));
 const initialCounts=sums(construct);if(initialCounts.some(v=>v!==1))throw Error('strict word');
 let fiberOnes=Array(13*n0).fill(0),fiberSize=Array(13*n0).fill(0);for(let i=0;i<N;i++){fiberOnes[type[i]]+=construct[i];fiberSize[type[i]]++}
 if(fiberSize.some(v=>v!==L))throw Error('type sizes');let repeatLower=fiberOnes.reduce((a,k)=>a+Math.min(k,L-k),0);if(repeatLower!==2*Ns)throw Error('split lower');
 // Predeclared TWO-BIT perturbation, one fixed shared selected bit and one fixed private split selected bit.
 // Delete a_0 sheet0 (ID0), and p at row0/sheet1/port b (predeclared zero-shared phase, p=1).
 const changed=[0,regions.find(R=>R.r===0&&R.s===1).priv[1][2]];
 const input=[...construct];for(let i of changed){if(input[i]!==1)throw Error('predeclare');input[i]=0;}
 // Target-free structural acquisition starts HERE; it uses ONLY input, actual base rows, and region map.
 const majority=Array.from({length:n0},(_,v)=>{let s=0;for(let k=0;k<L;k++)s+=input[v*L+k];return s*2>L?1:0;});
 let best=null,valid=0,baseChecks=0;
 for(let mask=0;mask<(1<<n0);mask++){let z=Array.from({length:n0},(_,i)=>(mask>>i)&1),B=baseSums(z);baseChecks+=B.length;if(B.some(t=>t!==1))continue;valid++;let cost=z.reduce((s,v,i)=>s+(v!==majority[i]?1:0),0);if(!best||cost<best.cost)best={z,cost,mask};}
 if(!best)throw Error('base recourse');
 const output=[...input];for(let v=0;v<n0;v++)for(let s=0;s<L;s++)output[v*L+s]=best.z[v];
 for(let R of regions)for(let j=0;j<3;j++){let x=output[R.ports[j]],[u,v,p,q]=R.priv[j];output[u]=output[v]=x;output[p]=input[p];output[q]=1-x-output[p]}
 const counts=sums(input),outCounts=sums(output);if(outCounts.some(v=>v!==1))throw Error('repair');
 let sharedDelta=0,physicalDelta=0;for(let i=0;i<N;i++){let d=(output[i]-input[i])**2;physicalDelta+=d;if(i<Ns)sharedDelta+=d}
 const e2=counts.reduce((a,v)=>a+(v-1)**2,0),D=counts.filter(v=>v%2===0).length,Q=counts.filter(v=>v!==1).length,W=input.reduce((a,b)=>a+b,0);
 const virtualDef=regions.filter(R=>R.ports.reduce((a,i)=>a+input[i],0)!==1).length;
 let weightDrift=0;for(let R of regions)for(let j=0;j<3;j++){let x=R.ports[j],[u,v,p,q]=R.priv[j];let e0=input[x]+input[p]+input[q]-1,e1=input[u]+input[p]+input[q]-1,e2i=input[v]+input[p]+input[q]-1;weightDrift+=e1+e2i-e0}
 const W_s=input.slice(0,Ns).reduce((a,b)=>a+b,0);
 if(W!==3*Ns+4*W_s+weightDrift||virtualDef>Q||physicalDelta>19*sharedDelta+10*e2)throw Error('bound');
 return{N,Ns,L,baseRows,perms,regions,rows,components,type,construct,initialCounts,strict:{repeatLower,W:construct.reduce((a,b)=>a+b,0),D:0},near:{changed,input,counts,W,W_s,weightDrift,D,Q,e2,virtualDef,majority},recourse:{best,valid,baseChecks,output,outCounts,sharedDelta,physicalDelta,bound:19*sharedDelta+10*e2,changedFromConstruct:output.reduce((a,x,i)=>a+(x!==construct[i]),0)}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(main(),null,2));
