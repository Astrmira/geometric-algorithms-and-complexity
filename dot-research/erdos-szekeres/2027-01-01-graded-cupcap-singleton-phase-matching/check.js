'use strict';
const A=(b,m)=>{if(!b)throw Error(m||'assert')};
const O=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),sg=x=>x>0n?1:x<0n?-1:0;
function join(P,Q){if(!P.length)return Q;if(!Q.length)return P;let span=(P.at(-1)[1]>Q.at(-1)[1]?P.at(-1)[1]:Q.at(-1)[1])+1n,rise=BigInt(P.length+Q.length+1)*span;return P.concat(Q.map(([x,y])=>[x+BigInt(P.length),y+rise]));}
let memo=new Map;function block(a,b){let k=a+','+b;if(memo.has(k))return memo.get(k);let P=(!a||!b)?[[0n,0n]]:join(block(a-1,b),block(a,b-1));memo.set(k,P);return P;}
function XES(K){let P=[];for(let i=0;i<K;i++)P=join(P,block(i,K-1-i));return P;}
function hull(P){let n=P.length,L=Array.from({length:n},(_,i)=>i).sort((i,j)=>sg(P[i][0]-P[j][0])||sg(P[i][1]-P[j][1]));function chain(I){let S=[];for(let i of I){while(S.length>=2&&O(P[S.at(-2)],P[S.at(-1)],P[i])<=0n)S.pop();S.push(i);}return S.slice(0,-1);}return chain(L).concat(chain(L.reverse()));}
function Kcalc(P){let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=P[i],b=P[j];A(b[0]>a[0]);E.push([i,j,b[0]-a[0],b[1]-a[1]]);}E.sort((a,b)=>sg(a[3]*b[2]-b[3]*a[2]));function paths(E){let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-9999));for(let [i,j]of E)for(let a=0;a<=i;a++)M[a][j]=Math.max(M[a][j],M[a][i]+1);return M;}let U=paths(E),C=paths(E.reverse()),K=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)K=Math.max(K,U[i][j]+C[i][j]);return K;}
const b=i=>1n<<BigInt(i),has=(s,i)=>Boolean(s&b(i));
function pc(s){let k=0;while(s){s&=s-1n;k++;}return k;}
function Cop(P){return P.map((p,i)=>{let S=new Set;for(let j=0;j<P.length;j++)if(j!==i){let L=0n,R=0n;for(let k=0;k<P.length;k++)if(k!==i){let v=O(p,P[j],P[k]);if(v>=0n)L|=b(k);if(v<=0n)R|=b(k);}S.add(L);S.add(R);}let T=[...S];return T.filter(s=>!T.some(t=>t!==s&&(s&t)===s));});}
function inside(p,a,b,c){let d=sg(O(a,b,c));return d!==0&&sg(O(p,b,c))===d&&sg(O(a,p,c))===d&&sg(O(a,b,p))===d;}



function cpAngular(P,x,H,CPS=null){let E=[];function half(a,b){return b>0n||b===0n&&a>=0n?0:1;}
 for(let j=0;j<P.length;j++)if(j!==x){let a=P[j][0]-P[x][0],b=P[j][1]-P[x][1];E.push([b,-a,1,j],[-b,a,0,j]);}
 let init=0n; // before any angle0 events, n=(1,-epsilon); equality y sign resolves
 for(let j=0;j<P.length;j++)if(j!==x){let [a,b0]=[P[j][0]-P[x][0],P[j][1]-P[x][1]];if(a>0n||a===0n&&b0<0n)init|=b(j);}
 E.sort((a,b)=>half(a[0],a[1])-half(b[0],b[1])||-sg(a[0]*b[1]-a[1]*b[0]));
 let T=[],z=init;for(let i=0;i<E.length;i++){let e=E[i];if(e[2])z|=b(e[3]);else z&=~b(e[3]);if(e[2]&&!E[(i+1)%E.length][2])T.push(z);}
 A(z===init);let expected=(CPS||Cop(P))[x];A(expected.length===T.length&&T.every(t=>expected.includes(t)),'cp order');
 return T.map(t=>H.reduce((s,h,j)=>has(t,h)?s:s|1<<j,0));}


