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

let res={tested:0,banks:0,multiP:0,rootPairs:0,hardPairs:0,collision:0,first:null};
function scan(P){if(!gp(P))return;let H=hull(P),K=Kcalc(P);if(H.length!==K)return;res.banks++;let CP=Cop(P),h=H.length,groups=new Map;
 for(let x=0;x<P.length;x++)if(!H.includes(x)){let z=phase(P,H,x,CP);if(z.g.length!==3)continue;let key=z.g.join(',');if(!groups.has(key))groups.set(key,{g:z.g,U:[]});groups.get(key).U.push({x,m:z.m});}
 let byP=new Map;
 for(let {g,U}of groups.values())for(let singleton of g.filter(c=>pc(BigInt(c))===1)){
 let q=g.filter(c=>c!==singleton),ip=Math.log2(singleton),p=H[ip],e=-1,G=(j)=>q.findIndex(s=>s>>j&1);
 for(let j=0;j<h;j++)if(G(j)>=0&&G((j+1)%h)>=0&&G(j)!==G((j+1)%h))e=j;A(e>=0);
 let ai=H[e],bi=H[(e+1)%h],maskA=q[G(e)],maskB=q[G((e+1)%h)],a=P[ai],b=P[bi],dx=b[0]-a[0],dy=b[1]-a[1],D=dx*dx+dy*dy;
 function lift(z){let u=(z[0]-a[0])*dx+(z[1]-a[1])*dy;return [u,D-u,O(a,b,z)];}
 let Z=P.map(lift),idx=[p,...U.map(x=>x.x)].sort((i,j)=>cmpX(Z[i],Z[j])),Q=idx.map(i=>Z[i]),crn=corners(Q,geo).out;
 let order=Array.from({length:h},(_,j)=>(ip+1+j)%h),AA=order.filter(i=>maskA>>i&1).reverse(),BB=order.filter(i=>maskB>>i&1),rows=[];
 for(let j=1;j<idx.length;j++){let S=singleton;for(let [u,v]of crn[j].cs){S|=1<<BB[u-1];S|=1<<AA[v-1];}rows.push({x:idx[j],e,p:ip,cs:crn[j].cs,code:S});}
 if(!byP.has(ip))byP.set(ip,[]);byP.get(ip).push(...rows);}
 for(let [p,rows] of byP){if(new Set(rows.map(r=>r.e)).size<2)continue;res.multiP++;
 for(let a of rows)for(let b of rows){let i=(a.e-p+h)%h,j=(b.e-p+h)%h;if(i>=j)continue;let c=j-i;res.rootPairs++;if(Math.min(...a.cs.map(z=>z[0]))>c&&Math.min(...b.cs.map(z=>z[1]))>c){res.hardPairs++;if(!res.first)res.first={P:P.map(p=>p.map(String)),H,p,a,b,c,rows};}if(a.code===b.code)res.collision++;}
 }
}
function vm(P,H){let h=H.length,M=1<<h,PC=new Uint8Array(M);for(let i=1;i<M;i++)PC[i]=PC[i>>1]+(i&1);
 let pts=P.map((_,i)=>i).filter(i=>!H.includes(i)),CPS=Cop(P),L=[],rows=[];
 for(let x of pts){let C=cpAngular(P,x,H,CPS),m=C.length,r=(m-1)/2,q=r+1,G=new Map;
 for(let j=0;j<h;j++){let I=C.map((c,i)=>(c>>j)&1),s=I.findIndex((v,i)=>v&&!I[(i+m-1)%m]);A(s>=0&&I.reduce((a,b)=>a+b,0)===r);for(let i=0;i<m;i++)A(I[(s+i)%m]===Number(i<r));G.set(s,(G.get(s)||0)|1<<j);}
 let g=[...G.values()];A(g.length>=3);let allowed=[];for(let S=1;S<M;S++){let s=PC[S];if(s>=3&&(s&1)&&s<=m&&g.every(a=>PC[a&S]<=s>>1))allowed.push(S);}
 A(allowed.length>0);L.push(allowed);rows.push({x,m,g});}
 let own=Int32Array.from({length:M},()=>-1),ans=Int32Array.from({length:pts.length},()=>-1),seen=new Int32Array(M),stamp=0,visits=0;
function dfs(i){visits++;for(let S of L[i]){if(seen[S]===stamp)continue;seen[S]=stamp;if(own[S]<0||dfs(own[S])){own[S]=i;ans[i]=S;return true;}}return false;}
for(let i of L.map((_,i)=>i).sort((a,b)=>L[a].length-L[b].length)){stamp++;if(!dfs(i)){let U=new Set([i]),V=new Set,stack=[i];while(stack.length){let j=stack.pop();for(let S of L[j])if(!V.has(S)){V.add(S);let k=own[S];A(k>=0);if(!U.has(k)){U.add(k);stack.push(k);}}}A(V.size<U.size);return {ok:false,witness:[...U].map(i=>({...rows[i],allowed:L[i]})),neighbors:[...V]};}}
 return {ok:true,edgeCount:L.reduce((a,b)=>a+b.length,0),inner:pts.length,visits};}


function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
let Z=[[0,0,1],[617,50,17101],[753,61,18224],[125,11,1144],[11,1,100],[295,26,2629],[12,1,101],[13,1,104],[14,1,109]].map(p=>p.map(BigInt)),D=1n;for(let z of Z)D=D/gcd(D,z[2])*z[2];let P=Z.map(z=>[z[0]*(D/z[2]),z[1]*(D/z[2])]),H=hull(P),K=Kcalc(P);A(gp(P)&&K===H.length&&K===5);
let convexCounts={};for(let m=1;m<1<<P.length;m++){let Q=P.filter((_,i)=>m>>i&1);if(Q.length<3||hull(Q).length===Q.length)convexCounts[Q.length]=(convexCounts[Q.length]||0)+1;}
scan(P);let CP=Cop(P),ph=[];for(let x=0;x<P.length;x++)if(!H.includes(x)){let z=phase(P,H,x,CP),allowed=[];for(let m=1;m<1<<H.length;m++)if((pc(BigInt(m))&1)&&pc(BigInt(m))>=3&&pc(BigInt(m))<=z.m&&z.g.every(g=>pc(BigInt(g&m))<=pc(BigInt(m))>>1))allowed.push(m);ph.push({x,m:z.m,g:z.g,allowed});}
console.log(JSON.stringify({Z:Z.map(p=>p.map(String)),H,K,convexCounts,res,ph,matching:vm(P,H)},null,2));

