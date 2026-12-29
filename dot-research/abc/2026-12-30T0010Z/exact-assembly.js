function exactAssembly(Araw,Braw){
 const A=Araw.map(p=>p.map(BigInt)),V=Array.from({length:16},(_,i)=>i),Old=V.slice(0,12),choose=(A,k)=>{let R=[];function f(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=A.length-(k-S.length);j++){S.push(A[j]);f(j+1,S);S.pop()}}f(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),norm=p=>p.reduce((s,x)=>s+x*x,0n),Tri=choose(V,3).map(bit),index=new Int16Array(65536).fill(-1),W=18;
 Tri.forEach((m,i)=>index[m]=i);let five={};for(let n=12;n<=16;n++)five[n]=choose(V.slice(0,n),5).map(Q=>choose(Q,3).map(t=>index[bit(t)]));
 let oldComb=Array.from({length:6},(_,i)=>choose(Old,i)),stats={rawBank:Braw.length,validBank:0,invalidGP1:0,invalidGP2:0,invalidGP3:0,invalidGP4:0,pairsTested:0,pairsPass:0,trianglesTested:0,trianglesPass:0,quartetsTested:0,quartetsPass:0,circuits:0,allPairGraphQuartets:0,stop:null},affCache=new Map();
 function affected(M,S){let key=(M<<16)^S,Ts=affCache.get(key);if(Ts)return Ts;let p=pc(S);Ts=p===3?[index[S]]:p===2?V.filter(i=>!(M&(1<<i))).map(i=>index[S|(1<<i)]):[];affCache.set(key,Ts);return Ts}
 const mark=(B,i)=>{B[i>>5]|=1<<(i&31)},has=(B,i)=>!!(B[i>>5]&(1<<(i&31))),copy=B=>new Uint32Array(B),OR=(A,...Bs)=>{let C=copy(A);for(let B of Bs)for(let k=0;k<W;k++)C[k]|=B[k];return C};
 function piece(outer){let P=A.concat(outer),m=outer.length,N=P.map(norm),B=new Uint32Array(W),q0=Old.length,ext=Array.from({length:m},(_,i)=>q0+i);
 for(let U of oldComb[5-m]){let Q=U.concat(ext),R=Q.map(i=>P[i]),L=Q.map((_,i)=>(i%2?-1n:1n)*ori(...R.filter((_,j)=>i!==j))),D=L.reduce((s,x,i)=>s+x*N[Q[i]],0n);stats.circuits++;if(!D||L.some(x=>!x))return null;let S=bit(Q.filter((_,i)=>L[i]*D>0n)),M=bit(Q);for(let t of affected(M,S))mark(B,t)}
 return B}
 function safe(B,n,limit=1e9){let c=0;for(let F of five[n])if(F.every(t=>has(B,t))&&++c>=limit)return c;return c}
 function remap(B,slots){let g=slots.concat([12,13,14,15].filter(x=>!slots.includes(x))),res=new Uint32Array(W);for(let k=0;k<W;k++){let r=B[k]>>>0;while(r){let t=Math.log2((r&-r)>>>0),i=32*k+t;r=(r&(r-1))>>>0;if(i>=560)continue;let m=Tri[i],u=m&4095;for(let j=0;j<4;j++)if(m&(1<<(12+j)))u|=1<<g[j];mark(res,index[u])}}return res}
 let staticB=piece([]);if(!staticB||safe(staticB,12,1))throw Error("inner not extremal");
 let bank=[],single=[];
 for(let p of Braw){let q=p.map(BigInt),B=piece([q]);if(!B){stats.invalidGP1++;continue}if(safe(OR(staticB,B),13,1))continue;if(bank.some(r=>r.every((x,i)=>x===q[i])))continue;bank.push(q);single.push([0,1,2,3].map(j=>remap(B,[12+j])));}
 stats.validBank=bank.length;let m=bank.length,pair=new Map(),adj=Array.from({length:m},()=>new Set()),allPairs=0;let pairKey=(i,j)=>i*m+j,slotPairs=[[12,13],[12,14],[12,15],[13,14],[13,15],[14,15]],slotKey=(i,j)=>slotPairs.findIndex(a=>a[0]===i&&a[1]===j);
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){stats.pairsTested++;let B=piece([bank[i],bank[j]]);if(!B){stats.invalidGP2++;continue}let T=OR(staticB,single[i][0],single[j][1],B);if(safe(T,14,1))continue;stats.pairsPass++;adj[i].add(j);adj[j].add(i);pair.set(pairKey(i,j),slotPairs.map(s=>remap(B,s)));}
 notify({bank:m,pairPass:stats.pairsPass,circuits:stats.circuits});
 let triple=new Map(),trKey=(i,j,k)=>(i*m+j)*m+k,slotTriples=[[12,13,14],[12,13,15],[12,14,15],[13,14,15]];
 for(let i=0;i<m;i++)for(let j of adj[i])if(j>i)for(let k of adj[j])if(k>j&&adj[i].has(k)){stats.trianglesTested++;let B=piece([bank[i],bank[j],bank[k]]);if(!B){stats.invalidGP3++;continue}let T=OR(staticB,single[i][0],single[j][1],single[k][2],pair.get(pairKey(i,j))[0],pair.get(pairKey(i,k))[1],pair.get(pairKey(j,k))[3],B);if(safe(T,15,1))continue;stats.trianglesPass++;triple.set(trKey(i,j,k),slotTriples.map(s=>remap(B,s)))}
 notify({trianglesTested:stats.trianglesTested,trianglesPass:stats.trianglesPass,circuits:stats.circuits});
 let best=null,hist=[],pairQuartets=0;
 for(let i=0;i<m;i++)for(let j of adj[i])if(j>i)for(let k of adj[j])if(k>j&&adj[i].has(k))for(let l of adj[k])if(l>k&&adj[i].has(l)&&adj[j].has(l)){
 stats.allPairGraphQuartets++;let a=triple.get(trKey(i,j,k)),b=triple.get(trKey(i,j,l)),c=triple.get(trKey(i,k,l)),d=triple.get(trKey(j,k,l));if(!a||!b||!c||!d)continue;
 stats.quartetsTested++;let Q=[i,j,k,l],B=piece(Q.map(i=>bank[i]));if(!B){stats.invalidGP4++;continue}let pairs=[];for(let u=0;u<4;u++)for(let v=u+1;v<4;v++)pairs.push(pair.get(pairKey(Q[u],Q[v]))[slotKey(12+u,12+v)]);
 let T=OR(staticB,...Q.map((u,j)=>single[u][j]),...pairs,a[0],b[1],c[2],d[3],B),holes=safe(T,16);if(!best||holes<best.holes){best={Q,holes,P:A.concat(Q.map(i=>bank[i])).map(p=>p.map(String))};hist.push({Q,holes});notify({Q,holes})}if(!holes)stats.quartetsPass++;
 }
 return {stats,bank:bank.map(p=>p.map(String)),pairs:[...pair.keys()].map(x=>[Math.floor(x/m),x%m]),triangles:[...triple.keys()].map(x=>[Math.floor(x/(m*m)),Math.floor(x/m)%m,x%m]),best,hist};
}