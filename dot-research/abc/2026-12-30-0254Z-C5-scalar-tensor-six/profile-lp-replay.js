function paths(K){let F=new Map;function rec(d,u,v,g,path){if(!d&&u===K){let key=v.concat(g).join(',');if(!F.has(key))F.set(key,path);return;}if(d){let w=v.slice(),h=g.slice(),z=d-1+u;if(z<K)w[z]++;if(path.endsWith("U")&&z>=0&&z<K)h[z]++;rec(d-1,u,w,h,path+"D")}if(u<K)rec(d,u+1,v,g,path+"U")}rec(K,0,Array(K).fill(0),Array(K).fill(0),"");return [...F].map(([key,path])=>({vec:key.split(",").map(Number).slice(0,K),g:key.split(",").map(Number).slice(K),path}));}

const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(n,d=1n)=>{if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,F=a=>String(a[0])+"/"+String(a[1]);
function* comb(n,k,l=0,J=[]){if(!k){yield J;return}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,i+1,[...J,i]);}
function det(M){let A=M.map(r=>r.slice()),n=A.length,d=1n,sgn=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&!A[p][k])p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sgn=-sgn}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)A[i][j]=(A[k][k]*A[i][j]-A[i][k]*A[k][j])/d;d=A[k][k]}return sgn*A[n-1][n-1]}
function solve(P,K){
 let Q=P.map(x=>{let [a,b,c,d]=x.vec,C=!a&&b===1&&c===2?1:0,E=c===3?1:0,F=!a&&!b&&c===2&&!x.g[2]?1:0,H=!a&&b&&d===2?1:!a&&!b&&c&&d===3?1:d===4?2:0;return x.g.slice(1,K).map((z,j)=>BigInt(z-x.vec[j])).concat([BigInt(C+2*E-2*a),BigInt(H-2*a),BigInt(C+2*E+2*F+H-4*a)])}),verts=new Map;let tested=0,feasible=0;
 for(let t=1;t<=Q[0].length+1;t++)for(let J of comb(P.length,t))for(let A of comb(Q[0].length,t-1)){
  tested++;let M=[J.map(()=>1n),...A.map(a=>J.map(j=>Q[j][a]))],dd=det(M);if(!dd)continue;
  let w=J.map((i,k)=>R(det(M.map((r,j)=>r.map((x,h)=>h===k?(j===0?1n:0n):x))),dd));
  if(w.some(x=>x[0]<=0n))continue;if(cmp(w.reduce((s,x)=>add(s,x),R(0n)),R(1n)))throw Error('sum weights');let qs=Q[0].map((_,i)=>J.reduce((s,j,k)=>add(s,mul(w[k],R(Q[j][i]))),R(0n)));if(A.some(i=>qs[i][0]!==0n))throw Error('active equality');if(qs.some(x=>x[0]>0n))continue;
  feasible++;let v=P[0].vec.map((_,i)=>J.reduce((s,j,k)=>add(s,mul(w[k],R(BigInt(P[j].vec[i])))),R(0n))),key=v.map(F).join(",");
  if(!verts.has(key))verts.set(key,{v,J,w:w.map(F)});
 }
 let V=[...verts.values()];V=V.map(a=>({...a,v:[...a.v,a.v.reduce((s,x)=>add(s,R(-x[0],x[1])),R(5n))]}));let max=R(-1n),best=[];
 for(let a of V)for(let b of V){let val=a.v.reduce((s,x,i)=>add(s,mul(x,b.v[K-i])),R(0n));let k=cmp(val,max);if(k>0){max=val;best=[]}if(k>=0&&best.length<20)best.push({a:{...a,v:a.v.map(F)},b:{...b,v:b.v.map(F)}})}
 return {tested,feasible,vertices:V.length,max:F(max),best}
}

const P=paths(4),ans=solve(P,4);if(P.length!==20||ans.tested!==657800||ans.vertices!==335||ans.max!=='141/25')throw Error('unexpected profile result');console.log(JSON.stringify({paths:P,...ans},null,2));