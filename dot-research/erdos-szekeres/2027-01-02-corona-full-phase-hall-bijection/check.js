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


function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return a/gcd(a,b)*b;}
function rat(a,b=1n){let g=gcd(a,b);if(b<0n)g=-g;return[a/g,b/g];}
function radd(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function ray(n,d){let u=((n%(2n*d))+2n*d)%(2n*d),s=u<d?1n:-1n;u%=d;return [rat(s*(d*d-u*u),d*d+u*u),rat(s*2n*u*d,d*d+u*u)];}

const rsub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),rmul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),rdiv=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),rcmp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]);
function abs(x){return x<0n?-x:x;}
function max(A){return A.flat().reduce((a,b)=>abs(b)>a?abs(b):a,0n);}
function axes(p){let K=p.length,C=[];for(let i=0;i<K;i++){let d=4n*BigInt((K+2)**2),t=BigInt(2*i-p[i])*d+BigInt(i+1);C.push(ray(t,d*BigInt(K)));}let D=1n;for(let c of C)for(let [a,b]of c)D=lcm(D,b);return C.map(c=>c.map(([a,b])=>a*(D/b)));}
function innerPaths(p){let K=p.length,L=[],LO=Array.from({length:K},(_,i)=>Math.floor((i-K+1)/2)),HI=Array.from({length:K},(_,i)=>Math.floor(i/2));for(let j=0;j<K;j++){let q=p[j];if(q<0)continue;let s=(2*j-q+2*K)%(2*K),cap=j-q-1+(2*j<q?K:0);if(s<K)HI[s]=Math.min(HI[s],cap);else LO[s-K]=Math.max(LO[s-K],s-K-cap);}
 for(let w=0;w<1<<K;w++){let c=pc(BigInt(w));if(c&1)continue;let x=-c/2,Z=[],ok=true;for(let i=0;i<K;i++){if(x<LO[i]||x>HI[i]){ok=false;break;}Z.push(x);x+=w>>i&1;}if(ok)L.push(Z);}return L;}
function center(p){let K=p.length,T=innerPaths(p),P=T.map(()=>[0n,0n]),pow=1n,base=BigInt(K+2)**6n;if(!P.length)return P;for(let i=0;i<K;i++){let a=Math.min(...T.map(x=>x[i])),b=Math.max(...T.map(x=>x[i]));for(let j=a+1;j<=b;j++){let [u,v]=ray(BigInt(i*(K+2)+j-a),BigInt(K*(K+2))),d=lcm(u[1],v[1]);for(let k=0;k<T.length;k++)if(T[k][i]>=j){P[k][0]+=u[0]*(d/u[1])*pow;P[k][1]+=v[0]*(d/v[1])*pow;}pow*=base;}}return P;}
function local(K,row,angles){let widths=Array.from({length:K-1},(_,i)=>Math.min(K-1,...row.filter(([a,b])=>b<i+1).map(([a])=>a))),cells=[];for(let r=1;r<K;r++)for(let x=1;x<=Math.min(K-r,widths[r-1]);x++)cells.push([x,r]);cells.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);if(!cells.length)return [{p:[0n,0n],D:[]}];
 let bounds=[rsub(angles[0],[1n,1n]),...angles,radd(angles.at(-1),[1n,1n])],dirs=[];for(let j=1;j<=cells.length;j++){let [x,r]=cells[j-1],h=row.filter(([a])=>a<x).length,t=radd(bounds[h],rmul(rsub(bounds[h+1],bounds[h]),rat(BigInt(j),BigInt(cells.length+1))));dirs.push(t);}
 let O=[...angles,...dirs].sort(rcmp),gap=rsub(O[1],O[0]);for(let i=1;i+1<O.length;i++){let d=rsub(O[i+1],O[i]);if(rcmp(d,gap)<0)gap=d;}let ratio=rmul([4n,1n],rdiv(rsub(O.at(-1),O[0]),gap)),base=4n+ratio[0]/ratio[1],D=1n;for(let t of dirs)D=lcm(D,t[1]);let V=dirs.map((t,j)=>{let p=base**BigInt(j);return[p*D,p*t[0]*(D/t[1])];});
 let P=[];function extend(d){let X=0n,Y=0n;for(let j=0;j<cells.length;j++){let [x,r]=cells[j];if(r<=d.length&&x<=d[r-1]){X+=V[j][0];Y+=V[j][1];}}P.push({p:[X,Y],D:d});if(!d.length){for(let x=1;x<=widths[0];x++)extend([x]);}else if(d.length+d[0]<K){for(let x=1;x<=Math.min(d.at(-1),widths[d.length]||0);x++)extend(d.concat([x]));}}extend([]);return P;}
