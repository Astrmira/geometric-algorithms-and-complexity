const fs=require("fs"),path=require("path"),base=process.argv[2]||__dirname,read=f=>JSON.parse(fs.readFileSync(path.join(base,f),"utf8"));
function audit(B){
let P=B.P.map(v=>v.map(BigInt)),L=B.L,checks=0,vertexTotal=0,signChecks=0,empty=0,onlyShared=0,pos=0,neg=0,nonproper=0,maxVertices=0,supports=[0,0,0,0,0];const ck=(x,m)=>{checks++;if(!x)throw Error(m+" "+checks)};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),comb=(n,k)=>{let R=[];function rec(s,p){if(p.length===k){R.push(p.slice());return}for(let i=s;i<=n-(k-p.length);i++){p.push(i);rec(i+1,p);p.pop()}}rec(0,[]);return R};
function det(M){let n=M.length;if(n===0)return 1n;if(n===1)return M[0][0];let s=0n;for(let j=0;j<n;j++)s+=(j%2?-1n:1n)*M[0][j]*det(M.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s}
let cols=Array(5),rows=Array(5);for(let k=1;k<=4;k++){cols[k]=comb(8,k);rows[k]=comb(4,k)}
let pairs=[];
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
 let A=L[i],C=L[j],S=A.filter(w=>C.includes(w));ck(S.length<=1,"linear cells");
 let id=[...A,...C],M=[id.map((w,z)=>z<4?1n:0n),id.map((w,z)=>z<4?0n:1n),id.map((w,z)=>(z<4?1n:-1n)*P[w][0]),id.map((w,z)=>(z<4?1n:-1n)*P[w][1])],b=[1n,1n,0n,0n],h=id.map((w,z)=>(z<4?1n:-1n)*P[w][2]),V=0,v0=0,signs=new Set();
 for(let k=1;k<=4;k++)for(let I of cols[k]){
  let a=null,D=null;for(let R of rows[k]){let U=R.map(r=>I.map(c=>M[r][c])),d=det(U);if(d===0n)continue;
   let sg=d>0n?1n:-1n;D=d*sg;a=I.map((_,c)=>sg*det(U.map((r,j)=>r.map((x,k)=>k===c?b[R[j]]:x))));break;
  }
  if(a===null||a.some(x=>x<=0n))continue;
  if(M.some((r,j)=>I.reduce((s,c,k)=>s+r[c]*a[k],0n)!==D*b[j]))continue;
  V++;supports[k]++;let F=I.reduce((s,c,k)=>s+h[c]*a[k],0n);
  let shared=!!S.length&&k===2&&I[0]===A.indexOf(S[0])&&I[1]===4+C.indexOf(S[0])&&a.every(x=>x===D);
  if(shared){ck(F===0n,"shared barycentric vertex");v0++}else{signs.add(F>0n?1:F<0n?-1:0);signChecks++}
 }
 if(S.length)ck(v0===1,"shared vertex exactly once");else ck(v0===0,"no shared");
 vertexTotal+=V;maxVertices=Math.max(maxVertices,V);
 if(V===0){ck(!S.length,"empty shared impossible");empty++}
 else if(V===v0)onlyShared++;
 else if(signs.size===1&&!signs.has(0)){if(signs.has(1))pos++;else neg++}
 else nonproper++;
 pairs.push({i,j,V,v0,signs:[...signs].sort()})
}
return {points:P.length,lines:L.length,pairs:L.length*(L.length-1)/2,vertexTotal,signChecks,empty,onlyShared,pos,neg,nonproper,maxVertices,supports,checks,pairDigest:pairs};
}
const tests=read("banks.json"),expected=read("control.json"),actual=tests.map(({name,B})=>{let r=audit(B);return {name,...Object.fromEntries(Object.entries(r).filter(([k])=>k!=="pairDigest"))}});if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("exact replay mismatch");console.log(JSON.stringify(actual,null,2));