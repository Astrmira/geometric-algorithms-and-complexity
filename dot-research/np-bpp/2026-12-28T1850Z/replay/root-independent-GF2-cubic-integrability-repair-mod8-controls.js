// Exact independent GF2 symmetric integrability repair and mod8 cubic polarization.
let sd=482716;function rnd(n){sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd%n}
function dot(v,x){let z=0;for(let i=0;i<v.length;i++)z^=v[i]&(x>>i&1);return z}
function rank(A){let B=A.map(r=>r.slice()),n=B.length,m=B[0].length,r=0;for(let j=0;j<m&&r<n;j++){let i=r;while(i<n&&!B[i][j])i++;if(i===n)continue;[B[i],B[r]]=[B[r],B[i]];for(let k=0;k<n;k++)if(k!==r&&B[k][j])for(let z=j;z<m;z++)B[k][z]^=B[r][z];r++}return r}
let out={banks:0,Bentries:0,repairEntries:0,thirdDerivative:0,cosetChecks:0,nontrivialRepairs:0,rankBudget:0};
for(let t=0;t<120;t++){let n=3+rnd(4),r=1+rnd(3),L=Array.from({length:r},()=>Array.from({length:n},()=>rnd(2))),Bs=L.map(()=>{let B=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i;j<n;j++)B[i][j]=B[j][i]=rnd(2);return B}),idx=(i,j,k)=>(i*n+j)*n+k,T=Array(n*n*n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let a=0;a<r;a++)T[idx(i,j,k)]^=(L[a][i]&Bs[a][j][k])^(L[a][j]&Bs[a][i][k])^(L[a][k]&Bs[a][i][j]);
let D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>T[idx(i,i,j)]^T[idx(i,j,j)])),A=D.map(row=>row.slice()),M=Array.from({length:n},()=>Array(n).fill(0)),V=[];
for(;;){let pair=null;for(let i=0;i<n&&!pair;i++)for(let j=i+1;j<n;j++)if(A[i][j]){pair=[i,j];break}if(!pair)break;let [i,j]=pair,u=A.map(r=>r[i]),v=A.map(r=>r[j]);V.push(v);for(let a=0;a<n;a++)for(let b=0;b<n;b++){M[a][b]^=u[a]&v[b];A[a][b]^=(u[a]&v[b])^(v[a]&u[b]);}}
if(V.length*2!==rank(D)||V.length>rank(L))throw Error('rank');if(V.length)out.nontrivialRepairs++;out.rankBudget+=V.length;
for(let i=0;i<n;i++)for(let j=0;j<n;j++){if((M[i][j]^M[j][i])!==D[i][j])throw Error('decomp');out.Bentries++}
let S=T.slice();for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){S[idx(i,j,k)]^=((i===j)?M[i][k]:0)^((i===k)?M[i][j]:0)^((j===k)?M[j][i]:0);if(i!==j&&i!==k&&j!==k&&S[idx(i,j,k)]!==T[idx(i,j,k)])throw Error('distinct');out.repairEntries++}
for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(S[idx(i,i,j)]!==S[idx(i,j,j)])throw Error('integrability');
function P(x){let val=0;for(let i=0;i<n;i++)if(x>>i&1){val+=S[idx(i,i,i)];for(let j=i+1;j<n;j++)if(x>>j&1){val+=2*S[idx(i,i,j)];for(let k=j+1;k<n;k++)if(x>>k&1)val+=4*S[idx(i,j,k)]}}return val%8}
function Tval(x,y,z){let c=0;for(let i=0;i<n;i++)if(x>>i&1)for(let j=0;j<n;j++)if(y>>j&1)for(let k=0;k<n;k++)if(z>>k&1)c^=S[idx(i,j,k)];return c}
function der(x,a,b,c){let v=0;for(let m=0;m<8;m++){let z=x,sg=-1;if(m&1){z^=a;sg=-sg}if(m&2){z^=b;sg=-sg}if(m&4){z^=c;sg=-sg}v+=sg*P(z)}return (v%8+8)%8}
for(let a=0;a<100;a++){let x=rnd(1<<n),y=rnd(1<<n),z=rnd(1<<n),w=rnd(1<<n);if(der(w,x,y,z)!==4*Tval(x,y,z))throw Error('derivative');out.thirdDerivative++}let W=Array.from({length:1<<n},(_,i)=>i).filter(x=>[...L,...V].every(v=>!dot(v,x)));for(let a=0;a<50;a++){let x=W[rnd(W.length)],y=W[rnd(W.length)],z=W[rnd(W.length)],w=rnd(1<<n);if(der(w,x,y,z)!==0)throw Error('coset');out.cosetChecks++;}out.banks++;}

console.log(JSON.stringify(out,null,2));