function bank(p){let K=p.length,C=axes(p),Q=center(p),G=[];for(let i=0;i<K;i++){let [x,y]=C[i],cuts=[[[0n,1n],0,p[i]]];for(let d=1;d<K;d++){let j=(i+d)%K,u=C[j][0]-x,v=C[j][1]-y;A(-x*u-y*v>0n);let ang=rat(-x*v+y*u,-x*u-y*v);cuts.push([ang,Math.max(0,d-1-p[j]),Math.min(p[i],K-1-d)]);}cuts.sort((a,b)=>rcmp(a[0],b[0]));let row=cuts.map((_,r)=>[Math.min(...cuts.slice(r).map(x=>x[1])),Math.min(...cuts.slice(0,r+1).map(x=>x[2]))]);G.push(local(K,row,cuts.map(x=>x[0])).map(({p:[u,v],D})=>({p:[-x*u+y*v,-y*u-x*v],D,anchor:i,word:code(K,i,D)})));}
 let size=max(C)+1n,rad=max(G.flat().map(z=>z.p).concat(Q))+1n,scale=128n*size*rad*rad,T=innerPaths(p),P=G.flatMap((g,i)=>g.map(z=>({...z,p:[z.p[0]+C[i][0]*scale,z.p[1]+C[i][1]*scale]}))).concat(Q.map((p,i)=>{let X=T[i],w=0;for(let j=0;j<K-1;j++)if(X[j+1]>X[j])w|=1<<j;if(-X[0]>X[K-1])w|=1<<(K-1);return {p,D:null,anchor:-1,word:w};})),d=2n*max(P.map(z=>z.p))+1n;return P.map(z=>({...z,p:[d*z.p[0]+z.p[1],z.p[1]]})).sort((a,b)=>sg(a.p[0]-b.p[0]));}

function code(K,i,D){let h=D.length,w=h?D[0]:0,word=Array(K-w-h).fill(0),x=0;for(let r of D.slice().reverse()){word.push(...Array(r-x).fill(1),0);x=r;}A(word.length===K);let full=word.concat(word.map(u=>1-u)),s=(-2*i-w+4*K)%(2*K),m=0;for(let j=0;j<K;j++)if(full[(s+j)%(2*K)])m|=1<<j;A(pc(BigInt(m))%2===0);return m;}

function F(K,w){let bits=Array.from({length:K},(_,i)=>w>>i&1),T=bits.concat(bits.map(u=>1-u)),X=-bits.reduce((a,b)=>a+b,0)/2,F=Array(K);for(let t=0;t<4*K;t++)if(T[t%(2*K)]){if(X>=0&&X<K)F[X]=t-X;X++;}A(F.every(v=>v!==undefined));return F;}
function SfromWord(K,w){let a=F(K,w),S=0;for(let i=0;i<K;i++)if(a[i]>(i?a[i-1]:a[K-1]-K))S|=1<<i;A(pc(BigInt(S))&1);return S;}

