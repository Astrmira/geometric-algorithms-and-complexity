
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
let O={family:[],cross:0,groupComp:0,states:0,deepStates:0,endpointChecks:0,triples:0};
for(let b=1;b<=6;b++){let K=build(b),{P,m,h,S}=K,z=verifyStructure(K);O.cross+=z.cross;O.groupComp+=z.groupComp;let D=[new Set];
 if(m>1){D.push(new Set(P.map((z,i)=>z.r===3?i:-1).filter(i=>i>=0).slice(0,m-1)));for(let r=0;r<3;r++)D.push(new Set(P.map((z,i)=>z.r===r&&z.group<m-1&&z.j===0?i:-1).filter(i=>i>=0)));for(let k=0;k<4;k++){let Q=new Set;while(Q.size<m-1)Q.add(R(P.length));D.push(Q)}}
 for(let i=0;i<D.length;i++){let deep=b<=3&&i<3,z=verifyState(K,D[i],deep);O.states++;O.deepStates+=deep?1:0;O.endpointChecks+=z.endpointChecks;O.triples+=z.triples}
 O.family.push({b,n:P.length,m,h,S,budget:m-1,V:h**3,J:h**3,states:D.length,deepStates:b<=3?Math.min(3,D.length):0})}
console.log(JSON.stringify(O))
