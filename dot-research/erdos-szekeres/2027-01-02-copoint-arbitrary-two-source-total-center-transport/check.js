
let seed=0x165892;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function maxima(P){let M=new Map;for(let p of P)M.set(p.join(),p);let V=[...M.values()];return V.filter(p=>!V.some(q=>q.every((x,i)=>x>=p[i])&&q.some((x,i)=>x>p[i])));}
function count(P){let X=Math.max(0,...P.map(p=>p[0])),Y=Math.max(0,...P.map(p=>p[1])),N=0;for(let x=1;x<=X;x++)for(let y=1;y<=Y;y++)N+=Math.max(0,...P.filter(q=>q[0]>=x&&q[1]>=y).map(q=>q[2]));return N;}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=P[j].map((x,k)=>x-P[i][k]),Q=[0,1,2].sort((a,b)=>d[a]-d[b]);if(d[Q[0]]===d[Q[1]]||d[Q[1]]===d[Q[2]])return null;C[i][j]=Q[2];C[j][i]=Q[0];}return C;}
function compose(C,L){let n=C.length,P=[];for(let M=1;M<1<<n;M++){let Q=[[0,0,0]];for(let i=0;i<n;i++)if(M>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(M>>j&1))E|=1<<C[i][j];let V=maxima(L[i].map(p=>p.map((x,r)=>E>>r&1?0:x)));Q=maxima(Q.flatMap(a=>V.map(b=>a.map((x,r)=>x+b[r]))));}P=maxima(P.concat(Q));}return P;}
function child(){if(rand(3)===0)return [[1+rand(12),1+rand(12),1+rand(12)]];return maxima(Array.from({length:1+rand(4)},()=>[1+rand(10),1+rand(10),1+rand(10)]));}

function macro(P){return P.map((b,i)=>[1000*i,b,0]);}
function sub(P,L){let D=4*Math.max(1,...L.flat(2).map(Math.abs))+1;return P.flatMap((p,i)=>L[i].map(l=>p.map((x,j)=>D*x+l[j])));}
function full(C){let n=C.length,S=[];for(let M=0;M<1<<n;M++){let q=[0,0,0];for(let i=0;i<n;i++)if(M>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(M>>j&1))E|=1<<C[i][j];for(let r=0;r<3;r++)if(!(E>>r&1))q[r]++;}S.push(q);}return maxima(S);}
function slice(D,x){let P=D.filter(p=>p[0]>=x&&p[1]>0&&p[2]>0),U=Math.max(0,...P.map(p=>p[1])),L=[];for(let y=1;y<=U;y++)L.push(Math.max(0,...P.filter(p=>p[1]>=y).map(p=>p[2])));return L;}
function surrogate(L){let P=[],b=0;for(let j=1;j<=L.length;j++){let n=L[L.length-j];for(let r=0;r<n;r++)P.push([10000*j+2*(n-r),b++,0]);}return P;}
function pairRanks(P){let n=P.length,O=Array.from({length:n},(_,i)=>i).sort((i,j)=>P[i][0]-P[j][0]),R=P.map(()=>[1,1]);
 for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++){let x=O[i],y=O[j],a=P[y][0]-P[x][0],b=P[y][1]-P[x][1];let r=b>0?0:1;A(b<a);R[x][r]=Math.max(R[x][r],R[y][r]+1);}return R;}
const A=(x,m)=>{if(!x)throw Error(m||'assert')};

