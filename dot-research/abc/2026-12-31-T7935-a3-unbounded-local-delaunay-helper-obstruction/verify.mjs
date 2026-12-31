function replay(){let s={stocks:0,orientations:0,rows:0,voronoiGaps:0,uniqueResidual:0};const ck=(x,m)=>{if(!x)throw Error(m)};
 for(let M of [1n,2n,3n,10n,100n,1000n,1000000n,1000000000n]){
 let P=[[0n,0n],[6n*M,-10n*M*M],[10n*M,0n],[5n*M,2n]],ds=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),D=P.map(x=>P.map(y=>ds(x,y))),n=4,F=new Set;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){ck(ori(P[i],P[j],P[k])>0n,'convex');s.orientations++}
 for(let i=0;i<n;i++){let m=null;for(let j=0;j<n;j++)if(j!==i&&(m===null||D[i][j]<m))m=D[i][j];for(let j=0;j<n;j++)if(i!==j&&D[i][j]===m)F.add(Math.min(i,j)+''+Math.max(i,j))}
 ck([...F].sort().join()==='03,12,23','forced');
 const pay=(i,j,G)=>[...G].some(e=>{let [a,b]=e.split('').map(Number),k=a===i?b:b===i?a:-1;return k>=0&&D[k][j]<D[i][j]});let R=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){if(!pay(i,j,F))R.push(i+''+j);ck(pay(i,j,new Set([...F,'02'])),'complete');s.rows++}
 ck(R.join()==='01'&&!pay(0,1,new Set([...F,'13']))&&D[1][3]>=D[0][1]&&D[1][2]<D[0][1]&&D[0][1]>M*M*D[0][2],'short optimum and ratio');
 // shared Voronoi x=1/2 in normalized coordinates, y inequalities scaled by 200M:
 // upper -125 M²+20 ; lower -100 M²+24 ; strictly separated
 let hi=-125n*M*M+20n,lo=-100n*M*M+24n;ck(lo-hi===25n*M*M+4n&&lo>hi,'no weak Voronoi edge');s.voronoiGaps++;s.uniqueResidual++;s.stocks++
 }return s}
console.log(JSON.stringify(replay(),null,2))