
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

let Q={stocks:0,slices:0,rankLocal:0,dominance:0,injection:0,weighted:0};
function run(M,D){let T=compose(matrix(M),D),images=new Set,NI=0,NO=0;Q.stocks++;
 for(let x=1;x<=Math.max(...D.flat().map(q=>q[0]));x++){
  let Z=D.map(p=>slice(p,x)),L=Z.map(surrogate),S=L.flatMap((P,v)=>P.map((_,i)=>[v,i])),A0=L.map(pairRanks),V=pairRanks(sub(M,L)),r0=0;A(S.length===V.length);Q.slices++;
  for(let v=0;v<L.length;v++){let i=0;for(let h=1;h<=Z[v].length;h++){let y=Z[v].length-h+1;for(let z=1;z<=Z[v][y-1];z++){A(A0[v][i][0]===y&&A0[v][i][1]===z,'local rank');Q.rankLocal++;let [a,b]=V[r0+i];A(a>=y&&b>=z&&T.some(q=>q[0]>=x&&q[1]>=a&&q[2]>=b));Q.dominance++;let p=[x,a,b].join();A(!images.has(p));images.add(p);Q.injection++;NI+=(x+y+z)**3;NO+=(x+a+b)**3;i++;}}A(i===L[v].length);r0+=L[v].length;}
 }
 A(NO>=NI&&images.size===D.reduce((n,p)=>n+count(p),0));Q.weighted++;
}
for(let n=2;n<=7;n++)for(let t=0;t<40;t++){let b=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rand(i+1);[b[i],b[j]]=[b[j],b[i]];}let M=macro(b),D=M.map(()=>maxima(Array.from({length:1+rand(4)},()=>Array.from({length:3},()=>1+rand(5)))));run(M,D);}
console.log(JSON.stringify(Q,null,2));