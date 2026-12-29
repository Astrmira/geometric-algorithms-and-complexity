// Exact integer controls of one-short neighborly sublevels. Node-compatible.
function C(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){let m=0;for(const i of a)m|=1<<i;return m}
function bits(x){let a=[];while(x){let b=x&-x;a.push(31-Math.clz32(b));x^=b}return a}
function pc(x){let a=0;while(x){x&=x-1;a++}return a}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}

function arbitraryGrid(A,B,H,C,label){
A=A.map(BigInt);B=B.map(BigInt);H=BigInt(H);let l=A.length-1,m=B.length-1;
let P=[...A.map(a=>[40n*a,0n,0n]),...B.map(b=>[0n,40n*b,40n*H])],U=P.map(p=>[1n,...p]),norm=p=>p.reduce((s,x)=>s+x*x,0n),N=P.map(norm),T=[],stats={tet:0,contactZero:0,strictOutside:0,powerEqual:0,self:0,rowTypes:0,columnTypes:0,sameClassConflict:0,crossingExceptional:0,pairDisjoint:0};
for(let i=0;i<l;i++)for(let j=0;j<m;j++){let ids=[i,i+1,A.length+j,A.length+j+1],M=ids.map(k=>U[k]),d=det(M);if(!d)throw Error('flat grid');let u=Array.from({length:4},(_,k)=>det(M.map((r,t)=>r.map((x,h)=>h===k?-N[ids[t]]:x))));
for(let k=0;k<P.length;k++){let q=d*N[k]+u.reduce((s,v,h)=>s+v*U[k][h],0n);if(ids.includes(k)){if(q)throw Error('contact');stats.contactZero++}else{if(!q||(q>0n)!==(d>0n))throw Error('old Delaunay');stats.strictOutside++}}T.push({i,j,d,u});stats.tet++}
let R=[],G=new Map;
for(let v of C){let [i,j,aa,bb,tt]=v,a4=(4n-BigInt(aa))*A[i]+BigInt(aa)*A[i+1],b4=(4n-BigInt(bb))*B[j]+BigInt(bb)*B[j+1],t=BigInt(tt),p=[(10n-t)*a4,t*b4,4n*t*H],u=[1n,...p],c=norm(p),L=a4*a4+b4*b4+16n*H*H,IS=new Set;
let row=(10n-t)*L>10n*b4*b4;if(!row&&!(t*L>10n*a4*a4))throw Error('type');if(row)stats.rowTypes++;else stats.columnTypes++;
for(let k=0;k<T.length;k++){let z=T[k],q=z.d*c+z.u.reduce((s,x,h)=>s+x*u[h],0n),pred=10n*(10n-t)*(4n*A[z.i]-a4)*(4n*A[z.i+1]-a4)+10n*t*(4n*B[z.j]-b4)*(4n*B[z.j+1]-b4)-t*(10n-t)*L;
if(q!==z.d*pred)throw Error('general power exact');stats.powerEqual++;if(pred<0n)IS.add(k)}
let self=i*m+j;if(!IS.has(self))throw Error('self cavity');stats.self++;
let cat=row?(B[j]>=0n?'pos':B[j+1]<=0n?'neg':'cross'):(A[i]>=0n?'pos':A[i+1]<=0n?'neg':'cross'),key=(row?'r'+i:'c'+j)+cat,rec={i,j,aa,bb,tt,row,cat,self,IS,a4,b4};if(cat==='cross')stats.crossingExceptional++;if(!G.has(key))G.set(key,[]);G.get(key).push(rec);R.push(rec);}
for(let L of G.values())for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){let a=L[i],b=L[j];if(!a.IS.has(b.self)&&!b.IS.has(a.self))throw Error('same type conflict');stats.sameClassConflict++}
for(let i=0;i<R.length;i++)for(let j=0;j<i;j++){let a=R[i].IS,b=R[j].IS;if(![...a].some(x=>b.has(x)))stats.pairDisjoint++}
let crossA=A.some((v,i)=>i<l&&v<0n&&A[i+1]>0n),crossB=B.some((v,j)=>j<m&&v<0n&&B[j+1]>0n),cap=(2+(crossB?1:0))*l+(2+(crossA?1:0))*m;if(G.size>cap)throw Error('type cap');
return {label,l,m,candidates:C.length,types:G.size,cap,stats,counts:R.map(r=>({i:r.i,j:r.j,u4:r.aa,v4:r.bb,t10:r.tt,row:r.row,cat:r.cat,inside:r.IS.size}))}
}

const input=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),R=input.map(x=>arbitraryGrid(x.A,x.B,x.H,x.C,x.label));if(R.length!==3||R.reduce((s,x)=>s+x.candidates,0)!==680)throw Error('control');console.log(JSON.stringify(R,null,2));
