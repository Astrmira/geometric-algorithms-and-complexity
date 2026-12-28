// Fixed LOGICAL-source ladder controls for actual cross-field pair partition ranks.
// No 21x physical compiler or lift generated.
const mod=(x,p)=>(x%p+p)%p;
function rowReduce(A,p,n){let B=A.map(r=>r.slice()),pv=[],k=0;
 for(let j=0;j<n&&k<B.length;j++){let t=k;while(t<B.length&&!mod(B[t][j],p))t++;if(t===B.length)continue;
 [B[k],B[t]]=[B[t],B[k]];let u=1;while(mod(u*B[k][j],p)!==1)u++;B[k]=B[k].map(x=>mod(u*x,p));
 for(let i=0;i<B.length;i++)if(i!==k){let c=B[i][j];if(c)B[i]=B[i].map((x,z)=>mod(x-c*B[k][z],p))}
 pv.push(j);k++}return{B,pv}}
function kernel(A,p,n){const{B,pv}=rowReduce(A,p,n),free=Array.from({length:n},(_,j)=>j).filter(j=>!pv.includes(j));
 return Array.from({length:n},(_,j)=>free.map(f=>j===f?1:pv.includes(j)?mod(-B[pv.indexOf(j)][f],p):0))}
function rank(A,p){return rowReduce(A,p,A[0]?.length||0).pv.length}
function build(nc,nu,edges){let names=[],rows=[],newv=s=>{if(names.includes(s))throw Error("duplicate label "+s);names.push(s);return names.length-1};
 const P=newv("P"),F=newv("F"),G=newv("G"),J=newv("J"),Y=Array.from({length:nc},(_,i)=>newv("Y"+i)),Z=Array.from({length:nu},(_,i)=>newv("Z"+i));
 rows.push([P,F,G],[P,G,J],[P,J,F]);const X=[],aux=[];
 for(let e=0;e<edges.length;e++){const [c,u]=edges[e],x=newv("X"+e);X.push(x);
 for(const [n,y] of [[3,Y[c]],[2,Z[u]]]){const s=[F,...Array.from({length:n-1},(_,i)=>newv("s"+e+"."+n+"."+i)),F],w=Array.from({length:n},(_,i)=>newv("w"+e+"."+n+"."+i));
 for(let i=0;i<n;i++)rows.push([s[i],x,w[i]],[s[i+1],y,w[i]]);
 aux.push({e,n,w,s:s.slice(1,-1)});
 }}
 if(rows.length!==10*edges.length+3||names.length!==9*edges.length+nc+nu+4)throw Error("counts");
 if(rows.some(r=>new Set(r).size!==3)||new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==rows.length)throw Error("proper");
 let adj=Array.from({length:names.length},()=>[]);for(const r of rows)for(const v of r)for(const u of r)if(u!==v)adj[v].push(u);
 let q=[0],seen=new Set(q);for(let i=0;i<q.length;i++)for(const v of adj[q[i]])if(!seen.has(v)){seen.add(v);q.push(v)}
 if(seen.size!==names.length)throw Error("connected");
 let A=rows.map(r=>names.map((_,j)=>+r.includes(j))),pins=[P,F,G,J].map(i=>names.map((_,j)=>+(i===j)));
 return {names,rows,A:A.concat(pins),P,F,G,J,X,Y,Z,aux};
}
const tests=[
 [3,4,[[0,0],[0,1],[1,1],[1,2],[2,2],[2,3]]],
 [4,4,[[0,0],[0,1],[0,2],[1,0],[1,1],[2,2],[2,3],[3,3]]],
 [3,3,[[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]]],
 [4,5,[[0,0],[0,1],[1,1],[2,2],[2,3],[2,4],[3,4]]]
];
let summary={stocks:tests.length,subsetRanks:0,integerRowChecks:0,logicalRows:0,properLogicalChecks:0,cases:[]};
for(const [nc,nu,edges] of tests){
 const S=build(nc,nu,edges),N=S.names.length,K2=kernel(S.A,2,N),K3=kernel(S.A,3,N);
 if(K2[0].length!==nc+nu||K3[0].length!==nc+nu)throw Error("dimension");
 const m=edges.length,cm=new Array(m+1).fill(0),rankPairs=new Set();
 for(let H=0;H<1<<m;H++){const ids=edges.map((_,i)=>i).filter(i=>(H>>i)&1),c=new Set(ids.map(i=>edges[i][0])).size,u=new Set(ids.map(i=>edges[i][1])).size;
 if(rank(ids.map(i=>K2[S.X[i]]),2)!==c||rank(ids.map(i=>K3[S.X[i]]),3)!==u)throw Error("rank");
 cm[c]=Math.max(cm[c],u);rankPairs.add(c+","+u);summary.subsetRanks++;
 }
 // Independently find true core modes by direct binary assignments to Y,Z, imposing membership equality; fill all aux.
 let modes=0;for(let z=0;z<1<<(nc+nu);z++){
 const y=Array.from({length:nc},(_,i)=>(z>>i)&1),u=Array.from({length:nu},(_,i)=>(z>>(nc+i))&1);
 if(edges.some(([c,j])=>y[c]!==u[j]))continue;
 const val=new Array(N).fill(0);val[S.P]=1;S.Y.forEach((v,i)=>val[v]=y[i]);S.Z.forEach((v,i)=>val[v]=u[i]);
 S.X.forEach((v,i)=>val[v]=y[edges[i][0]]);for(const a of S.aux)for(const w of a.w)val[w]=1-val[S.X[a.e]];
 for(const r of S.rows){if(r.reduce((s,i)=>s+val[i],0)!==1)throw Error("true row");summary.integerRowChecks++}modes++;
 }
 // Over a field of char not2,3 both ladder equality relations collapse to connected component modes.
 const K101=kernel(S.A,101,N);
 if(2**K101[0].length!==modes)throw Error("ordinary char rank");
 summary.logicalRows+=S.rows.length;summary.properLogicalChecks+=S.rows.length;
 summary.cases.push({nc,nu,m,rows:S.rows.length,labels:N,d2:K2[0].length,d3:K3[0].length,d101:K101[0].length,modes,coverageByExactSetCount:cm.slice(0,nc+1),rankPairs:rankPairs.size});
}
console.log(JSON.stringify(summary));
// Verified output:
// {"stocks":4,"subsetRanks":960,"integerRowChecks":770,"logicalRows":312,"properLogicalChecks":312,"cases":[{"nc":3,"nu":4,"m":6,"rows":63,"labels":65,"d2":7,"d3":7,"d101":1,"modes":2,"coverageByExactSetCount":[0,2,4,4],"rankPairs":10},{"nc":4,"nu":4,"m":8,"rows":83,"labels":84,"d2":8,"d3":8,"d101":1,"modes":2,"coverageByExactSetCount":[0,3,4,4,4],"rankPairs":14},{"nc":3,"nu":3,"m":9,"rows":93,"labels":91,"d2":6,"d3":6,"d101":1,"modes":2,"coverageByExactSetCount":[0,3,3,3],"rankPairs":10},{"nc":4,"nu":5,"m":7,"rows":73,"labels":76,"d2":9,"d3":9,"d101":2,"modes":4,"coverageByExactSetCount":[0,3,5,5,5],"rankPairs":17}]}
