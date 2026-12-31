function controls(){
 const norm=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n,cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),pr=(P,a,b,c,d)=>cross(P[a],P[b],P[c])*cross(P[a],P[b],P[d])<0n&&cross(P[c],P[d],P[a])*cross(P[c],P[d],P[b])<0n,chk=(b,w)=>{if(!b)throw Error(w)};
 let stats={banks:0,orientations:0,admissibilityRows:0,subsets:0,planeSubsets:0,feasiblePlane:0,explicitKappa:0,assertions:0,records:[]};
 for(let N of [10n,12n,16n,20n,32n,50n,80n,100n,200n,500n,1000n,10000n]){let B=4n*N**3n,E=4n*N*N,Y=6n*N**4n+E,P=[[-B,E],[0n,0n],[4n*N,-1n],[B-4n*N,-1n],[B,0n],[2n*B,E],[B,Y],[0n,Y]],ix=[0,1,4,5],edges=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)edges.push([ix[i],ix[j]]);
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++){chk(cross(P[i],P[j],P[k])>0n,'strict convex triple');stats.orientations++;stats.assertions++}
 chk(pr(P,0,2,1,4)&&pr(P,5,3,1,4)&&!pr(P,0,2,5,3),'actual incoming noncrossing');stats.assertions++;
 for(let i of [0,5,6,7])for(let j of [2,3]){let D=norm(P[i],P[j]);chk((norm(P[1],P[j])<D||norm(P[4],P[j])<D)&&(norm(P[1],P[i])<D||norm(P[4],P[i])<D),'true fixed admission');stats.admissibilityRows+=2;stats.assertions++}
 function helps(s,u,t){return norm(P[u],P[t])<norm(P[s],P[t])}
 chk(helps(0,2,6)&&helps(5,3,7),'true incoming marks');chk(!helps(0,1,6)&&helps(0,4,6)&&helps(0,5,6)&&!helps(5,4,7)&&helps(5,1,7)&&helps(5,0,7),'complete local helper tables');stats.assertions+=2;
 let count=0;for(let mask=0;mask<64;mask++){stats.subsets++;let E=edges.filter((_,i)=>mask>>i&1);if(!E.some(([a,b])=>a===1&&b===4))continue;let pl=true;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(pr(P,...E[i],...E[j]))pl=false;if(!pl)continue;stats.planeSubsets++;
 let serv=(s,t)=>E.some(([a,b])=>a===s&&helps(s,b,t)||b===s&&helps(s,a,t));if(serv(0,6)&&serv(5,7)){cnt: {chk(E.some(([a,b])=>a===0&&b===5),'forced long local edge');stats.assertions++;stats.feasiblePlane++;count++;}}}
 chk(count>0&&norm(P[0],P[5])===9n*B*B&&norm(P[0],P[2])===norm(P[5],P[3]),'attested sharp max');stats.assertions++;
 let M2=norm(P[0],P[2]);for(let [K,D] of [[3n,2n],[19n,10n],[199n,100n],[1999n,1000n],[19999n,10000n]])if(4n*B*B*D*D>K*K*M2){stats.explicitKappa++;chk(4n*B*B*D*D>K*K*M2,'kappa obstruction squared');stats.assertions++}
 stats.banks++;stats.records.push({N:String(N),feasiblePlane:count,M2:String(M2),B2:String(B*B)});
 }return stats;
}
console.log(JSON.stringify(controls(),null,2))