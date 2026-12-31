function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 let stats={stocks:0,strictHullVertices:0,orderedRows:0,admissibility:0,requiredHandles:0,nearChoices:0,leafPairs:0};
 const sq=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 function hull(P){P=P.slice().sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]<b[1]?-1:a[1]>b[1]?1:0);function half(Q){let H=[];for(let p of Q){while(H.length>1&&ori(H.at(-2),H.at(-1),p)<=0n)H.pop();H.push(p)}return H.slice(0,-1)}return half(P).concat(half(P.slice().reverse()))}
 for(let m0 of [3,4,7,10,20,40,100]){
 let m=BigInt(m0),S=m**3n,Z=1000000n*m**12n,L=Z*m*m*(m-1n)**2n,U=[],Q=[],V=[];
 for(let i=1n;i<=m;i++){
 let w=i*(m-i)*(m-1n)**2n;U.push([L*i-2n*m*w,-2n*L*i-m*w]);V.push([L*i-m*w,L*i+m*w]);
 let z=(i-1n)*(m-i)*m*m;Q.push([L*(3n*S+2n*i),-3n*S*L-2n*(m-1n)*z]);
 }
 let c=[0n,0n],b=[L*S,0n],P=[c,...U,...Q,b,...V.slice().reverse()],n=P.length,bi=P.indexOf(b),hullP=hull(P);ck(hullP.length===P.length&&P.every(p=>hullP.includes(p)),'strict convex perturb');stats.strictHullVertices+=n;
 let D=P.map(a=>P.map(b=>sq(a,b))),F=Array.from({length:n},()=>[]),rim=Array.from({length:n},(_,i)=>[i,(i+1)%n]),edges=[...rim,[0,bi]];
 for(let i=0;i<n;i++){
 let min=null;for(let j=0;j<n;j++)if(i!==j&&(min===null||D[i][j]<min))min=D[i][j];
 for(let j=0;j<n;j++)if(i!==j&&D[i][j]===min&&!F[i].includes(j)){F[i].push(j);F[j].push(i)}
 }
 let si=V.map(x=>P.indexOf(x)),ui=U.map(x=>P.indexOf(x)),qi=Q.map(x=>P.indexOf(x));for(let i=0;i<m0;i++)edges.push([si[i],ui[i]]);
 const cross=(a,b,c,d)=>ori(P[a],P[b],P[c])*ori(P[a],P[b],P[d])<0n&&ori(P[c],P[d],P[a])*ori(P[c],P[d],P[b])<0n;
 for(let i=0;i<m0;i++)for(let j=i+1;j<m0;j++){ck(!cross(si[i],ui[i],si[j],ui[j]),'parallel leaf');stats.leafPairs++}
 for(let i=0;i<m0;i++){ck(cross(0,bi,si[i],ui[i]),'actual hub cross');let a=si[i],t=qi[i];
 ck(D[ui[i]][t]<D[a][t]&&D[bi][t]<D[a][t]&&D[0][t]>D[a][t],'target leaves and far endpoint');
 for(let j=0;j<m0;j++)if(j!==i){ck(D[si[j]][t]>D[a][t],'unique near-group minimum');stats.nearChoices++}
 if(i<m0-1){ck(!F[a].includes(bi)&&D[a][bi]*100n>64n*(L*S)**2n,'nonforced handle >.8');stats.requiredHandles++}else ck(F[a].includes(bi),'last forced');
 }
 for(let a of si)for(let z of [...ui,...qi]){ck(D[0][z]<D[a][z]||D[bi][z]<D[a][z],'admissible lower target');ck(D[0][a]<D[a][z]||D[bi][a]<D[a][z],'admissible upper target');stats.admissibility+=2}
 let G=F.map(x=>x.slice());for(let [a,b] of edges){if(!G[a].includes(b))G[a].push(b);if(!G[b].includes(a))G[b].push(a)}
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b){ck(G[a].some(k=>D[k][b]<D[a][b]),'complete all demands');stats.orderedRows++}
 let xmin=P.reduce((x,y)=>x<y[0]?x:y[0],P[0][0]),xmax=P.reduce((x,y)=>x>y[0]?x:y[0],P[0][0]),ymin=P.reduce((x,y)=>x<y[1]?x:y[1],P[0][1]),ymax=P.reduce((x,y)=>x>y[1]?x:y[1],P[0][1]);
 ck(2n*(xmax-xmin+ymax-ymin)<14n*L*S,'perimeter bound');ck(si.every((a,i)=>D[a][ui[i]]<16n*(BigInt(i)+1n)**2n*L*L),'leaf length <4δ_i');stats.stocks++;
 }
 return stats
}
console.log(JSON.stringify(run(),null,2))