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


const abs=x=>x<0n?-x:x,gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return abs(a);},lcm=(a,b)=>a/gcd(a,b)*b;
function stock(sizes,E){let m=sizes.length,D=1n,T=1n;for(let i=0;i<m;i++){D=lcm(D,1n+BigInt(i)**2n);if(sizes[i]>1)T=lcm(T,BigInt(sizes[i]-1));}
 let P=[],grp=[];E=BigInt(E);
 for(let i=0;i<m;i++){let z=BigInt(i),d=D/(1n+z*z),v=[(1n-z*z)*d,2n*z*d],u=[-v[1],v[0]],n=v.map(x=>-x),s=sizes[i];for(let j=0;j<s;j++){let r=s===1?0n:BigInt(2*j-s+1)*T/BigInt(s-1),p=v.map((x,k)=>E*E*T*T*x+(s===1?0n:E*T*r*u[k]+(T*T-r*r)*n[k]));P.push({p,g:i,j});}}return P;}
function valid(L,S){let count=0,gp=0;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let k=j+1;k<L.length;k++){if(!O(L[i].p,L[j].p,L[k].p))return null;gp++;}
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let k=j+1;k<L.length;k++)if(L[i].g===L[j].g&&L[i].g===L[k].g)for(let z of L)if(z.g!==L[i].g){if(!inside(L[j].p,L[i].p,L[k].p,z.p))return null;count++;}
 return {count,gp};}
let S=0x035dcee1;function rand(n){S^=S<<13;S^=S>>>17;S^=S<<5;return (S>>>0)%n;}
let out={banks:[],gp:0,triangleChecks:0,fullHull:0,wholeK:0,subsetChecks:0,phaseRoots:0,phaseChecks:0};
let sizes=[[9,7],[23,17],[12,9,8],[20,14,11,7],[9,7,1],[18,13,4,1],[2,2],[3,3],[4,4],[6,6,6],[8,8,8,8],[10,10,10,10,10],[5,5,1],[7,7,7,1],[9,9,9,9,1]];
for(let m=2;m<=6;m++)for(let it=0;it<12;it++)sizes.push(Array.from({length:m},()=>1+rand(11)));
for(let s of sizes){let N=s.reduce((a,b)=>a+b,0),h=s.reduce((a,b)=>a+Math.min(b,2),0);if(h<3)continue;let k=Math.max(h,...s),E=10,L,R;for(;;E*=10){L=stock(s,E);R=valid(L,s);if(R)break;A(E<1e10);}
 // shear to strict xorder without disturbing geometry.
 let T=0n,Q;for(;;T++){Q=L.map(z=>({...z,p:[z.p[0]+T*z.p[1],z.p[1]]})).sort((a,b)=>sg(a.p[0]-b.p[0]));if(Q.every((z,i)=>i===0||z.p[0]!==Q[i-1].p[0]))break;}
 let P=Q.map(z=>z.p),H=hull(P);A(H.length===h&&Kcalc(P)===k,'full h,K');out.fullHull++;out.wholeK++;out.gp+=R.gp;out.triangleChecks+=R.count;
 let sub=0; if(N<=15){let d=N;for(let mask=1;mask<(1<<N);mask++){let I=Q.filter((_,j)=>mask&(1<<j));if(I.length<3)continue;let a=hull(I.map(z=>z.p)).length,groups=new Set(I.map(z=>z.g));if(groups.size>1)A(a<=h,'mixed');else A(a===I.length,'pure');if(a>h)d=Math.min(d,N-I.length);sub++;}if(k>h)A(d===N-k,'sharp deletion');out.subsetChecks+=sub;}
 let m3=0;if(k===h){let C=Cop(P),HH=H.map(i=>Q[i]);for(let x=0;x<N;x++)if(!H.includes(x)){A(C[x].length===3,'group m3');let e=H.filter(i=>Q[i].g===Q[x].g);A(e.length===2);let G=cpAngular(P,x,H,C);let g=G.map(a=>pc(BigInt(a)));A(g.includes(h-2)&&g.filter(t=>t===1).length===(h===3?3:2),'phase sizes');let codes=0;for(let j of H)if(Q[j].g!==Q[x].g){let S=e.concat(j);A(inside(P[x],...S.map(i=>P[i])),'actual triangle code');codes++;}A(codes===h-2);m3++;out.phaseChecks+=codes;}out.phaseRoots+=m3;}
out.banks.push({sizes:s,N,h,k,E,gp:R.gp,triangle:R.count,subsets:sub,m3});}
console.log(JSON.stringify(out,null,2));