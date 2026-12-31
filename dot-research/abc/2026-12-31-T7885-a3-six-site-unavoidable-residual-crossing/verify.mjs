function replay(){
 const P=[[-74,-22],[21,-36],[62,-28],[78,4],[-10,41],[-68,26]],n=P.length,ck=(x,m)=>{if(!x)throw Error(m)},D=P.map(a=>P.map(b=>(a[0]-b[0])**2+(a[1]-b[1])**2)),ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),stats={orientations:0,distanceOrders:0,rowChecks:0,residualSets:0,feasible:0,selfPlane:0,fullyPlane:0};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){ck(ori(P[i],P[j],P[k])>0,'strict convex');stats.orientations++}
 let E=[],F=new Set;for(let i=0;i<n;i++){let d=Math.min(...D[i].filter((_,j)=>i!==j));for(let j=0;j<n;j++)if(D[i][j]===d)F.add(Math.min(i,j)+''+Math.max(i,j))}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push(i+''+j);E.sort((a,b)=>D[+a[0]][+a[1]]-D[+b[0]][+b[1]]);for(let i=1;i<E.length;i++){ck(D[+E[i][0]][+E[i][1]]>D[+E[i-1][0]][+E[i-1][1]],'unique distances');stats.distanceOrders++}
 function paid(i,j,G){return [...G].some(e=>{let a=+e[0],b=+e[1],k=i===a?b:i===b?a:-1;return k>=0&&D[k][j]<D[i][j]})}
 let R=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&!paid(i,j,F))R.push(i+''+j);
 const cross=(a,b)=>+a[0]<+b[0]&&+b[0]<+a[1]&&+a[1]<+b[1]||+b[0]<+a[0]&&+a[0]<+b[1]&&+b[1]<+a[1],plane=G=>G.every(e=>G.every(f=>!cross(e,f)));
 function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2)),y=(x+n/x)>>1n;while(y<x){x=y;y=(x+n/x)>>1n}return x}
 const Q=10n**12n,C=new Map(E.map(e=>{let d=BigInt(D[+e[0]][+e[1]])*Q*Q,z=isqrt(d);ck(z*z<=d&&(z+1n)*(z+1n)>d,'floor radical');return [e,[z,z*z===d?z:z+1n]]}));
 let cases={all:[],self:[],plane:[]},R0=E.filter(e=>!F.has(e));
 for(let mask=0;mask<1<<R0.length;mask++){let H=R0.filter((_,i)=>mask>>i&1),G=new Set([...F,...H]),ok=true;stats.residualSets++;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){stats.rowChecks++;if(!paid(i,j,G))ok=false}if(!ok)continue;stats.feasible++;
 let low=H.reduce((s,e)=>s+C.get(e)[0],0n),high=H.reduce((s,e)=>s+C.get(e)[1],0n);let a={H:H.slice().sort(),low,high};cases.all.push(a);if(plane(H)){stats.selfPlane++;cases.self.push(a)}if(plane([...G])){stats.fullyPlane++;cases.plane.push(a)}
 }
 let result={};for(let kind in cases){let L=cases[kind].sort((a,b)=>a.low<b.low?-1:a.low>b.low?1:0),a=L[0];ck(L[1].low>a.high,'unique minimum');result[kind]={edges:a.H,low:String(a.low),high:String(a.high),secondLower:String(L[1].low)}}
 ck(cases.all[0].high<cases.self[0].low,'strict unavoidable crossing');ck(result.self.edges.join()===result.plane.edges.join(),'F rim');
 ck(result.all.edges.join()==='03,14'&&result.self.edges.join()==='04,13,14','exact opt sets');
 return {stats,forced:[...F].sort(),unpaid:R,distanceOrder:E,result,scale:String(Q)}
}
console.log(JSON.stringify(replay(),null,2))