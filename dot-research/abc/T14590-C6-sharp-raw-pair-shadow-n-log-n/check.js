function pers(G){let n=G.length;for(let a=1;a<n-1;a++)for(let b=a+2;b<n-1;b++)if(G[a][b]){let ok=false;for(let x=a+1;x<b;x++)if(G[a][x]&&G[x][b]){ok=true;break}if(!ok)return false}
for(let a=1;a<n-1;a++)for(let b=a+1;b<n-1;b++)for(let c=b+1;c<n-1;c++)if(G[a][c])for(let d=c+1;d<n-1;d++)if(G[b][d]&&!G[a][d])return false;return true}
function xi(G){let n=G.length,F=[];for(let v=1;v<n-1;v++)for(let w=v+1;w<n-1;w++)if(G[v][w]){let a=v-1;while(!G[a][w])a--;let d=w+1;while(!G[v][d])d++;F.push([a,v,w,d])}return F}

function ck(x,m){if(!x)throw Error(m)}
function rec(r){if(r===1)return [[false]];let A=rec(r-1),m=A.length,k=2*m+1,b=m,G=Array.from({length:k},()=>Array(k).fill(false));function edge(i,j){if(i!==j)G[i][j]=G[j][i]=true}
for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(A[i][j]){edge(i,j);edge(b+1+i,b+1+j)}
for(let i=0;i<m;i++){edge(i,b);edge(b,b+1+i);for(let j=i;j<m;j++)edge(i,b+1+j)}
return G}
function aug(G){let k=G.length;return Array.from({length:k+2},(_,i)=>Array.from({length:k+2},(_,j)=>i!==j&&(i===0||j===0||i===k+1||j===k+1||G[i-1][j-1])))}
function audit(G){let k=G.length,bar=0,X=0,edges=0;ck(G.every((row,i)=>row.length===k&&row.every((v,j)=>v===G[j][i]&&(!v||i!==j))),"symmetric loopless");for(let a=0;a<k;a++){if(a<k-1)ck(G[a][a+1],"path");for(let b=a+1;b<k;b++)if(G[a][b]){edges++;if(b>a+1){bar++;let ok=false;for(let x=a+1;x<b;x++)if(G[a][x]&&G[x][b]){ok=true;break}ck(ok,"bar")}}}
for(let a=0;a<k;a++)for(let b=a+1;b<k;b++)for(let c=b+1;c<k;c++)if(G[a][c])for(let d=c+1;d<k;d++)if(G[b][d]){X++;ck(G[a][d],"X")}
return {edges,bar,X}}
function test(r){let G=rec(r),k=G.length,A=aug(G),a=audit(G),F=xi(A),L=new Set(F.map(t=>t.slice(0,2).join(','))),R=new Set(F.map(t=>t.slice(2).join(','))),f=(r-1)*2**(r-1);ck(L.size===f&&R.size===f,"count");ck(F.every(t=>t.some((v,i)=>i&&v===t[i-1]+1)),"parity");ck(G.every((row,i)=>row.every((v,j)=>v===G[k-1-i][k-1-j])),"reflection");ck(!L.has((k-1)+','+k)&&Array.from({length:k-1},(_,i)=>i).every(i=>L.has(i+','+(i+1))),"adjacency");return {r,k,N:k+2,...a,tetra:F.length,left:L.size,right:R.size,union:new Set([...L,...R]).size,parity:true}}
let rows=["65534","64973","63883","61911","57833","49489","33211","33119","65279","62721","56067","38151","61199","54047","46911","32767"].map(BigInt),k=rows.length-1,G=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>!!(rows[i+1]&(1n<<BigInt(j+1))))),a=audit(G),F=xi(aug(G)),L=[...new Set(F.map(t=>t.slice(0,2).join(',')))];ck(L.length===27);
console.log(JSON.stringify({counter:{k,N:k+2,...a,rows:rows.map(String),tetra:F.length,left:L},banks:[2,3,4,5,6,7].map(test)},null,2));
