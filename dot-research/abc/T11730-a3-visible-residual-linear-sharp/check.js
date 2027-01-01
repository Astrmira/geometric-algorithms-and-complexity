const A=(q,m)=>{if(!q)throw Error(m||"assertion")},Z=[0n,0n,0n,0n,0n];
const poly=(a=0n,b=0n,c=0n)=>[a,b,c,0n,0n],plus=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,b)=>{let z=Z.slice();for(let i=0;i<5;i++)for(let j=0;j<5-i;j++)z[i+j]+=a[i]*b[j];return z;},sg=a=>{for(let c of a)if(c)return c>0n?1:-1;return 0},cmp=(a,b)=>sg(sub(a,b)),key=(a,b)=>a<b?a+","+b:b+","+a;
let data=[],tot={stocks:0,rows:0,nearestComparisons:0,crossChecks:0,targetOrderChecks:0,planePairs:0,visibilityPairs:0,externalBarrierChecks:0,minCostChecks:0,exactUniqueNearest:0,zeroTriples:0};
for(let m of [1,2,3,4,5,8,16,32,64]){
 let M=BigInt(m>1?m*(m-1):1),T=Array.from({length:m},(_,i)=>10n*3n**BigInt(i)),Tm=T.at(-1),S=20n*Tm*M*M;
 let P=[[poly(),poly()],[poly(),poly(S)],[poly(0n,2n*S),poly(0n,0n,3n*S/2n)]],ci=[],ti=[];
 for(let i=1;i<=m;i++){let r=M+BigInt(i*(i-1)),n= P.length;ci.push(n);P.push([poly(0n,-r*S/M),poly(0n,0n,r*S/(10n*M)+r*r*S/(4n*Tm*M*M))]);}
 for(let i=1;i<=m;i++){let r=M+BigInt(i*(i-1)),A0=T[i-1]*S/10n-r*S/M+T[i-1]*r*S/(2n*Tm*M);ti.push(P.length);P.push([poly(0n,A0),poly(T[i-1]*S)]);}
 let bp=P.length;P.push([poly(0n,0n,S/4n),poly(5n*S/4n)]);
 let n=P.length,D=P.map((p,i)=>P.map(q=>{let dx=sub(p[0],q[0]),dy=sub(p[1],q[1]);return plus(mul(dx,dx),mul(dy,dy));}));
 function ori(a,b,c){let x=sub(P[b][0],P[a][0]),y=sub(P[b][1],P[a][1]),u=sub(P[c][0],P[a][0]),v=sub(P[c][1],P[a][1]);return sg(sub(mul(x,v),mul(y,u)));}
 function cross(e,f){return ori(e[0],e[1],f[0])*ori(e[0],e[1],f[1])<0&&ori(f[0],f[1],e[0])*ori(f[0],f[1],e[1])<0;}
 let F=new Set();for(let s=0;s<n;s++){let v=P.map((_,i)=>i).filter(i=>i!==s).sort((a,b)=>cmp(D[s][a],D[s][b]));A(cmp(D[s][v[0]],D[s][v[1]])<0,"unique nearest");F.add(key(s,v[0]));tot.nearestComparisons+=n-1;tot.exactUniqueNearest++;}
 let want=new Set([key(1,bp),key(0,2),key(0,ci[0]),key(bp,ti[0])]);for(let i=1;i<m;i++){want.add(key(ci[i-1],ci[i]));want.add(key(ti[i-1],ti[i]));}
 A([...F].sort().join("|")===[...want].sort().join("|")&&F.size===n-2,"F exact");
 let U=new Set([...F,key(0,1),key(1,2),...ci.map(v=>key(v,2))]),C=new Set([...F,key(0,1),key(1,2),...ci.map(v=>key(v,1))]);
 let external=[1,bp,...ti],local=[0,2,...ci],apos=P.map((_,u)=>u).filter(u=>u!==0&&cmp(D[u][1],D[0][1])<0);A(apos.length===2&&apos.includes(1)&&apos.includes(bp),"only actual a exit to b");A(cmp(D[0][1],D[0][bp])<0,"a cheapest b");
 for(let u of local)if(u!==2)for(let t of ti)A(cmp(D[2][t],D[u][t])<0,"d all local closest");
 for(let v of [2,...ci])for(let u of external)if(u!==1){A(cmp(D[v][1],D[v][u])<0,"minimum external b");tot.minCostChecks++;}
 let UE=[...U].map(e=>e.split(",").map(Number)),FE=[...F].map(e=>e.split(",").map(Number));for(let e of UE)for(let f of FE){A(!cross(e,f),"unrestricted optimum F-incompatible");tot.visibilityPairs++;}
 for(let G of [U,C])for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){A(P.some((_,u)=>u!==s&&G.has(key(s,u))&&cmp(D[u][t],D[s][t])<0),"strict nav");tot.rows++;}
 for(let i=0;i<m;i++){let s=ci[i],t=ti[i],local=[0,2,...ci].filter(u=>u!==s&&cmp(D[u][t],D[s][t])<0);A(local.join(",")==="2","only local d");
  for(let u of [0,...ci]){A(cmp(D[2][t],D[u][t])<0,"d top optimum");tot.targetOrderChecks++;}
  for(let b of [1,bp]){A(cross([s,2],[0,b]),"mandatory but nonforced barrier");tot.externalBarrierChecks++;}A(cmp(D[s][2],D[s][1])<0,"d minimum matching row");tot.crossChecks++;
  A(cmp(D[s][1],D[s][ti[0]])<0&&cmp(D[2][1],D[2][ti[0]])<0,"b shorter than top");}
 let CE=[...C].map(e=>e.split(",").map(Number));for(let i=0;i<CE.length;i++)for(let j=0;j<i;j++){A(!cross(CE[i],CE[j]),"plane alternative");tot.planePairs++;}
 let z=0;for(let i=0;i<n;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)if(!ori(i,j,k))z++;tot.zeroTriples+=z;
 A(U.size-n+1===m+1,"beta exact");
 data.push({m,n,forced:F.size,residual:U.size-F.size,beta:U.size-n+1,Tm:String(Tm),S:String(S),zeroTriples:z,ratioLimit:(m+2)/2});tot.stocks++;
}
console.log(JSON.stringify({tot,data},null,2));