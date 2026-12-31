function replay(){
 function ck(x,m){if(!x)throw Error(m)}
 const stats={familyBanks:0,actualRowsChecked:0,distanceOrderChecks:0,properCrossChecks:0,sixPointMasks:0,sixPointNavigable:0,sixPointPlaneNavigable:0};
 function sgn(a){return a<0n?-1:a>0n?1:0}
 function radicalSign(a,b,z){if(!b)return sgn(a);if(!a)return sgn(b);if(sgn(a)===sgn(b))return sgn(a);return sgn(a)*sgn(a*a-b*b*z)}
 function examine(compare,n,orderTag){let E=[],D=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let F=0;
 for(let t=0;t<n;t++)for(let s=0;s<n;s++)if(s!==t){let nearest=true;for(let u=0;u<n;u++)if(u!==t){stats.distanceOrderChecks++;if(compare(s,t,u,t)>0)nearest=false}if(nearest)F|=1<<E.findIndex(([a,b])=>(a===s&&b===t)||(a===t&&b===s))}
 let mask=(edges)=>edges.reduce((A,[a,b])=>A|(1<<E.findIndex(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b))),0);
 ck(F===mask([[0,5],[0,1],[1,4],[3,4],[2,3]]),'F');let residual=mask([[2,5]]),plane=mask([[2,4],[1,5]]);let rows=[];
 for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let R=0;for(let e=0;e<E.length;e++){let [a,b]=E[e],u=a===s?b:b===s?a:-1;if(u>=0&&compare(u,t,s,t)<0)R|=1<<e}rows.push(R);
 ck(R&(F|residual),'unrestricted row');ck(R&(F|plane),'plane row');stats.actualRowsChecked+=2;
 if(s===2&&t===1||s===5&&t===4)ck(!(R&F),'unpaid')}
 for(let [s,h] of [[2,4],[5,1]])for(let e=0;e<E.length;e++)if(!((F|residual)&(1<<e))&&(E[e][0]===s||E[e][1]===s))ck(compare(E[e][0],E[e][1],s,h)>=0,'minimum residual spoke');
 function noncross(M){for(let e=0;e<E.length;e++)if(M&(1<<e))for(let f=0;f<e;f++)if(M&(1<<f)){let [a,b]=E[e],[x,y]=E[f];stats.properCrossChecks++;if(a<x&&x<b&&b<y||x<a&&a<y&&y<b)return false}return true}
 ck(!noncross(F|residual)&&noncross(F|plane),'crossings');
 if(orderTag==='integer'){let free=((1<<E.length)-1)^F;
 for(let v=free;;v=(v-1)&free){stats.sixPointMasks++;if(rows.every(x=>x&(v|F))){stats.sixPointNavigable++;if(noncross(v|F))stats.sixPointPlaneNavigable++;if(!(v&residual)){
 // Any feasible non-25 solution must have each distinct source supported at cost at least its cheapest nonforced spoke.
 for(let [s,hot] of [[2,4],[5,1]])ck(E.some(([a,b],i)=>(v&(1<<i))&&(a===s||b===s)&&compare(a,b,s,hot)>=0),'two-source lower')}}if(v===0)break}}
 }
 let P=[[16,30],[152,3],[312,27],[336,108],[216,126],[64,123]],D=P.map(p=>P.map(q=>BigInt((p[0]-q[0])**2+(p[1]-q[1])**2)));
 examine((i,j,k,l)=>sgn(D[i][j]-D[k][l]),6,'integer');ck(D[2][5]===70720n&&D[2][4]===19017n&&D[1][5]===22144n,'costs');
 let diff=70720n-19017n-22144n;ck(diff*diff<4n*19017n*22144n,'strict gap');
 for(let v of [100,101,113,128,257,509,1000,1009,4096,10000,65536,100000,1000000]){
 let T=BigInt(v),R=T*T-6n*T,H=T*T-18n*T+9n,Z=R*H;
 // x coordinates in units √3; y coordinates in basis √R,√H, after common scaling by √3 T.
 let P=[[T,1n,1n],[1n,1n,0n],[-T,0n,0n],[-T,-1n,-1n],[-1n,-1n,0n],[T,0n,0n]];
 let E=P.map(p=>P.map(q=>{let dx=p[0]-q[0],dy=p[1]-q[1],dz=p[2]-q[2];return [3n*dx*dx+dy*dy*R+dz*dz*H,2n*dy*dz]}));
 function cmp(i,j,k,l){let [a,b]=E[i][j],[c,d]=E[k][l];return radicalSign(a-c,b-d,Z)}
 examine(cmp,6,'family');
 // All cyclic turns are positive, checked against direct signed determinants in the quadratic field.
 for(let i=0;i<6;i++){let p=P[i],q=P[(i+1)%6],v=P[(i+2)%6],a=(q[0]-p[0])*(v[1]-p[1])-(q[1]-p[1])*(v[0]-p[0]),b=(q[0]-p[0])*(v[2]-p[2])-(q[2]-p[2])*(v[0]-p[0]);ck(radicalSign(a*R,b,Z)>0,'strict convex')}
 stats.familyBanks++}
 return stats
}
console.log(JSON.stringify(replay(),null,2));
