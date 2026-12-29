function makeLocalBank(Araw,Hraw){
 let A=Araw.map(p=>p.map(x=>Number(x)/1e10)),H=Hraw.map(p=>p.map(x=>Number(x)/1e10)),O=Array.from({length:12},(_,i)=>i),V=O.concat([12]),N=A.map(p=>p.reduce((s,x)=>s+x*x,0)),choose=(A,k)=>{let R=[];function f(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=A.length-(k-S.length);j++){S.push(A[j]);f(j+1,S);S.pop()}}f(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},ori=(a,b,c,d)=>{let x=b.map((v,i)=>v-a[i]),y=c.map((v,i)=>v-a[i]),z=d.map((v,i)=>v-a[i]);return x[0]*(y[1]*z[2]-y[2]*z[1])-x[1]*(y[0]*z[2]-y[2]*z[0])+x[2]*(y[0]*z[1]-y[1]*z[0])},five=choose(V,5).map(Q=>{let M=bit(Q);return choose(Q,3).map(bit)}),blocked=new Uint8Array(8192),staticB=new Uint8Array(8192);
 function aff(M,S){let k=pc(S);return k===3?[S]:k===2?V.filter(i=>!(M&(1<<i))).map(i=>S|(1<<i)):[]}
 for(let Q of choose(O,5)){let L=Q.map((_,i)=>(i%2?-1:1)*ori(...Q.filter((j,k)=>i!==k).map(j=>A[j]))),F=L.reduce((s,x,i)=>s+x*N[Q[i]],0),S=bit(Q.filter((j,i)=>L[i]*F>0));for(let t of aff(bit(Q),S))staticB[t]=1}
 let dyn=choose(O,4).map(Q=>{let W=Q.map(i=>A[i]),D=ori(...W),co=Q.map((_,i)=>{let f=x=>{let P=W.slice();P[i]=x;return ori(...P)/D},b=f([0,0,0]);return[f([1,0,0])-b,f([0,1,0])-b,f([0,0,1])-b,b]});let M=bit(Q)|4096,mp=new Map(),C=[0,1,2,3].map(k=>co.reduce((s,a,i)=>s+a[k]*N[Q[i]],0));for(let m=M;m;m=(m-1)&M)if(pc(m)===2||pc(m)===3)mp.set(m,aff(M,m));return{Q,M,co,C,mp}});
 function valid(z){blocked.set(staticB);let n=z.reduce((a,x)=>a+x*x,0);for(let c of dyn){let L=c.co.map(a=>a[0]*z[0]+a[1]*z[1]+a[2]*z[2]+a[3]),f=n-(c.C[0]*z[0]+c.C[1]*z[1]+c.C[2]*z[2]+c.C[3]);if(Math.abs(f)<1e-12||L.some(x=>Math.abs(x)<1e-10))return false;let S=4096;for(let j=0;j<4;j++)if(L[j]<0)S|=1<<c.Q[j];if(f<0)S=c.M^S;for(let t of c.mp.get(S)||[])blocked[t]=1}
 return five.every(T=>T.some(t=>!blocked[t]));
 }
 let seeds=[],raw=[],stats={tries:0,valid:0,base:[]},seed=897123,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296},dist=(a,b)=>a.reduce((s,x,i)=>s+(x-b[i])**2,0);
 for(let h of H){let ok=valid(h);stats.base.push(ok);if(ok){seeds.push(h);raw.push(h)}}
 for(let i=0;i<16000;i++){let z;
 if(i<8000){let h=H[i%4],r=[.003,.01,.03,.08,.2][Math.floor(i/4)%5];z=h.map(x=>x+r*(2*rand()-1))}
 else if(i<11000){let r=[1,1.3,1.8,2.5,4][i%5],v=Array.from({length:3},()=>2*rand()-1),a=Math.sqrt(v.reduce((s,x)=>s+x*x,0));z=v.map(x=>r*x/a)}
 else {let q=seeds[Math.floor(rand()*seeds.length)],r=[.05,.15,.4,.8][i%4];z=q.map(x=>x+r*(2*rand()-1))}
 stats.tries++;if(!valid(z))continue;stats.valid++;if(raw.every(p=>dist(z,p)>.004**2)){raw.push(z);seeds.push(z)}
 }
 // Maximin diversity with known valid shell positions mandatory.

 let selected=H.filter(h=>valid(h)),group=H.map(()=>[]),used=new Set(selected.map(p=>p.join()));
 for(let p of raw){if(used.has(p.join()))continue;let i=H.map((q,i)=>({i,d:dist(p,q)})).sort((a,b)=>a.d-b.d)[0].i;group[i].push(p)}
 for(let i=0;i<4;i++){let pool=group[i].sort((p,q)=>dist(p,H[i])-dist(q,H[i])),chosen=[H[i]],usedI=new Set();
 // eight near alternatives, then cover progressively wider geometries up to radius 0.35 first.
 for(let p of pool.slice(0,8)){selected.push(p);chosen.push(p);usedI.add(p.join())}
 let P=pool.filter(p=>!usedI.has(p.join())&&dist(p,H[i])<.35**2);
 if(P.length<16)P=pool.filter(p=>!usedI.has(p.join()));
 while(chosen.length<25&&P.length){let md=-1,mi=-1;for(let j=0;j<P.length;j++){let d=Math.min(...chosen.map(q=>dist(P[j],q)));if(d>md){md=d;mi=j}}let p=P.splice(mi,1)[0];selected.push(p);chosen.push(p)}
 }
 return {stats,rawCount:raw.length,selected};
}