const ck=(b,s)=>{if(!b)throw Error(s||'ck')};const abs=x=>x<0n?-x:x;function maxB(A){return A.reduce((a,b)=>a>b?a:b,0n)}function area(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0])}function events(P){let S=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)S.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);S.sort((a,b)=>{let z=b[2]*a[3]-a[2]*b[3];return z>0n?1:z<0n?-1:0});return S}
function ranks(P){let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0)),S=events(P);for(let [i,j]of S){U[i][j]=Math.max(U[i][j],1);C[i][j]=Math.max(C[i][j],1);for(let a=0;a<i;a++)if(C[a][i])C[a][j]=Math.max(C[a][j],C[a][i]+1);for(let b=j+1;b<n;b++)if(U[j][b])U[i][b]=Math.max(U[i][b],1+U[j][b])}let u=P.map((_,i)=>Math.max(...U.map(R=>R[i]))),v=P.map((_,i)=>Math.max(...C[i]));return{U,C,u,v,S,K:Math.max(...U.map((R,i)=>Math.max(...R.map((x,j)=>x+C[i][j]))))}}

function cusp(a,b){let A=BigInt(a),B=BigInt(b),M=4n*B+2n*A+10n,S=2n*B*(M+2n*A)+10n;let P=[];for(let q=0n;q<=A;q++)P.push([S*q,S*q*q]);for(let k=1n;k<=B;k++)P.push([S*A+k,S*A*A-M*k+k*k]);return P}
function pairH(R,i,j){return R.U[i][j]+R.C[i][j]}function minD(R,t){let E=[],m=t.length,D=0;for(let j=0;j<m;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E.push(e);D=Math.max(D,e+R.v[j]-t[j])}let F=E.map((e,i)=>D+t[i]-e);for(let i=0;i<m;i++){ck(E[i]>=R.u[i]&&F[i]>=R.v[i]&&E[i]+F[i]-D===t[i]);for(let j=i+1;j<m;j++)ck(F[i]+E[j]>=D+pairH(R,i,j)-1)}return D}

function states(P,E,t,D){let n=P.length,A=Array.from({length:n},()=>Array(n).fill(0)),lam=[],e=[],b=[];for(let i=n-1;i>=0;i--){lam[i]=E[i];for(let j=i+1;j<n;j++)lam[i]=Math.min(lam[i],A[i][j]-1);e[i]=b[i]=lam[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(P,h,i,j)<0n?t[i]:0));A[h][i]=z;e[i]=Math.max(e[i],z)}ck(0<=lam[i]&&lam[i]<=e[i]&&e[i]<=E[i]&&lam[i]>=E[i]-t[i])}return{lam,e,E,D,A}}
function table(P,R,t,mode,rnd){let n=t.length,E=[],D=0;for(let j=0;j<n;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E[j]=e;D=Math.max(D,e+R.v[j]-t[j])}if(mode===2)D+=rnd(3);if(mode!==0){for(let i=n-1;i>=0;i--){let z=D+t[i]-R.v[i];for(let j=i+1;j<n;j++)z=Math.min(z,E[j]+t[i]-pairH(R,i,j)+1);ck(z>=E[i]);E[i]=mode===1?z:E[i]+rnd(z-E[i]+1)}}return{E,D}}


let seed=568107;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}

