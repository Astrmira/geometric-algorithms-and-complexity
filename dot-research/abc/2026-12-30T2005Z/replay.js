// Exact integer controls of one-short neighborly sublevels. Node-compatible.
function C(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){let m=0;for(const i of a)m|=1<<i;return m}
function bits(x){let a=[];while(x){let b=x&-x;a.push(31-Math.clz32(b));x^=b}return a}
function pc(x){let a=0;while(x){x&=x-1;a++}return a}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}

function gridCavities(A,B,H,centers,label){
A=A.map(BigInt);B=B.map(BigInt);H=BigInt(H);if(H<=0n||A.some((x,i)=>i&&x<=A[i-1])||B.some((x,i)=>i&&x<=B[i-1]))throw Error('grid input');
let l=A.length-1,m=B.length-1,Va=A.map(a=>[4n*a,0n,0n]),Vb=B.map(b=>[0n,4n*b,4n*H]),P=[...Va,...Vb],U=P.map(p=>[1n,...p]),norm=p=>p.reduce((s,x)=>s+x*x,0n),N=P.map(norm),T=[],stats={tets:0,contactZero:0,strictOutside:0,powerEqual:0,self:0,dominantConflicts:0,pairDisjoint:0};
for(let i=0;i<l;i++)for(let j=0;j<m;j++){let ids=[i,i+1,A.length+j,A.length+j+1],M=ids.map(k=>U[k]),d=det(M);if(!d)throw Error('flat grid tet');let u=Array.from({length:4},(_,k)=>det(M.map((r,t)=>r.map((x,h)=>h===k?-N[ids[t]]:x))));
for(let t=0;t<P.length;t++){let q=d*N[t]+u.reduce((s,v,k)=>s+v*U[t][k],0n);if(ids.includes(t)){if(q)throw Error('contact');stats.contactZero++}else{if(!q||(q>0n)!==(d>0n))throw Error('not strict Delaunay');stats.strictOutside++}}stats.tets++;
T.push({i,j,d,u,a:A[i]+A[i+1],b:B[j]+B[j+1],da:A[i+1]-A[i],db:B[j+1]-B[j]})}
let C=centers===null?Array.from({length:l},(_,i)=>Array.from({length:m},(_,j)=>[i,j])).flat():centers,rec=[];
const abs=x=>x<0n?-x:x;
for(let [i,j] of C){let a=A[i]+A[i+1],b=B[j]+B[j+1],p=[a,b,2n*H],v=[1n,...p],c=norm(p),inside=new Set,zero=0;
for(let k=0;k<T.length;k++){let t=T[k],q=t.d*c+t.u.reduce((s,x,h)=>s+x*v[h],0n),pred=2n*((t.a-a)**2n+(t.b-b)**2n)-a*a-b*b-4n*H*H-2n*(t.da*t.da+t.db*t.db);if(q!==t.d*pred)throw Error('exact power equality');stats.powerEqual++;if(pred<0n)inside.add(k);else if(!pred)zero++}
let self=i*m+j;if(!inside.has(self))throw Error('center tet not conflict');stats.self++;rec.push({i,j,a,b,self,inside,zero})}
let disjoint=true,colors=new Map;
for(let r of rec){let row=abs(r.a)>=abs(r.b),key=(row?'r':'c')+(row?r.i:r.j),v=row?r.b:r.a,sign=v>0n?1:v<0n?-1:0;if(!colors.has(key))colors.set(key,[]);colors.get(key).push({r,sign})}
for(let L of colors.values())for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){let a=L[i],b=L[j];if(a.sign&&b.sign&&a.sign!==b.sign)continue;if(!a.r.inside.has(b.r.self)&&!b.r.inside.has(a.r.self))throw Error('dominant same-sign centers fail');stats.dominantConflicts++}
for(let i=0;i<rec.length;i++)for(let j=0;j<i;j++){let a=rec[i].inside,b=rec[j].inside,inter=[...a].some(k=>b.has(k));if(!inter)stats.pairDisjoint++;else disjoint=false}
return {label,l,m,candidates:C.length,disjoint,cap:2*(new Set(C.map(x=>x[0])).size+new Set(C.map(x=>x[1])).size),stats,centers:rec.map(x=>({i:x.i,j:x.j,size:x.inside.size,zero:x.zero}))}
}

const input=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),result=input.map(x=>gridCavities(x.A,x.B,x.H,x.centers,x.label));if(result.length!==7||result.filter(x=>x.label.startsWith('sharp')).some(x=>!x.disjoint||x.centers.some(y=>y.zero)))throw Error('lower family');console.log(JSON.stringify(result,null,2));
