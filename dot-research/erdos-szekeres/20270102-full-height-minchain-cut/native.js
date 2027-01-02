function run(){
const cases=[[[39,110,-149],[76,108,-184],[175,213,-388],[178,132,-310],[250,100,-350]],[[46,335,-381],[63,406,-469],[128,86,-214],[218,61,-279],[284,241,-525],[378,145,-523]]];
function H(P,r,u=-Infinity,v=Infinity){let Q=P.filter(p=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a[r]-b[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let x=1;for(let j=0;j<i;j++)if(Q[j][(r+1)%3]<Q[i][(r+1)%3])x=Math.max(x,D[j]+1);D.push(x);m=Math.max(m,x)}return m}
function B(P,r){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),D=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){let h=H(P,r,A[i-1],C[j-1]),e=h-D[i-1][j]-D[i][j-1]+D[i-1][j-1];D[i][j]=h;if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('mixed');}return B}
function K(P,r,g){let n=P.length,M=[];for(let mask=1;mask<(1<<n);mask++){let Q=P.filter((p,i)=>mask>>i&1);if(Q.length===g&&H(Q,r)===g)M.push(mask)}let F=Array(1<<n).fill(-Infinity);F[0]=0;for(let mask=0;mask<F.length;mask++)for(let m of M)if(!(mask&m))F[mask|m]=Math.max(F[mask|m],F[mask]+1);let k=Math.max(...F),cut=n+1,cm=[];for(let mask=1;mask<F.length;mask++)if(M.every(m=>m&mask)){let nbits=mask.toString(2).replace(/0/g,'').length;if(nbits<cut){cut=nbits;cm=[]}if(nbits===cut)cm.push(mask)}if(k!==cut)throw Error('Menger');return {k,maxchains:M,mincuts:cm};}
function GP(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if((P[j][0]-P[i][0])*(P[k][1]-P[i][1])===(P[j][1]-P[i][1])*(P[k][0]-P[i][0]))return false;return true}
function profile(P){let Bk=[0,1,2].map(r=>B(P,r)),out=[];for(let r=0;r<3;r++){let Q=P.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]),g=H(Q,0),mc=K(Q,0,g),MV=0,MJ=0,V=0,J=0;for(let[C,D]of Bk[(r+1)%3])for(let[E,A]of Bk[(r+2)%3])if(D<=E){let v=H(Q,0,Math.max(A,-C-E),Math.min(C,-A-D));MV+=v===g;V+=v;let S=Q.filter(p=>p[0]>=A&&p[2]>=D),T=Q.filter(p=>p[1]<=C&&p[2]<=E);if(S.length&&T.length){let j=H(Q,0,Math.max(A,Math.min(...T.map(p=>p[0]))),Math.min(C,Math.max(...S.map(p=>p[1]))));MJ+=j===g;J+=j}}out.push({r,g,...mc,MV,MJ,V,J});}return {P,GP:GP(P),B:Bk,out}}
let p=[[73,304,-377],[137,143,-280],[176,377,-553],[262,252,-514],[433,288,-721],[512,431,-943],[579,45,-624]],bank=[0,1,2].map(r=>B(p,r)),sw=bank.map(B=>B.map(x=>x.slice()));
const f=(i,j)=>[p[i][1],p[j][2]],id=(x,y)=>x[0]===y[0]&&x[1]===y[1];
for(let [i,j,k] of [[6,0,2],[4,2,0]]){let z=sw[1].findIndex(x=>id(x,f(i,j)));if(z<0)throw Error('swap arc missing');sw[1][z]=f(i,k)}
function triple(P,Bk){let V=0,J=0;for(let a of Bk[0])for(let b of Bk[1])for(let c of Bk[2]){let u=[a[0],b[0],c[0]],l=[c[1],a[1],b[1]];if(l.some((x,r)=>x>u[r]))continue;V+=l.reduce((a,b)=>a+b)<=0&&u.reduce((a,b)=>a+b)>=0;J+=P.some(p=>p.every((x,r)=>x>=l[r]))&&P.some(p=>p.every((x,r)=>x<=u[r]))}return {V,J}}
let filter=[[0,1,-1],[1,2,-3],[2,3,-5],[3,0,-3]]; // adjust a gap for distinct d; scaling a keeps c order
filter=filter.map(p=>{let a=[0,10,21,33][p[0]];return [a,p[1],-a-p[1]]});
let U=[0,2,3],fB=B(filter,0),endFilter=fB.filter(([a,c])=>U.some(i=>filter[i][0]===a)&&U.some(i=>filter[i][1]===c));
return {profiles:cases.map(profile),swap:{P:p,GP:GP(p),actualBank:bank,swappedBank:sw,old:triple(p,bank),new:triple(p,sw)},filter:{P:filter,GP:GP(filter),U,bank:fB,bothEndpoints:endFilter,substockHeight:H(U.map(i=>filter[i]),0)}}
}
console.log(JSON.stringify(run(),null,2));