function det(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}
function cmpX(a,b){return sg(a[0]*b[2]-b[0]*a[2]);}
function diff(a,b){return [b[0]*a[2]-a[0]*b[2],b[1]*a[2]-a[1]*b[2]];}
function cupCap(Q){let n=Q.length,E=Q.map(()=>Array(n).fill(null)),a=0,b=0;
 for(let j=1;j<n;j++)for(let i=0;i<j;i++){let u=1,v=1;for(let k=0;k<i;k++){let s=det(Q[k],Q[i],Q[j]);A(s!==0n);if(s>0n)u=Math.max(u,E[k][i][0]+1);else v=Math.max(v,E[k][i][1]+1);}E[i][j]=[u,v];a=Math.max(a,u);b=Math.max(b,v);}
 return {E,a,b};}
function corners(Q,R){let n=Q.length,{E,a,b}=cupCap(Q),out=[],codes=new Set,grades={};R.maxN=Math.max(R.maxN,n);
 for(let i=0;i<n;i++){let nb=[];for(let j=0;j<n;j++)if(j!==i){let [dx,dy]=i<j?diff(Q[i],Q[j]):diff(Q[j],Q[i]);A(dx>0n);nb.push({j,dx,dy});}
 nb.sort((p,q)=>sg(p.dy*q.dx-q.dy*p.dx));for(let j=1;j<nb.length;j++)A(nb[j-1].dy*nb[j].dx!==nb[j].dy*nb[j-1].dx);
 let D=[],curr=null,L=0;
 for(let {j} of nb){if(j<i){if(!curr){curr=[0,0];L++;}let [u,v]=E[j][i];curr[0]=Math.max(curr[0],u);curr[1]=Math.max(curr[1],v);}else if(curr){D.push(curr);curr=null;}}if(curr)D.push(curr);
 let cs=D.filter((p,i)=>!D.some((q,j)=>i!==j&&q[0]>=p[0]&&q[1]>=p[1]&&(q[0]>p[0]||q[1]>p[1]||j<i))).sort((p,q)=>p[0]-q[0]);
 A(cs.length<=L);for(let j=1;j<cs.length;j++)A(cs[j-1][0]<cs[j][0]&&cs[j-1][1]>cs[j][1]);
 for(let j=0;j<n;j++)if(j!==i){let [u,v]=i<j?E[i][j]:E[j][i],inside=cs.some(p=>u<=p[0]&&v<=p[1]);A(inside===(j<i));R.edgeChecks++;}
 let key=JSON.stringify(cs);A(!codes.has(key));codes.add(key);grades[L]=(grades[L]||0)+1;out.push({cs,L});R.roots++;R.corners+=cs.length;R.runs+=L;
 }
 function C(n,k){if(k<0||k>n)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;}
 let cur=0n,max=Math.max(a,b),bound=0n;for(let k=0;k<=max;k++){cur+=BigInt(grades[k]||0);bound+=C(a,k)*C(b,k);A(cur<=bound);R.gradedChecks++;}
 return {out,a,b};}