function face(D,m){return maxima(D.map(p=>p.map((v,i)=>m>>i&1?0:v)));}
function inside(D,q){return D.some(p=>p.every((v,i)=>v>=q[i]));}
function width(D,k){return Math.max(0,...D.map(p=>p[k]));}
function fib(D,a,b,t){return Math.max(0,...D.filter(p=>p[a]>=t).map(p=>p[b]));}
function pts(D){let R=[];for(let a=1;a<=width(D,0);a++)for(let b=1;b<=width(D,1);b++)for(let c=1;c<=width(D,2);c++)if(inside(D,[a,b,c]))R.push([a,b,c]);return R;}
function perm(n){let a=Array.from({length:n},(_,i)=>2*i);for(let i=n-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function instance(n){let b=perm(n),M=10*n+10,v=2*rand(n+1)-1,H=b.map((x,i)=>[M*(i+2),x,0]),U=[M,-M*(n+10),0],V=[0,v,0],O=[...H,U,V].map(([a,b])=>[b-a,-a,0]),C=matrix(O);A(C);for(let i=0;i<n;i++){A(C[i][n]===1&&C[n][i]===0&&C[n+1][i]===2&&C[i][n+1]===(b[i]>v?1:0));for(let j=0;j<i;j++)A(C[i][j]===2||C[j][i]===2);}A(C[n][n+1]===0&&C[n+1][n]===2);return {H,U,V,O,C,b,v,tags:b.map(x=>x>v?1:0)};}
function slices(D,c){let P=D.filter(p=>p[2]>=c&&p[0]>0&&p[1]>0),W=width(P,0),R=[];for(let a=1;a<=W;a++)R.push(Math.max(0,...P.filter(p=>p[0]>=a).map(p=>p[1])));return R;}
let Q={families:0,byH:{},sliceC:0,localRanks:0,Hpoints:0,tagBounds:0,constrainedCorners:0,faceWitness:0,UPoints:0,VPoints:0,VviaH:0,VviaU:0,Vfixed:0,pureMax:0,weighted:0,degenerate:0,maxH:0};
function check(n){let {H,U,V,O,C,b,v,tags}=instance(n),D=O.map(()=>maxima(Array.from({length:1+rand(3)},()=>Array.from({length:3},()=>rand(5))))),D_H=D.slice(0,n),HH=compose(C.slice(0,n).map(r=>r.slice(0,n)),D_H),F=compose(C,D),K=compose(C.slice(0,n).map(r=>r.slice(0,n)),D_H.map((p,i)=>face(p,1<<tags[i]))),J=H.map((_,i)=>i).filter(i=>tags[i]===1),K1=J.length?compose(J.map(i=>J.map(j=>C[i][j])),J.map(i=>face(D[i],2))):[[0,0,0]],S=new Set,I=0,P=0;Q.families++;Q.byH[n]=(Q.byH[n]||0)+1;Q.maxH=Math.max(Q.maxH,n);if(D.some(p=>count(p)===0))Q.degenerate++;
 function use(x,q){A(q.every((v,i)=>v>=x[i])&&inside(F,q));let s=q.join();A(!S.has(s));S.add(s);I+=(x[0]+x[1]+x[2])**3;P+=(q[0]+q[1]+q[2])**3;}
 let T=Array.from({length:Math.max(width(D[n+1],2),...D_H.map(p=>width(p,2)))+1},()=>[0,0]);
 for(let c=1;c<T.length;c++){
 let A0=D_H.map(p=>slices(p,c)),L=A0.map(surrogate),len=L.flat().length;if(!len)continue;let scale=4*Math.max(1,...L.flat(2).map(Math.abs))+1,X=L.flatMap((p,i)=>p.map(q=>q.map((w,j)=>H[i][j]*scale+w))),R=pairRanks(X),r=0,d=0,e=0,V0=[];
 for(let i=0;i<n;i++){let k=0,W=L[i].length,R0=pairRanks(L[i]);for(let h=1;h<=A0[i].length;h++)for(let z=1;z<=A0[i][A0[i].length-h];z++){let y=A0[i].length-h+1,q=R[r+k];A(R0[k][0]===y&&R0[k][1]===z&&q[0]>=y&&q[1]>=z&&((X[r+k][1]>scale*v)?1:0)===tags[i]);Q.localRanks++;if(tags[i]===1)d=Math.max(d,q[0]);else e=Math.max(e,q[1]);V0.push({x:[y,z,c],q:[q[0],q[1],c],tag:tags[i]});k++;}A(k===W);r+=W;}
 for(let p of V0){A(inside(HH,p.q));A(p.tag===1?p.q[0]<=d:p.q[1]<=e);use(p.x,p.q);Q.Hpoints++;Q.tagBounds++;}
 A(inside(K,[d,e,c]));Q.constrainedCorners++;
 if(d>0){A(inside(K1,[d,0,c]));Q.faceWitness++;}
 T[c]=[d,e];Q.sliceC++;
 }
 for(let x of pts(D[n])){let h=fib(HH,0,2,x[0]),p=[x[0],x[1],x[2]+h];if(x[0]>width(HH,0))A(h===0);use(x,p);Q.UPoints++;}
 for(let x of pts(D[n+1])){let [a,b,c]=x,[d,e]=T[c],q0=a+d,h=fib(HH,0,2,q0),z=c-h,w=z>0?fib(D[n],2,1,z):0,f=Math.max(e,w),q=[q0,b+f,c];use(x,q);Q.VPoints++;
  if(w<=e){if(!d&&!e)Q.Vfixed++;else{A(inside(K,[d,e,c]));Q.VviaH++;}}
  else{A(z>0&&inside(D[n],[0,w,z]));Q.VviaU++;if(d){A(inside(K1,[d,0,h]));}else{A(D_H.some(R=>width(R,2)>=h));Q.pureMax++;}}
 }
 A(S.size===D.reduce((s,p)=>s+count(p),0)&&P>=I);Q.weighted++;
}
for(let n=1;n<=8;n++)for(let t=0;t<(n<=6?80:30);t++)check(n);
console.log(JSON.stringify(Q,null,2));