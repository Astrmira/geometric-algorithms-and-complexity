function replay(){
 function ck(x,m){if(!x)throw Error(m)}
 const eq=(n,m)=>n.join()===m.join(),N0=10000n;
 let src=[[[1,-5],[2,-11]],[[0,1],[1,0]],[[-1,0],[0,0]],[[-1,32],[-2,80]],[[0,-5],[-1,16]],[[1,0],[0,0]]].map(p=>p.map(a=>a.map(BigInt)));
 let I=[[112,53],[20,37],[-110,0],[-98,-108],[-2,-59],[110,0]].map(r=>r.map(BigInt));
 let plus=(a,b)=>a.map((v,i)=>v+b[i]),minus=(a,b)=>a.map((v,i)=>v-b[i]),times=(a,b)=>[a[0]*b[0],a[0]*b[1]+a[1]*b[0],a[1]*b[1]],scale=(a,k)=>a.map(v=>v*k);
 const cmp=(a,b)=>{for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]<b[i]?-1:1;return 0};
 function app(a,N){return a[0]*N*N+a[1]*N+a[2]}
 function pos(a){ck(a[0]>=0n&&2n*a[0]*N0+a[1]>=0n&&app(a,N0)>0n,'bad polynomial on full tail')}
 let Ed=[],B=[],id=[];for(let i=0;i<6;i++){B[i]=[];id[i]=[]}for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let x=minus(src[i][0],src[j][0]),y=minus(src[i][1],src[j][1]),f=plus(scale(times(x,x),3n),times(y,y));B[i][j]=B[j][i]=f;Ed.push([i,j]);id[i][j]=id[j][i]=Ed.length-1}
 let order=Ed.map((a,i)=>i).sort((a,b)=>cmp(B[Ed[a][0]][Ed[a][1]],B[Ed[b][0]][Ed[b][1]]));for(let j=1;j<order.length;j++){let [a,b]=Ed[order[j]],[c,d]=Ed[order[j-1]];pos(minus(B[a][b],B[c][d]))}
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){let [x,y]=src[i],[a,b]=src[j],[c,d]=src[k];pos(minus(times(minus(a,x),minus(d,y)),times(minus(b,y),minus(c,x))));let [X,Y]=I[i],[A,B]=I[j],[C,D]=I[k];ck((A-X)*(D-Y)-(B-Y)*(C-X)>0n,'integer orientation')}
 let iso=I.map(([x,y])=>I.map(([a,b])=>(x-a)**2n+(y-b)**2n));
 ck(new Set(Ed.map(([i,j])=>iso[i][j].toString())).size===15,'integer ties');
 function checkBank(D,expected){let F=D.map((r,t)=>r.findIndex((d,i)=>i!==t&&r.every((v,j)=>j===t||v>=d)));ck(eq(F,expected),'nearest');
 function misses(R){let L=[];for(let i=0;i<6;i++)for(let t=0;t<6;t++)if(i!==t&&!D.some((_,j)=>(F[i]===j||F[j]===i||R.some(([x,y])=>x===i&&y===j||x===j&&y===i))&&D[j][t]<D[i][t]))L.push([i,t]);return L}
 ck(!misses([[2,5]]).length&&!misses([[2,4],[1,5]]).length,'completion');let uncovered=misses([]);ck(uncovered.some(([i])=>i===2)&&uncovered.some(([i])=>i===5),'both needed');
 for(let [s,h] of [[2,4],[5,1]])for(let j=0;j<6;j++)if(s!==j&&!(F[s]===j||F[j]===s)&&!(s===2&&j===5||s===5&&j===2))ck(D[s][h]<=D[s][j],'minimal spoke');
 return uncovered}
 let DI=B.map((r,i)=>Array.from({length:6},(_,j)=>j===i?0n:app(r[j],N0)));let mi=checkBank(iso,[5,0,3,4,1,0]),mf=checkBank(DI,[1,4,3,4,3,0]);
 for(let i of [2,5])for(let j of [1,4])pos(minus(B[i][j],B[1][4]));
 pos(minus(scale(B[2][4],4n),B[2][5]));pos(minus(scale(B[1][5],4n),B[2][5]));
 let a=iso[2][4],b=iso[1][5],c=iso[2][5],r=c-a-b;ck(r<0n||r*r<4n*a*b,'integer strict gain');
 return {orderedPairGaps:14,allTailOrientationTriples:20,distinctDistances:15,integerCostsSquared:[Number(iso[2][5]),Number(a),Number(b)],integerUnpaid:mi,allTailUnpaid:mf,tailOrder:order.map(e=>Ed[e].join(''))}
}
console.log(JSON.stringify(replay(),null,2));