function phase(P,H,x,CP){let C=cpAngular(P,x,H,CP),m=C.length,G=new Map;for(let j=0;j<H.length;j++){let s=C.map(c=>c>>j&1).join('');G.set(s,(G.get(s)||0)|1<<j);}return {m,g:[...G.values()].sort((a,b)=>a-b)};}
let pure={banks:0,maxN:0,roots:0,edgeChecks:0,gradedChecks:0,corners:0,runs:0},geo={banks:0,maxN:0,groups:0,roots:0,edgeChecks:0,gradedChecks:0,corners:0,runs:0,positivePairs:0,sideChecks:0,codes:0,groupMax:0,retained:0},R=0x17b763c9;
function rand(n){R^=R<<13;R^=R>>>17;R^=R<<5;return (R>>>0)%n;}
function gp(P){for(let i=0;i<P.length;i++){if(i&&P[i][0]<=P[i-1][0])return false;for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(!O(P[i],P[j],P[k]))return false;}return true;}
function testGeo(P){if(!gp(P))return;let H=hull(P),K=Kcalc(P);if(H.length!==K)return;geo.banks++;let CP=Cop(P),h=H.length,groups=new Map;
 for(let x=0;x<P.length;x++)if(!H.includes(x)){let z=phase(P,H,x,CP);if(z.g.length!==3)continue;let key=z.g.join(',');if(!groups.has(key))groups.set(key,{g:z.g,U:[]});groups.get(key).U.push({x,m:z.m});}
 for(let {g,U} of groups.values())for(let singleton of g.filter(c=>pc(BigInt(c))===1)){
  let q=g.filter(c=>c!==singleton),ip=Math.log2(singleton),p=H[ip],e=-1,G=(j)=>q.findIndex(s=>s>>j&1);
  for(let j=0;j<h;j++)if(G(j)>=0&&G((j+1)%h)>=0&&G(j)!==G((j+1)%h)){A(e===-1);e=j;}A(e>=0);
  let ai=H[e],bi=H[(e+1)%h],maskA=q[G(e)],maskB=q[G((e+1)%h)],aa=pc(BigInt(maskA)),bb=pc(BigInt(maskB)),a=P[ai],b=P[bi],dx=b[0]-a[0],dy=b[1]-a[1],D=dx*dx+dy*dy;
  function lift(z){let u=(z[0]-a[0])*dx+(z[1]-a[1])*dy;return [u,D-u,O(a,b,z)];}
  let Z=P.map(lift);A(Z[ai][2]===0n&&Z[bi][2]===0n&&Z.every((z,j)=>z[2]>0n||j===ai||j===bi));
  let idx=[p,...U.map(x=>x.x)].sort((i,j)=>cmpX(Z[i],Z[j]));A(idx[0]===p);
  let Q=idx.map(i=>Z[i]),codes=new Set,pc0=corners(Q,geo);geo.groups++;geo.groupMax=Math.max(geo.groupMax,U.length);A(pc0.a<=bb&&pc0.b<=aa);
  for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){A(cmpX(Q[i],Q[j])<0&&sg(Q[i][1]*Q[j][2]-Q[j][1]*Q[i][2])<0);geo.positivePairs++;
   for(let k=0;k<h;k++)if(maskA>>k&1||maskB>>k&1){let d=det(Q[i],Q[j],Z[H[k]]);A(maskA>>k&1?d>0n:d<0n);geo.sideChecks++;}}
  let Aidx=H.map((_,i)=>i).filter(i=>maskA>>i&1),Bidx=H.map((_,i)=>i).filter(i=>maskB>>i&1);
  for(let i=0;i<idx.length;i++){let {cs,L}=pc0.out[i],code=singleton;for(let [u,v]of cs){code|=1<<Bidx[u-1];code|=1<<Aidx[v-1];}
   A(!codes.has(code));codes.add(code);A(pc(BigInt(code))===2*cs.length+1);
   if(i){let m=U.find(z=>z.x===idx[i]).m;A(2*L+1<=m&&g.every(mask=>pc(BigInt(mask&code))<=cs.length));geo.retained++;}
   else A(L===0&&code===singleton);geo.codes++;}
 }
}
for(let n=3;n<=24;n++)for(let t=0;t<80;t++){let P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rand(100001))]);if(!gp(P))continue;corners(P.map(p=>[...p,1n]),pure);pure.banks++;}
for(let K=3;K<=8;K++){let P=XES(K);testGeo(P);let H=hull(P);for(let t=0;t<7;t++)testGeo(P.filter((_,i)=>H.includes(i)||rand(3)>0));}
for(let n=7;n<=24;n++)for(let t=0;t<30;t++){let P=Array.from({length:n},()=>[BigInt(rand(100001)),BigInt(rand(100001))]).sort((a,b)=>sg(a[0]-b[0]));testGeo(P);}
console.log(JSON.stringify({pure,geo},null,2));

