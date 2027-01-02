function run(){
let seed=0xf83e1c;const rnd=m=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%m};
function majority(p,q){return p.filter((x,i)=>x<q[i]).length>=2}
function color(p,q){let z=p.map((x,i)=>x<q[i]);for(let r=0;r<3;r++)if(z[r]===z[(r+1)%3])return r;throw Error('color')}
function rainbow(p,q,r){return new Set([color(p,q),color(q,r),color(r,p)]).size===3}
function cycle(p,q,r){return majority(p,q)&&majority(q,r)&&majority(r,p)||majority(q,p)&&majority(r,q)&&majority(p,r)}
function H(P,r,u=-Infinity,v=Infinity){let Q=P.filter(p=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a[r]-b[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let x=1;for(let j=0;j<i;j++)if(Q[j][(r+1)%3]<Q[i][(r+1)%3])x=Math.max(x,D[j]+1);D.push(x);m=Math.max(m,x)}return m}
function B(P,r){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){let h=H(P,r,A[i-1],C[j-1]),e=h-T[i-1][j]-T[i][j-1]+T[i-1][j-1];T[i][j]=h;if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('mixed')}return B}
function counts(P){let G=[0,1,2].map(r=>B(P,r)),V=0,J=0,K=0;for(let f of G[0])for(let g of G[1])for(let h of G[2]){let u=[f[0],g[0],h[0]],l=[h[1],f[1],g[1]];if(l.some((x,r)=>x>u[r]))continue;K++;V+=l.reduce((a,b)=>a+b,0)<=0&&u.reduce((a,b)=>a+b,0)>=0;J+=P.some(p=>p.every((x,r)=>x>=l[r]))&&P.some(p=>p.every((x,r)=>x<=u[r]))}return{V,J,K}}
let stats={stocks:0,triangleChecks:0,rainbows:0,free:0,allArcsOverlap:0,freeOverlap:0,lowerEndpointFailure:0,upperEndpointFailure:0,sharedTarget:0,sharedSource:0,criticalCounts:0};
for(let t=0;t<480;t++){let n=3+rnd(6),P=[];while(P.length<n){let a=rnd(500),c=rnd(500),p=[a,c,-a-c];if(!P.some(q=>q.some((x,i)=>x===p[i])))P.push(p)}stats.stocks++;let rf=true;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let a=rainbow(P[i],P[j],P[k]),b=cycle(P[i],P[j],P[k]);if(a!==b)throw Error('rainbow-cycle');stats.triangleChecks++;if(a){stats.rainbows++;rf=false}}
let Q=P.slice().sort((p,q)=>majority(p,q)?-1:p===q?0:1),trans=!Q.some((p,i)=>Q.slice(i+1).some(q=>!majority(p,q)));if(rf!==trans)throw Error('global transitive');stats.free+=rf;let A=[0,1,2].map(r=>P.flatMap((p,i)=>P.flatMap((q,j)=>i===j||p[r]<q[r]&&p[(r+1)%3]<q[(r+1)%3]?[[i,j]]:[])));
for(let f of A[0])for(let g of A[1])for(let h of A[2]){let p=[P[f[0]],P[g[0]],P[h[0]]],q=[P[f[1]],P[g[1]],P[h[1]]],u=p.map((x,r)=>x[r]),l=[q[2][0],q[0][1],q[1][2]];if(l.some((x,r)=>x>u[r]))continue;
stats.allArcsOverlap++;stats.freeOverlap+=rf;let low=q.some(x=>x.every((v,r)=>v>=l[r])),high=p.some(x=>x.every((v,r)=>v<=u[r]));stats.sharedTarget+=new Set(q).size<3;stats.sharedSource+=new Set(p).size<3;
if(!low){if(new Set(q).size<3||!rainbow(...q)||rf)throw Error('lower');stats.lowerEndpointFailure++}
if(!high){if(new Set(p).size<3||!rainbow(...p)||rf)throw Error('upper');stats.upperEndpointFailure++}
}
if(rf){let x=counts(P);if(x.K!==x.J||x.J!==x.V)throw Error('critical count');stats.criticalCounts++}}
let P=[[0,0,0]];for(let s=0;s<3;s++){let M=1+Math.max(...P.flat().map(Math.abs))*3,dir=[0,0,0];dir[s]=M;dir[(s+1)%3]=M;dir[(s+2)%3]=-2*M;P=P.concat(P.map(p=>p.map((x,i)=>x+dir[i])))}
let z=counts(P),loss=P.map((p,i)=>z.J-counts(P.filter((q,j)=>i!==j)).J),Q=P.slice().sort((p,q)=>majority(p,q)?-1:p===q?0:1);if(Q.some((p,i)=>Q.slice(i+1).some(q=>!majority(p,q)))||z.J!==8||loss.some(x=>x!==0))throw Error('eight control');
let M=1000000,X=P.map(([a,c,d])=>[M*a,M*c+a*a,M*d-a*a]);for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++){for(let r=0;r<3;r++)if(Math.sign(X[i][r]-X[j][r])!==Math.sign(P[i][r]-P[j][r]))throw Error('GP rank');for(let k=j+1;k<X.length;k++){let A=X[i].map(BigInt),B=X[j].map(BigInt),C=X[k].map(BigInt);if((B[0]-A[0])*(C[1]-A[1])===(B[1]-A[1])*(C[0]-A[0]))throw Error('not strict GP')}}let Z=counts(X),D=X.map((p,i)=>Z.J-counts(X.filter((q,j)=>i!==j)).J);if(Z.J!==8||Z.V!==8||D.some(v=>v!==0))throw Error('GP zero deletion');return {stats,zeroDeletion:{P,z,loss,majorityOrder:Q,strictGP:X,strictCounts:Z,strictLoss:D}};
}
console.log(JSON.stringify(run(),null,2));