function angleOrder(u,v){function half(a){return a[1]>0n||a[1]===0n&&a[0]>=0n?0:1;}return half(u)-half(v)||-sg(u[0]*v[1]-u[1]*v[0]);}
function cyclicBetween(a,b,c){let ab=angleOrder(a,b),ac=angleOrder(a,c),bc=angleOrder(b,c);A(ab!==0&&ac!==0&&bc!==0);return ac<0?ab<0&&bc<0:ab<0||bc<0;}
function Xfrom(K,w){let x=-pc(BigInt(w))/2,X=[];for(let t=0;t<K;t++){X.push(x);x+=w>>t&1;}A(x===-X[0]);return X;}
let R={banks:0,roots:0,outer:0,center:0,outerPairs:0,turnLosses:0,swapWitness:0,macroWitness:0,turnOrderChecks:0,gainGapChecks:0,gp:0,holes:0},out=[];
let pp=[Array(3).fill(0),Array(4).fill(1),Array(5).fill(1),Array(6).fill(1),Array(7).fill(2),Array(8).fill(2),Array(8).fill(3),Array(6).fill(2),[0,1,1,0,1],[0,1,2,0,1,1,0],[1,2,2,1,0,1,1,0],[1,1,2,2,2,2,1]];
let sd=0x4810be25;function rand(n){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return (sd>>>0)%n;}
for(let K=4;K<=7;K++)for(let t=0;t<7;t++){let p=Array.from({length:K},()=>rand(Math.floor(K/2)));if(p.every((x,i)=>x<=p[(i+K-1)%K]+1))pp.push(p);}
for(let p of pp){let K=p.length,P=bank(p),coords=P.map(z=>z.p),H=hull(coords),CP=Cop(coords),by=new Map(H.map((x,j)=>[P[x].anchor,j])),wordRoot=new Map(P.map((z,i)=>[z.word,i])),used=new Set,cen=new Map(P.map((z,i)=>[z.anchor<0?z.word:-1,i])),r0={p,n:P.length,outer:0,center:0,turns:0,swaps:0,macro:0,gaps:0,holes:(1<<(K-1))-P.length};
 A(Kcalc(coords)===K&&H.length===K&&wordRoot.size===P.length);
 for(let i=0;i<coords.length;i++)for(let j=i+1;j<coords.length;j++)for(let k=j+1;k<coords.length;k++){A(O(coords[i],coords[j],coords[k])!==0n);R.gp++;}
 for(let x=0;x<P.length;x++){let Sa=SfromWord(K,P[x].word),S=0;for(let i=0;i<K;i++)if(Sa>>i&1)S|=1<<by.get(i);A(!used.has(S));used.add(S);R.roots++;
 if(H.includes(x)){A(S===1<<H.indexOf(x));continue;}
 let E=cpAngular(coords,x,H,CP),m=E.length,G=new Map;for(let i=0;i<K;i++){let key=E.map(e=>e>>i&1).join('');G.set(key,(G.get(key)||0)|1<<i);}let s=pc(BigInt(S));A(s<=m&&[...G.values()].every(g=>pc(BigInt(g&S))<=s>>1),'full phase code');
 if(P[x].anchor>=0){let i=P[x].anchor,D=P[x].D,m0=1<<i;for(let r=1;r<=D.length;r++)if(r===D.length||D[r-1]!==D[r]){m0|=(1<<((i+D[r-1])%K))|(1<<((i-r+K)%K));R.outerPairs++;}A(Sa===m0);R.outer++;r0.outer++;continue;}
 R.center++;r0.center++;let w=P[x].word,V=Array.from({length:2*K},(_,t)=>((w>>(t%K))&1)^(t>=K?1:0)),rays=new Map,X=Xfrom(K,w);
 for(let t=0;t<2*K;t++)if(V[(t+2*K-1)%(2*K)]===0&&V[t]===1){let q=t%K,w1=w^(1<<q)^(1<<((q+K-1)%K)),slot=t,neighbor=cen.get(w1),y;
 if(neighbor!==undefined){let X1=Xfrom(K,w1);for(let z=0;z<K;z++)A(X1[z]-X[z]===(z===q?(t<K?1:-1):0));y=neighbor;R.swapWitness++;r0.swaps++;}
 else {let i=p.findIndex((v,j)=>(2*j-v+2*K)%(2*K)===t);A(i>=0,'no hull blocker');y=H[by.get(i)];R.macroWitness++;r0.macro++;}
 let ray=[coords[y][0]-coords[x][0],coords[y][1]-coords[x][1]];A(!rays.has(t)&&!rays.has((t+K)%(2*K)));rays.set(t,{v:ray,type:1});rays.set((t+K)%(2*K),{v:ray.map(a=>-a),type:0});R.turnLosses++;r0.turns++;}
 A(rays.size===2*s);let sorted=[...rays].sort((a,b)=>angleOrder(a[1].v,b[1].v));for(let i=0;i<sorted.length;i++){let t=sorted[i][0],u=sorted[(i+1)%sorted.length][0],dt=(u-t+2*K)%(2*K);A(dt>0);A(sorted[i][1].type!==sorted[(i+1)%sorted.length][1].type);R.turnOrderChecks++;}
 A(sorted.reduce((a,z,i)=>a+(sorted[(i+1)%sorted.length][0]-z[0]+2*K)%(2*K),0)===2*K);
 let J=Array.from({length:K},(_,i)=>i).filter(i=>Sa>>i&1),c=(s-1)/2;
 for(let j=0;j<s;j++){let a=J[j],b=J[(j+c)%s],bb=b+(j+c>=s?K:0),t=(a+bb)%(2*K),gain=rays.get(t);A(gain&&gain.type===0);let u=coords[H[by.get(a)]],v=coords[H[by.get(b)]],ra=[u[0]-coords[x][0],u[1]-coords[x][1]],rb=[v[0]-coords[x][0],v[1]-coords[x][1]];A(cyclicBetween(ra,gain.v,rb),'gain not in gap');R.gainGapChecks++;r0.gaps++;}
 }
 R.banks++;R.holes+=r0.holes;out.push(r0);
}
console.log(JSON.stringify({R,out},null,2));