const S={stocks:0,tables:0,zeroBlocks:0,partitioned:0,longNeeded:0,longUnits:0,maxUnit:0,sourceSupports:0,oldSupports:0,topSupport:0,constructed:0,controls:[],failures:[]};
function check(P,E,t,D,constructed=false){let n=P.length,R=ranks(P);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(P,i,j,k)!==0n);ck(Math.max(...R.v)<=2);for(let i=0;i<n;i++){ck(E[i]>=R.u[i]&&D+t[i]-E[i]>=R.v[i]);for(let j=i+1;j<n;j++)ck(E[j]-E[i]+t[i]>=pairH(R,i,j)-1)}
 let V=states(P,E,t,D),rows=Array.from({length:D},()=>[]);for(let i=0;i<n;i++)if(V.lam[i]<D)rows[V.lam[i]].push(i);let H=rows.map((I,y)=>I.length&&V.e[I[0]]===y?I[0]:-1),maps=rows.map((I,y)=>new Map(I.map(i=>[V.e[i]-y,i])));S.tables++;if(constructed)ck(H.every(h=>h>=0));if(!H.every(h=>h>=0))return;S.zeroBlocks++;
 let L=[],W=[],B=[-1];for(let y=0;y<D;y++){let m=-1,ws=[];for(let r of rows[y])if(E[r]-t[r]===y)for(let p of rows[y])if(r<p){let a=V.A[r][p];if(a>m){m=a;ws=[]}if(a===m)ws.push({r,p,k:y,B:a})}L.push(m);W.push(ws);B.push(Math.max(B[y],m))}
 function native(x){return x.k<D-1&&x.r<H[x.k+1]}
 function before(y,a){return y+a===D||B[y+a]<=B[y]||B[y+a]<y+a||Array.from({length:a},(_,i)=>y+i).some(k=>L[k]===B[y+a]&&W[k].some(x=>native(x)&&x.p<H[y+a]))}
 function support(k,y,q){let c=V.e[q];if(B[k]>=c)return 'old';let p=maps[k].get(c-k);if(p===undefined||p>=q)return null;for(let r of rows[k])if(r<p&&r<H[k+1]&&E[r]-t[r]===k&&V.A[r][p]>=y)return 'source';return null}
 function long(k,m,record=false){if(k+m>D||!before(k,m))return false;let M=Math.max(m-1,B[k+m]-k);for(let j=0;j<m;j++)if(rows[k+j].some(i=>V.e[i]>k+M))return false;
 for(let j=1;j<m;j++){let y=k+j,A=maps[y],d=1;let terminal=y===D-1,needTop=terminal&&!(rows[y].length===1&&E[H[y]]-t[H[y]]===y);if(needTop){let f=support(k,y,H[y]);if(!f)return false;if(record){ck(E[H[y]]>=V.e[H[y]]+1);S.topSupport++}}
 while(A.has(d)){let q=A.get(d),f=support(k,y,q);if(!f)return false;if(record){ck(E[q]>=V.e[q]+1,'support surcharge');if(f==='old')S.oldSupports++;else S.sourceSupports++}d++}
 }
 return true}
 function single(y){return before(y,1)}
 let memo=new Map();function solve(y,maxLength){let key=y+','+maxLength;if(y===D)return [];if(memo.has(key))return memo.get(key);let ans=null;for(let m=Math.min(maxLength,D-y);m>=2;m--)if(long(y,m)){let z=solve(y+m,maxLength);if(z){ans=[m,...z];break}}if(!ans&&single(y)){let z=solve(y+1,maxLength);if(z)ans=[1,...z]}memo.set(key,ans);return ans}
 let path=solve(0,D||1);if(!path){if(constructed)throw Error('constructed no partition');if(S.failures.length<8)S.failures.push({P:P.map(x=>x.map(String)),E,t,D,lambda:V.lam,e:V.e,L});return}S.partitioned++;if(constructed)S.constructed++;if(!solve(0,2))S.longNeeded++;
 let T=Math.max(...t,D+1,1)+4,U=1n<<BigInt(T),w=k=>U>>BigInt(k),phi=b=>U/2n-w(b+1),detail=[],pos=0;
 for(let m of path){let k=pos,b=Math.max(0,B[k]-k),bp=Math.max(0,B[k+m]-k-m),M=Math.max(m-1,B[k+m]-k),mass=rows.slice(k,k+m).flat().reduce((s,i)=>s+w(t[i]),0n);if(m>1){S.longUnits++;S.maxUnit=Math.max(S.maxUnit,m);ck(long(k,m,true))}
 if(k+m===D)ck(mass+phi(b)<=BigInt(m)*U,'terminal unit');else ck(mass-BigInt(m)*U<=phi(bp)-phi(b),'unit potential');detail.push({k,m,b,bp,M,mass:String(mass),delta:String(phi(bp)-phi(b))});pos+=m}
 let reg=rows.flat().reduce((s,i)=>s+w(t[i]),0n),tail=P.reduce((s,p,i)=>s+(V.lam[i]>=D?w(t[i]):0n),0n);ck(reg<=BigInt(D)*U);ck(tail<=U);if(constructed&&S.controls.length<12)S.controls.push({n,D,path,unit:String(U),reg:String(reg),tail:String(tail),detail});
}
function rndStock(P){let n=P.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!area(P,i,j,k))return;let R=ranks(P);if(Math.max(...R.v)>2)return;S.stocks++;for(let mode=0;mode<3;mode++){let t=P.map(()=>mode===0?1+rnd(3):mode===1?1+rnd(10):rnd(3)?1+rnd(2):3+rnd(10)),{E,D}=table(P,R,t,mode,rnd);check(P,E,t,D)}}
for(let z=0;z<16000;z++){let n=4+rnd(16),P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rnd(999999))]);rndStock(P)}
function motif(L){let B=L+1,D=L+3,G=BigInt(L+2),K=100n*G**2n,M=100n*G**3n,P=[],E=[],t=[];for(let i=0;i<=L;i++){P.push([BigInt(i),BigInt(i)**2n]);E.push(Math.max(1,i));t.push(Math.max(1,i))}
for(let r=1;r<=L;r++){P.push([BigInt(L+r),BigInt(r)**2n-M]);E.push(r+1);t.push(1)}
for(let j=0;j<=L;j++){P.push([BigInt(2*L+1+j),(K-BigInt(j))**2n]);E.push(j===0?B:B+1);t.push(j===0?B:B+1-j)}
P.push([BigInt(3*L+2),(K-BigInt(L+1))**2n]);E.push(B+1);t.push(1);
let high=100n*K**2n*BigInt(3*L+4);P.push([BigInt(3*L+3),high]);E.push(B+2);t.push(1);P.push([BigInt(3*L+4),high*100n*BigInt(3*L+4)]);E.push(B+2);t.push(1);return {P,E,t,D}}
function concat(K){let P=[[0n,0n]],E=[1],t=[1],D=0;for(let k of K){let q=motif(k),a=P.at(-1),old=P.length;E[old-1]=D+q.E[0];t[old-1]=q.t[0];let L=1n,Q,ok=false;for(let tries=0;tries<10000;tries++,L*=2n){Q=P.concat(q.P.slice(1).map(([x,y])=>[a[0]+x,a[1]+L*x+y]));ok=true;for(let i=0;i<old-1&&ok;i++)for(let j=i+1;j<Q.length&&ok;j++)for(let k=Math.max(old,j+1);k<Q.length;k++)if(area(Q,i,j,k)<=0n){ok=false;break}if(ok)break}ck(ok);P=Q;E.push(...q.E.slice(1).map(e=>e+D));t.push(...q.t.slice(1));D+=q.D}check(P,E,t,D,true)}
for(let n=1;n<=30;n++)concat([n]);for(let n=1;n<=6;n++)concat(Array(n).fill(3));for(let j=0;j<30;j++)concat(Array.from({length:2+rnd(4)},()=>1+rnd(7)));
console.log(JSON.stringify(S,null,2));
