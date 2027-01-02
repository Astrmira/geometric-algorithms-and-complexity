function run(){
let seed=0x5e2a183;const rnd=m=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%m};
function H(P,r,u=-Infinity,v=Infinity,W){let Q=P.map((p,i)=>({p,i})).filter(({p})=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a.p[r]-b.p[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let x=0;for(let j=0;j<i;j++)if(Q[j].p[(r+1)%3]<Q[i].p[(r+1)%3])x=Math.max(x,D[j]);x+=W?W[Q[i].i]:1;D.push(x);m=Math.max(m,x)}return m}
function B(P,r){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++){let Q=P.filter(p=>p[r]>=A[i-1]).sort((a,b)=>a[r]-b[r]),tails=[],end=new Map;for(let p of Q){let v=p[(r+1)%3],l=0,h=tails.length;while(l<h){let m=(l+h)>>1;if(tails[m]<v)l=m+1;else h=m}tails[l]=v;end.set(v,l+1)}let ht=0;for(let j=1;j<=n;j++){ht=Math.max(ht,end.get(C[j-1])||0);T[i][j]=ht;let e=ht-T[i-1][j]-T[i][j-1]+T[i-1][j-1];if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('mixed')}}return B}
function data(P,r,W){let Q=P.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]),G=B(Q,1),Hs=B(Q,2),V=0,J=0,rect=[];for(let[C,D]of G)for(let[E,A]of Hs)if(D<=E){V+=H(Q,0,Math.max(A,-C-E),Math.min(C,-A-D),W);let S=Q.filter(p=>p[0]>=A&&p[2]>=D),T=Q.filter(p=>p[1]<=C&&p[2]<=E);if(S.length&&T.length){let a=Math.max(A,Math.min(...T.map(p=>p[0]))),c=Math.min(C,Math.max(...S.map(p=>p[1])));J+=H(Q,0,a,c,W);rect.push([a,c])}}return {V,J,rect}}
let stat={trees:0,joins:0,rankCuts:0,bankUnion:0,weightedChecks:0,weightedSlackJ:0,weightedSlackV:0,coverChecks:0,coverNodes:0,maxFheight:0};
function join(A,Bb,s){let M=1+Math.max(...A.P.flat().map(Math.abs),...Bb.P.flat().map(Math.abs))*3,dir=[0,0,0];dir[s]=M;dir[(s+1)%3]=M;dir[(s+2)%3]=-2*M;let L=A.P,R=Bb.P.map(p=>p.map((x,i)=>x+dir[i])),P=L.concat(R),W=A.W.concat(Bb.W);if(!L.every(p=>R.every(q=>p[s]<q[s]&&p[(s+1)%3]<q[(s+1)%3])))throw Error('join');
let bn=B(P,s),bo=B(L,s).concat(B(R,s)),key=A=>JSON.stringify(A.map(String).sort());if(key(bn)!==key(bo))throw Error('union');stat.bankUnion++;stat.joins++;
let aa=P.map(p=>p[s]),cc=P.map(p=>p[(s+1)%3]);for(let a of aa)for(let c of cc){if(H(P,s,a,c)!==H(L,s,a,c)+H(R,s,a,c))throw Error('rank add');stat.rankCuts++}
for(let r=0;r<3;r++){let z=data(P,r,W),x=data(L,r,A.W),y=data(R,r,Bb.W);if(z.V!==z.J)throw Error('rainbow-free VJ control');if(z.J<x.J+y.J||z.V<x.V+y.V)throw Error('weighted superadd');stat.weightedSlackJ+=z.J-x.J-y.J;stat.weightedSlackV+=z.V-x.V-y.V;stat.weightedChecks++}
return {P,W};
}
function leaf(){return{P:[[0,0,0]],W:[1+rnd(7)]}}
function tree(n){if(n===1)return leaf();let k=1+rnd(n-1);return join(tree(k),tree(n-k),rnd(3))}
function fh(P,r){let Q=P.slice().sort((a,b)=>a[r]-b[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let v=1;for(let j=0;j<i;j++)if(Q[j][(r+1)%3]>Q[i][(r+1)%3])v=Math.max(v,D[j]+1);D.push(v);m=Math.max(m,v)}return m}
function cover(P,r){let Q=P.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]),Z=data(P,r),L=Q.map(p=>Z.rect.flatMap(([a,c],k)=>p[0]>=a&&p[1]<=c?[k]:[])),F=Q.map(p=>Q.flatMap((q,j)=>(p[0]-q[0])*(p[1]-q[1])<0?[j]:[])),C=Q.map(()=>-1),nodes=0;
function rec(k){nodes++;if(k===Q.length)return true;let i0=-1,U=null;for(let i=0;i<Q.length;i++)if(C[i]<0){let M=L[i].filter(b=>!F[i].some(j=>C[j]===b));if(!M.length)return false;if(U===null||M.length<U.length){i0=i;U=M;if(M.length===1)break}}for(let b of U){C[i0]=b;if(rec(k+1))return true;C[i0]=-1}return false}
if(!rec(0))throw Error('cover');stat.coverChecks++;stat.coverNodes+=nodes;return C}
for(let t=0;t<400;t++){let P=tree(2+rnd(14));stat.trees++;for(let r=0;r<3;r++){stat.maxFheight=Math.max(stat.maxFheight,fh(P.P,r));cover(P.P,r)}}
let P=leaf();for(let i=0;i<6;i++)P=join(P,P,i%3);let hi={n:P.P.length,Fheight:[0,1,2].map(r=>fh(P.P,r)),ordinary:[0,1,2].map(r=>H(P.P,r)),VJ:[0,1,2].map(r=>{let x=data(P.P,r);return[x.V,x.J]})};if(hi.Fheight.some(v=>v!==16)||hi.ordinary.some(v=>v!==4))throw Error('high example');
return {stat,high:hi};
}
console.log(JSON.stringify(run(),null,2));
