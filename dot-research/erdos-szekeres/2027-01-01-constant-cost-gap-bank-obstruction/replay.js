
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function bank(m,step){
 let A=Array.from({length:m},(_,i)=>step*(i+1)),B=Array.from({length:m},(_,i)=>step*(m-i)),L=1n;for(let c of A.concat(B))L=L*BigInt(c+1)/gcd(L,BigInt(c+1));
 let X=20n*L,D=100000n*BigInt(m+1)**3n,Y=D*X*X,epsdiv=1000n*BigInt(m+1),etadiv=10000n*BigInt(m+1),P=[],marks=[],types=[];
 for(let i=0;i<=m;i++){let I=BigInt(i);marks.push(P.length);P.push([I*X,I*I*X*X]);types.push("mark");if(i===m)break;
 for(let j=1;j<=A[i];j++){let t=8n*L+L*BigInt(j)/BigInt(A[i]+1),y=-Y-(Y/(epsdiv*X))*t+(Y/(etadiv*X*X))*t*t;P.push([I*X+t,y]);types.push("lower")}
 for(let j=1;j<=B[i];j++){let t=14n*L+L*BigInt(j)/BigInt(B[i]+1),y=Y-(Y/(epsdiv*X))*t-(Y/(etadiv*X*X))*t*t;P.push([I*X+t,y]);types.push("upper")}}
 let K=100n*(BigInt(m)*X+Y+1n)**4n,Q=P.map(([x,y])=>[x,y*K+x*x]);return{Q,marks,A,B,X:String(X),Y:String(Y),K:String(K),types,base:P}
}
function getRanks(Q,marks){
 let n=Q.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j,Q[j][1]-Q[i][1],Q[j][0]-Q[i][0]]);
 E.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:a[0]-b[0]||a[1]-b[1]});
 let u=Array(n).fill(0),v=Array(n).fill(0);for(let [a,b] of E)u[b]=Math.max(u[b],u[a]+1);for(let [a,b] of E)v[a]=Math.max(v[a],v[b]+1)
 let scan=rev=>marks.map(a=>{let d=Array(n).fill(-1e9);d[a]=0;for(let h=0;h<E.length;h++){let [i,j]=E[rev?E.length-1-h:h];if(d[i]>=0)d[j]=Math.max(d[j],d[i]+1)}return marks.map(j=>d[j])});
 let U=scan(false),C=scan(true);return{u:marks.map(i=>u[i]),v:marks.map(i=>v[i]),U,C}
}

