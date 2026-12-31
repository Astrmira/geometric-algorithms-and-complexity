function replay(){let s={stocks:0,orientations:0,admissibility:0,incircle:0,rows:0};const ck=(x,m)=>{if(!x)throw Error(m)},D=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);for(let N of [10n,20n,100n,1000n,1000000n]){
 let K=4n*N**3n,P=[[-K,4n*N*N],[0n,0n],[4n*N,-1n],[K-4n*N,-1n],[K,0n],[2n*K,8n*N*N],[K,6n*N**4n+4n*N*N]],n=P.length;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){ck(ori(P[i],P[j],P[k])>0n,'convex');s.orientations++}
 let cross=(a,b,c,d)=>ori(P[a],P[b],P[c])*ori(P[a],P[b],P[d])<0n&&ori(P[c],P[d],P[a])*ori(P[c],P[d],P[b])<0n;ck(cross(1,4,0,2)&&cross(1,4,5,3)&&!cross(0,2,5,3),'true crossing rays');
 for(let i of [0,5,6])for(let j of [2,3]){ck(D(P[1],P[j])<D(P[i],P[j])||D(P[4],P[j])<D(P[i],P[j]),'lower admissible');ck(D(P[1],P[i])<D(P[i],P[j])||D(P[4],P[i])<D(P[i],P[j]),'upper admissible');s.admissibility+=2}
 ck(D(P[2],P[6])<D(P[0],P[6])&&D(P[1],P[6])>=D(P[0],P[6])&&D(P[4],P[6])<D(P[0],P[6])&&D(P[5],P[6])<D(P[0],P[6]),'mark comparisons');s.rows+=4;
 let cx=K/2n,cy=4n*N**3n*N+2n*N*N,ctr=[cx,cy];ck(D(P[5],ctr)<D(P[1],ctr)&&D(P[0],ctr)===D(P[1],ctr)&&D(P[4],ctr)===D(P[1],ctr),'strict interior circumcircle');s.incircle++;
 let M2=D(P[5],P[3]);ck(M2>D(P[0],P[2]),'max ray');let h2=D(P[0],P[5]),z=h2-K*K-M2;ck(z>0n&&z*z>4n*K*K*M2,'long exceeds B+M');s.stocks++
 }return s}
console.log(JSON.stringify(replay(),null,2))