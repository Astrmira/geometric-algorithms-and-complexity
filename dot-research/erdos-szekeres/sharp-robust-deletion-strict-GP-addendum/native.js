
let seed=202701021215;function R(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
function config(groups,len,pi){let D=2*len+3,M=D*groups+len+7,A=[];for(let g=0;g<groups;g++)for(let j=0;j<len;j++){let u=M*g+j,w=D*pi[g]-2*j,v=-u-w;A.push({z:[u,v,w],group:g,j})}return A}
function build(b){let m=b*b,h=2*b,pi=Array.from({length:m},(_,g)=>b*Math.floor(g/b)+b-1-(g%b)),Q=config(m,h,pi),W=config(b,b,Array.from({length:b},(_,i)=>i)),S=10*(1+Math.max(...Q.concat(W).flatMap(z=>z.z.map(Math.abs)))),centers=[[4,-3,-1],[-1,4,-3],[-3,-1,4]],P=[];
for(let r=0;r<3;r++)for(let q of Q){let z=centers[r].map(v=>v*S);for(let k=0;k<3;k++)z[(r+k)%3]+=q.z[k];P.push({z,r,group:q.group,j:q.j})}for(let q of W)P.push({z:q.z.slice(),r:3,group:q.group,j:q.j});return{P,m,h,S,b}}
function ordinary(x,y,r){return x.z[r]<y.z[r]&&x.z[(r+1)%3]<y.z[(r+1)%3]}
function ranks(P,r){let idx=P.map((_,i)=>i).sort((i,j)=>P[i].z[r]-P[j].z[r]),e=Array(P.length).fill(1),s=Array(P.length).fill(1);for(let i=0;i<idx.length;i++)for(let j=0;j<i;j++)if(ordinary(P[idx[j]],P[idx[i]],r))e[idx[i]]=Math.max(e[idx[i]],e[idx[j]]+1);
 for(let i=idx.length-1;i>=0;i--)for(let j=i+1;j<idx.length;j++)if(ordinary(P[idx[i]],P[idx[j]],r))s[idx[i]]=Math.max(s[idx[i]],s[idx[j]]+1);return {idx,e,s,height:Math.max(0,...e)}}
function tails(a){let T=[];for(let v of a){let j=T.findIndex(z=>z>v);if(j<0)T.push(v);else T[j]=v}return T.length}
function actualArcs(P,r){let n=P.length,A=P.map((_,i)=>i).sort((i,j)=>P[i].z[r]-P[j].z[r]),B=P.map((_,i)=>i).sort((i,j)=>P[i].z[(r+1)%3]-P[j].z[(r+1)%3]),M=new Map(B.map((i,j)=>[i,j])),v=A.map(i=>M.get(i)),H=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>tails(v.slice(i).filter(x=>x<j)))),F=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){let d=H[i][j+1]-H[i+1][j+1]-H[i][j]+H[i+1][j];if(d!==0&&d!==1)throw Error("mixed");if(d)F.push([A[i],B[j]])}return F}
function verifyStructure(K){let{P,b,h,m,S}=K,n=P.length;if(n!==6*b*b*b+b*b||P.some(z=>z.z.reduce((a,b)=>a+b,0)!==0)||[0,1,2].some(r=>new Set(P.map(z=>z.z[r])).size!==n))throw Error("GP");
 let cross=0,groupComp=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let x=P[i],y=P[j];if(x.r===y.r){
 if(x.r<3){if(ordinary(x,y,x.r)!==(x.group===y.group)||ordinary(y,x,x.r))throw Error("local chain");if(x.group===y.group){for(let r=0;r<3;r++)if(r!==x.r&&(ordinary(x,y,r)||ordinary(y,x,r)))throw Error("local other");groupComp++}}
 }else {let X=x,Y=y,role=-1,dir=0;if(Y.r===3){role=(X.r+1)%3;dir=1}else{for(let r=0;r<3;r++)if(X.r===(r+2)%3&&Y.r===(r+1)%3){role=r;dir=1}else if(Y.r===(r+2)%3&&X.r===(r+1)%3){role=r;dir=-1}}
 for(let r=0;r<3;r++)if(ordinary(X,Y,r)!==(r===role&&dir===1)||ordinary(Y,X,r)!==(r===role&&dir===-1))throw Error("cross");cross++}}
 for(let r=0;r<3;r++)for(let j=0;j<4;j++){let z=ranks(P.filter(x=>x.r===j),r);if(z.height>(r===j?h:b)||r===j&&z.height!==h)throw Error("cluster height")}
 return{cross,groupComp}}