function area(P,i,j,k){return(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[k][0]-P[i][0])*(P[j][1]-P[i][1])}
function direct(Q,marks){
 let n=Q.length,cap=sgn=>marks.map(a=>{let A=Array.from({length:n},()=>Array(n).fill(-1e9)),R=Array(n).fill(-1e9);R[a]=0;
 for(let j=a+1;j<n;j++){A[a][j]=1;for(let h=a+1;h<j;h++)for(let k=a;k<h;k++)if(area(Q,k,h,j)*BigInt(sgn)>0n)A[h][j]=Math.max(A[h][j],A[k][h]+1);for(let h=a;h<j;h++)R[j]=Math.max(R[j],A[h][j])}return marks.map(i=>R[i])});
 let up=Array.from({length:n},()=>Array(n).fill(-1e9)),down=Array.from({length:n},()=>Array(n).fill(-1e9));
 for(let j=1;j<n;j++)for(let i=0;i<j;i++){up[i][j]=1;for(let h=0;h<i;h++)if(area(Q,h,i,j)>0n)up[i][j]=Math.max(up[i][j],up[h][i]+1)}
 for(let i=n-2;i>=0;i--)for(let j=i+1;j<n;j++){down[i][j]=1;for(let h=j+1;h<n;h++)if(area(Q,i,j,h)<0n)down[i][j]=Math.max(down[i][j],down[j][h]+1)}
 return{U:cap(1),C:cap(-1),u:marks.map(i=>Math.max(0,...up.map(r=>r[i]))),v:marks.map(i=>Math.max(0,...down[i]))}
}
function optionalTwo(G,ids){
 let W=(a,b)=>a<0?G.u[b]:G.U[a][b]+G.C[a][b]-1,cur=new Map([["-1,-1",0]]);
 for(let i of ids){let N=new Map(cur);for(let [key,z] of cur){let [a,b]=key.split(",").map(Number);for(let [x,y] of [[a,b],[b,a]]){let k=i+","+y,score=z+W(x,i);N.set(k,Math.max(N.get(k)??-1e9,score))}}cur=N}
 let z=0;for(let [key,v] of cur){let[a,b]=key.split(",").map(Number);z=Math.max(z,v+(a<0?0:G.v[a])+(b<0?0:G.v[b]))}return z
}
function ctrl(m){
 let P=bank(m,1),G=getRanks(P.Q,P.marks),n=P.Q.length,t=0,pairChecks=0,ids=Array.from({length:m-4},(_,j)=>j+2),K=BigInt(P.K),X=BigInt(P.X),Y=BigInt(P.Y),ediv=1000n*BigInt(m+1),gap=P.marks.map((_,i)=>i),types=P.types,cluster=Array(n);
 for(let h=0;h<m;h++)for(let i=P.marks[h];i<P.marks[h+1];i++)cluster[i]=h;cluster[n-1]=m;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  let dx=P.Q[b][0]-P.Q[a][0],dy=P.Q[b][1]-P.Q[a][1];if(dx<=0n)throw Error("projection");
  let scaled=dy*X*ediv,den=dx*Y*K;
  if(types[a]===types[b]&&types[a]!=="mark"){
    if(cluster[a]===cluster[b]?(2n*scaled>=-den||scaled<=-2n*den):2n*scaled<=-den)throw Error("band slope");
    if(scaled<=-2n*den)throw Error("same band too steep")
  }else if(types[a]===types[b]&&types[a]==="mark"){if(dy<=0n||2n*scaled>=den)throw Error("mark slope")}
  else{let order={lower:0,mark:1,upper:2};if(order[types[a]]>order[types[b]]?scaled>=-10n*den:scaled<=10n*den)throw Error("between bands")}
  pairChecks++;
 }
 if(m<=12)for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){let z=area(P.Q,a,b,c),old=area(P.base,a,b,c);if(!z||old&&(old>0n)!==(z>0n))throw Error("GP/perturbation");t++}
 if(m<=8){let D=direct(P.Q,P.marks);if(JSON.stringify(D.U)!==JSON.stringify(G.U)||JSON.stringify(D.C)!==JSON.stringify(G.C)||D.u.join(",")!==G.u.join(",")||D.v.join(",")!==G.v.join(","))throw Error("independent rank DP")}
 for(let i=0;i<m;i++)for(let j=i+1;j<=m;j++)if(G.U[i][j]!==P.A[j-1]+1||G.C[i][j]!==P.B[i]+1)throw Error("exact cross ranks");
 for(let j=1;j<=m;j++)if(G.u[j]>P.A[j-1]+2||j>=2&&G.u[j]!==P.A[j-1]+2)throw Error("global u");
 for(let i=0;i<m;i++)if(G.v[i]>P.B[i]+2||i<=m-3&&G.v[i]!==P.B[i]+2)throw Error("global v");
 let r=ids.map(i=>G.u[i]+G.v[i]),sum=r.reduce((s,x)=>s+x,0),L=sum-3*(ids.length-1),split=optionalTwo(G,ids);if(split!==L+3)throw Error("split score");
 let pairs=0;for(let i of ids)for(let j of ids)if(i<j){if(1+G.u[j]+G.v[i]-G.U[i][j]-G.C[i][j]!==3)throw Error("unit 3 complete");pairs++}
 return{m,n,k:ids.length,markedIDs:ids,rankU:G.u,rankV:G.v,pairChecks,tripleChecks:t,independentRankDP:m<=8,allInteriorConnectorCost:3,markedPairs:pairs,connectorSum:3*(ids.length-1),singletonSum:sum,pathScore:L,bestOptionalTwo:split,splitGain:split-L,scales:{X:P.X,Y:P.Y,K:P.K}}
}
function run(mode="default"){return{mode,cases:(mode==="small"?[6,8]:[6,8,12,16,20,25]).map(ctrl)}}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
