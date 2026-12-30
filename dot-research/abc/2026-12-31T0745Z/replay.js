const fs=require("fs"),S=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),certs=[3,4].map(i=>JSON.parse(fs.readFileSync(process.argv[i],"utf8"))),P=S.P.map(p=>p.map(BigInt)),n=P.length,D=10n**24n;
const target=[[0,1,4,7,10],[0,1,4,7,13],[0,1,4,9,10]].map(x=>x.join(",")),assert=(b,s)=>{if(!b)throw Error(s)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=x=>dot(x,x),sg=x=>x>0n?1:x<0n?-1:0;
function* C(A,k,s=0,p=[]){if(!k){yield p;return;}for(let i=s;i<=A.length-k;i++)yield* C(A,k-1,i+1,[...p,A[i]]);}
const d3=([a,b,c])=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
function d4([a,b,c,d]){const m=(i,j)=>a[i]*b[j]-a[j]*b[i],z=(i,j)=>c[i]*d[j]-c[j]*d[i];return m(0,1)*z(2,3)-m(0,2)*z(1,3)+m(0,3)*z(1,2)+m(1,2)*z(0,3)-m(1,3)*z(0,2)+m(2,3)*z(0,1);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r;}return a;}
function normalize(z){const g=z.reduce(gcd,0n);assert(g!==0n,"zero row");return z.map(x=>x/g);}
function chart(pole){const R=P.map(p=>p.map((x,i)=>x-P[pole][i])),Q=R.map(d=>[norm(d),...d]),V=R.map(d=>[1n,...d,norm(d)]);Q.push([1n,0n,0n,0n]);V.push([0n,0n,0n,0n,1n]);return{Q,V};}
function plane(Q,pole,mover,exclude,K){assert(K.includes(pole)&&K.includes(mover)&&!K.includes(exclude),"plane labels");const A=K.filter(x=>x!==pole&&x!==mover).map(i=>Q[i]),c=[0,1,2,3].map(j=>(j%2?-1n:1n)*d3(A.map(r=>r.filter((_,i)=>i!==j)))),sg0=sg(dot(c,Q[mover]));assert(sg0,"seed GP");const z=BigInt(sg0)*(target.includes(K.join(","))?-1n:1n);return c.map(x=>x*z);}
function quad(V,pole,mover,exclude,K){assert(!K.includes(pole)&&K.includes(mover)&&!K.includes(exclude),"quad labels");const R=K.filter(x=>x!==mover).map(i=>V[i]),c=[0,1,2,3,4].map(j=>(j%2?-1n:1n)*d4(R.map(r=>r.filter((_,i)=>i!==j)))),sg0=sg(dot(c,V[mover]));assert(sg0,"seed GP");let w=c.map(x=>x*BigInt(sg0)*(target.includes(K.join(","))?-1n:1n));return{a:w[0],b:w.slice(1,4),c:w[4]};}
const counts={vertexTrips:0,verticesAcrossStages:0,tangents:0,secants:0,boxCoordinateChecks:0,vertexPairs:0};
function vertices(rows){const M=new Map;
 for(const T of C(rows,3)){counts.vertexTrips++;let z=[0,1,2,3].map(j=>(j%2?-1n:1n)*d3(T.map(r=>r.filter((_,i)=>i!==j))));if(!z[0])continue;if(z[0]<0n)z=z.map(x=>-x);if(rows.some(r=>dot(r,z)<0n))continue;z=normalize(z);M.set(z.join(","),z);}
 counts.verticesAcrossStages+=M.size;return [...M.values()];
}
function cell(Q,V,pole,mover,other,E){
 const rows=E.sets.map(K=>plane(Q,pole,mover,other,K)),R=E.bound.ids.map(i=>rows[i]),A=R.map(r=>r.slice(1));let w=A.map((_,i)=>(i%2?-1n:1n)*d3(A.filter((_,j)=>j!==i)));if(w.every(x=>x<0n))w=w.map(x=>-x);assert(w.every(x=>x>0n)&&JSON.stringify(w.map(String))===JSON.stringify(E.bound.weights),"bound cofactor weights");assert([0,1,2].every(j=>A.reduce((s,a,i)=>s+w[i]*a[j],0n)===0n),"bound rank/normal sum");
 let W=vertices(rows);const stages=[{vertices:W.length,constraints:rows.length}];
 const rounds=E.rounds||[E.tangents.map(t=>({kind:"tangent",...t}))];
 for(const R0 of rounds){const extra=[];for(const c0 of R0){const {a,b,c}=quad(V,pole,mover,other,c0.K);if(c0.kind==="tangent"){assert(a<0n,"not concave");const t=c0.point.map(BigInt),d=t[0],v=t.slice(1);assert(d>0n,"rational tangent point");extra.push(normalize([c*d*d-a*norm(v),...b.map((x,i)=>x*d*d+2n*a*v[i]*d)]));counts.tangents++;}
 else{assert(c0.kind==="secant"&&a>0n,"not convex secant");const lo=c0.box.lo.map(BigInt),hi=c0.box.hi.map(BigInt);assert(lo.every((x,j)=>x<=hi[j]),"box order");for(const z of W)for(let j=0;j<3;j++){counts.boxCoordinateChecks++;assert(lo[j]*z[0]<=D*z[j+1]&&D*z[j+1]<=hi[j]*z[0],"box does not contain full previous outer cell");}extra.push(normalize([c*D*D-a*dot(lo,hi),...b.map((x,j)=>x*D*D+a*(lo[j]+hi[j])*D)]));counts.secants++;}
 }
 rows.push(...extra);W=vertices(rows);stages.push({vertices:W.length,constraints:rows.length});
 }
 const expected=E.vertices.map(x=>x.join(",")).sort(),actual=W.map(x=>x.join(",")).sort();assert(JSON.stringify(expected)===JSON.stringify(actual),"final full vertex list mismatch");return{W,stages};
}
const runs=[];for(const E of certs){const [m1,m2]=E.pair,p=E.pole,{Q,V}=chart(p),A=cell(Q,V,p,m1,m2,E.A),B=cell(Q,V,p,m2,m1,E.B),K=E.obstruction,T=K.filter(i=>i!==p&&i!==m1&&i!==m2);assert(K.includes(p)&&K.includes(m1)&&K.includes(m2),"invalid joint basis");const goal=sg(d4([Q[m1],Q[m2],Q[T[0]],Q[T[1]]]))*(target.includes(K.join(","))?-1:1);let z0=0,neg=0;for(const x of A.W)for(const y of B.W){const z=sg(d4([x,y,Q[T[0]],Q[T[1]]]))*goal;counts.vertexPairs++;assert(z<=0,"positive required basis vertex pair");if(z===0)z0++;else neg++;}runs.push({pair:E.pair,pole:p,stagesA:A.stages,stagesB:B.stages,obstruction:K,nonpositivePairs:z0+neg,zero:z0,negative:neg});}
console.log(JSON.stringify({counts,runs},null,2));