function verifyState(K,D,deep){let{P,b,h,m,S}=K,Q=P.filter((_,i)=>!D.has(i)),W=Q.filter(z=>z.r===3);if(D.size>m-1||!W.length)throw Error("budget");let endpointChecks=0,F=[];for(let r=0;r<3;r++){let z=ranks(Q,r);if(z.height!==h)throw Error("global height");let U=Array(h+1).fill(-Infinity),V=Array(h+1).fill(Infinity);for(let i=0;i<Q.length;i++){U[z.s[i]]=Math.max(U[z.s[i]],Q[i].z[r]);V[z.e[i]]=Math.min(V[z.e[i]],Q[i].z[(r+1)%3])}for(let i=1;i<=h;i++){if(U[i]<=Math.max(...W.map(w=>w.z[r]))||V[i]>=Math.min(...W.map(w=>w.z[(r+1)%3])))throw Error("margin");endpointChecks+=2}
 if(deep){let A=actualArcs(Q,r);if(A.length!==h)throw Error("arc count");for(let[i,j]of A)if(Q[i].z[r]!==U[z.s[i]]||Q[j].z[(r+1)%3]!==V[z.e[j]])throw Error("rank endpoints");F.push(A)}}
 let triples=0;if(deep){for(let a of F[0])for(let b of F[1])for(let c of F[2]){let A=[a,b,c],low=[0,1,2].map(r=>Q[A[(r+2)%3][1]].z[r]),up=[0,1,2].map(r=>Q[A[r][0]].z[r]);if(low.some((v,r)=>v>up[r])||low.reduce((a,b)=>a+b,0)>0||up.reduce((a,b)=>a+b,0)<0)throw Error("feasible");if(!W.some(w=>[0,1,2].every(r=>w.z[r]>=low[r]&&w.z[r]<=up[r])))throw Error("witness");triples++}if(triples!==h**3)throw Error("triple count")}
 return{endpointChecks,triples}}

function perturb(P){let A=P.reduce((m,q)=>Math.max(m,Math.abs(q.z[0])),0),U=2n*BigInt(A)+1n,Q=1n+U**3n+U**2n;return {Q,R:P.map(q=>{let[a,c,d]=q.z.map(BigInt),a2=a*a;return [Q*a,Q*c+a2,Q*d-a2]})}}
let O=[];for(let b=1;b<=3;b++){let K=build(b),P=K.P,{Q,R}=perturb(P),n=P.length,orders=0,detChecks=0,origCollinear=0,states=0,tripleWitnesses=0;
 for(let r=0;r<3;r++)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if((P[i].z[r]<P[j].z[r])!==(R[i][r]<R[j][r])||R[i][r]===R[j][r])throw Error("order");orders++}
 for(let z of R)if(z[0]+z[1]+z[2]!==0n)throw Error("sum");
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let p=R[i],q=R[j],r=R[k],D=(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);if(D===0n)throw Error("collinear");detChecks++;let a=P[i].z,c=P[j].z,d=P[k].z;if((c[0]-a[0])*(d[1]-a[1])-(c[1]-a[1])*(d[0]-a[0])===0)origCollinear++}
 let D=[new Set];if(K.m>1){D.push(new Set(P.map((z,i)=>z.r===3?i:-1).filter(i=>i>=0).slice(0,K.m-1)));D.push(new Set(P.map((z,i)=>z.r===0&&z.group<K.m-1&&z.j===0?i:-1).filter(i=>i>=0)))}
 for(let S of D){let I=P.map((_,i)=>i).filter(i=>!S.has(i)),P1=I.map(i=>P[i]),W=I.filter(i=>P[i].r===3),F=[0,1,2].map(r=>actualArcs(P1,r));for(let r=0;r<3;r++){if(F[r].length!==K.h)throw Error("height");for(let[i,j]of F[r])for(let w of W){if(!(R[I[i]][r]>R[w][r]&&R[I[j]][(r+1)%3]<R[w][(r+1)%3]))throw Error("strict witness")}}states++;tripleWitnesses+=K.h**3}
 O.push({b,n,Q:Q.toString(),orders,detChecks,origCollinear,states,tripleWitnesses})
}
console.log(JSON.stringify(O))
