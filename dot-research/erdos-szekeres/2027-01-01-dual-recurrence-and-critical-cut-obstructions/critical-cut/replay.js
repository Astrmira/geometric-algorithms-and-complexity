
function abs(x){return x<0n?-x:x}
function cross(a,b,c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
function construct(m){
 let max=5*m,C=BigInt(4*(max+1)**2+100),L=2n*C,G=100n*(L*BigInt(max+1)+C*BigInt(max+1)+1n),P=[],marks=[],cluster=[];
 for(let i=1;i<=m;i++){
  let A=5*i,B=5*(m+1-i),I=BigInt(i);
  for(let x=-A;x<=0;x++){let X=BigInt(x);if(x===0)marks.push(P.length);P.push([G*I+X,G*I*I+X*X-L*X]);cluster.push(i)}
  for(let x=1;x<=B;x++){let X=BigInt(x);P.push([G*I+X,G*I*I+C*X-X*X-L*X]);cluster.push(i)}
 }
 return{P,marks,cluster,C:String(C),L:String(L),G:String(G)}
}
function scan(P){
 let n=P.length,ed=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ed.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);
 ed.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:a[0]-b[0]||a[1]-b[1]});
 let run=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-1000000));for(let [i,j] of E)for(let k=0;k<=i;k++)if(A[k][i]>=0)A[k][j]=Math.max(A[k][j],A[k][i]+1);return A};
 let U=run(ed),V=run(ed.slice().reverse()),u=U.map((r,j)=>Math.max(...U.map(r=>r[j]))),v=V.map(r=>Math.max(...r));return{U,V,u,v}
}
function direct(P,marks){
 let n=P.length,Up=Array.from({length:n},()=>Array(n).fill(-1)),V=Array.from({length:n},()=>Array(n).fill(-1));
 for(let j=1;j<n;j++)for(let i=0;i<j;i++){Up[i][j]=1;for(let k=0;k<i;k++)if(cross(P[k],P[i],P[j])>0n)Up[i][j]=Math.max(Up[i][j],Up[k][i]+1)}
 for(let i=n-2;i>=0;i--)for(let j=i+1;j<n;j++){V[i][j]=1;for(let k=j+1;k<n;k++)if(cross(P[i],P[j],P[k])<0n)V[i][j]=Math.max(V[i][j],V[j][k]+1)}
 return {u:marks.map(j=>Math.max(...Up.map(r=>r[j]))),v:marks.map(i=>Math.max(...V[i]))};
}
function test(m){
 let obj=construct(m),{P,marks,cluster}=obj,n=P.length,tri=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 if(P[j][0]<=P[i][0])throw Error("x order");let dy=P[j][1]-P[i][1];if(cluster[i]===cluster[j]?dy>=0n:dy<=0n)throw Error("scale ordering");
 for(let k=j+1;k<n;k++){if(cross(P[i],P[j],P[k])===0n)throw Error("collinear");tri++}}
 let S=scan(P),D=5*(m+1),t=P.map((_,i)=>marks.includes(i)?0:4*n+1),E=[],F=[],Q=[],H=(i,j)=>S.U[i][j]+S.V[i][j],glob=0;
 for(let j=0;j<n;j++){E[j]=S.u[j];for(let i=0;i<j;i++)E[j]=Math.max(E[j],E[i]-t[i]+H(i,j)-1);glob=Math.max(glob,E[j]-t[j]+S.v[j])}
 for(let i=n-1;i>=0;i--){Q[i]=S.v[i];for(let j=i+1;j<n;j++)Q[i]=Math.max(Q[i],H(i,j)-1-t[j]+Q[j])}
 let critical=t.map((x,i)=>E[i]-x+Q[i]===glob),verts=critical.map((x,i)=>x?i:-1).filter(x=>x>=0),edges=0;if(glob!==D||verts.join(",")!==marks.join(","))throw Error("critical");
 for(let i of verts)for(let j of verts)if(i<j&&E[j]===E[i]-t[i]+H(i,j)-1)edges++;if(edges)throw Error("non-singleton");
 for(let i of verts)if(S.u[i]-t[i]+Q[i]!==glob||E[i]-t[i]+S.v[i]!==glob)throw Error("missing singleton");
 let d=direct(P,marks),u=marks.map(i=>S.u[i]),v=marks.map(i=>S.v[i]);if(d.u.join(",")!==u.join(",")||d.v.join(",")!==v.join(","))throw Error("direct mismatch");
 return{m,n,D,crit:verts,edges,minCutMass:m,u,v,triChecks:tri,H:marks.map((i,j)=>marks.slice(j+1).map(h=>H(i,h))),scales:{C:obj.C,L:obj.L,G:obj.G}};
}
function run(){return{cases:[2,3,4,5,6].map(test)}}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
