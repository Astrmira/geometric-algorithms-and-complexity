
let seed=0x165892;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function maxima(P){let M=new Map;for(let p of P)M.set(p.join(),p);let V=[...M.values()];return V.filter(p=>!V.some(q=>q.every((x,i)=>x>=p[i])&&q.some((x,i)=>x>p[i])));}
function count(P){let X=Math.max(0,...P.map(p=>p[0])),Y=Math.max(0,...P.map(p=>p[1])),N=0;for(let x=1;x<=X;x++)for(let y=1;y<=Y;y++)N+=Math.max(0,...P.filter(q=>q[0]>=x&&q[1]>=y).map(q=>q[2]));return N;}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=P[j].map((x,k)=>x-P[i][k]),Q=[0,1,2].sort((a,b)=>d[a]-d[b]);if(d[Q[0]]===d[Q[1]]||d[Q[1]]===d[Q[2]])return null;C[i][j]=Q[2];C[j][i]=Q[0];}return C;}
function compose(C,L){let n=C.length,P=[];for(let M=1;M<1<<n;M++){let Q=[[0,0,0]];for(let i=0;i<n;i++)if(M>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(M>>j&1))E|=1<<C[i][j];let V=maxima(L[i].map(p=>p.map((x,r)=>E>>r&1?0:x)));Q=maxima(Q.flatMap(a=>V.map(b=>a.map((x,r)=>x+b[r]))));}P=maxima(P.concat(Q));}return P;}


function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let c=a%b;a=b;b=c;}return a;}
function rank(A,n){let V=A.map(x=>x.map(BigInt)),r=0;for(let i=0;i<n&&r<V.length;i++){let j=r;while(j<V.length&&V[j][i]===0n)j++;if(j===V.length)continue;[V[r],V[j]]=[V[j],V[r]];let a=V[r][i];for(let j=r+1;j<V.length;j++){let m=V[j][i];if(m===0n)continue;for(let k=i;k<n;k++)V[j][k]=V[j][k]*a-m*V[r][k];let g=0n;for(let k=i;k<n;k++)g=gcd(g,V[j][k]);if(g>1n)for(let k=i;k<n;k++)V[j][k]/=g;}r++;}return r;}
function leaders(C,O){let n=C.length,M=new Map;for(let S=1;S<1<<n;S++){let V=[];for(let i=0;i<n;i++)if(S>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(S>>j&1))E|=1<<C[i][j];let L=[];for(let k=1;k<8;k++)if((k&E)===0)L.push(k);if(!L.length){V=null;break;}V.push([i,L]);}if(!V)continue;
let acc=[0,0,0],ex=Array(n).fill(0);function rec(j){if(j===V.length){if(acc.every(x=>x>0)){let key=acc.join(),p=M.get(key),better=!p;if(p)for(let x of O){if(ex[x]!==p[x]){better=ex[x]>p[x];break;}}if(better)M.set(key,ex.slice());}return;}let [x,L]=V[j];for(let k of L){for(let r=0;r<3;r++)if(k>>r&1){acc[r]++;ex[x]++;}rec(j+1);for(let r=0;r<3;r++)if(k>>r&1){acc[r]--;ex[x]--;}}}rec(0);}
return rank([...M.values()],n);}

let P=[[73334,79544,0],[72348,58242,0],[15430,3494,0],[3007,64937,0],[72659,96406,0]],C=matrix(P),n=C.length,V=[];function f(a,L){if(!L.length){V.push(leaders(C,a));return;}for(let i=0;i<L.length;i++)f(a.concat(L[i]),L.filter((_,j)=>j!==i));}f([],Array.from({length:n},(_,i)=>i));console.log(JSON.stringify({P,C,max:Math.max(...V),counts:V.reduce((s,x)=>(s[x]=(s[x]||0)+1,s),{})},null,2));