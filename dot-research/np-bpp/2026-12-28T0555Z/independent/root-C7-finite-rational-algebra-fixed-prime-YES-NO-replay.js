function finiteAlgebraControls(){
const P=65521,mod=x=>(x%P+P)%P, inv=x=>{let a=x,e=P-2,r=1;while(e){if(e&1)r=r*a%P;a=a*a%P;e>>=1}return r},zero=n=>Array(n).fill(0);
function eliminate(M,n){let A=M.map(r=>r.map(mod)),piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];const v=inv(A[r][j]);for(let k=j;k<A[r].length;k++)A[r][k]=A[r][k]*v%P;for(let z=0;z<A.length;z++)if(z!==r&&A[z][j]){let f=A[z][j];for(let k=j;k<A[z].length;k++)A[z][k]=mod(A[z][k]-f*A[r][k]%P)}piv.push(j);r++}return {A,piv,r}}
function solve(name,N,a){const d=N[0].length,m=N.length,pairs=[];for(let i=0;i<d;i++)for(let j=i;j<d;j++)pairs.push([i,j]);let q=pairs.length;const Q=N.map((v,i)=>[...pairs.map(([j,k])=>mod(v[j]*v[k]*(j===k?1:2))),mod(a[i]*(1-a[i])),...v.map(x=>mod((1-2*a[i])*x))]);const E=eliminate(Q,q),free=Array.from({length:q},(_,i)=>i).filter(j=>!E.piv.includes(j)),r=free.length,D=1+d+r;const basis=Array.from({length:D},(_,i)=>zero(D).map((_,j)=>+(i===j)));const add=(a,b,s=1)=>a.map((x,i)=>mod(x+s*b[i])),scale=(a,s)=>a.map(x=>mod(x*s)),idx=(i,j)=>pairs.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));const T=pairs.map((_,k)=>{if(free.includes(k))return basis[1+d+free.indexOf(k)];const row=E.A[E.piv.indexOf(k)],res=zero(D);for(let h=0;h<=d;h++)res[h]=row[q+h];free.forEach((f,j)=>res[1+d+j]=mod(-row[f]));return res});
const affineMulT=(v,c)=>{let out=scale(basis[1+c],v[0]);for(let i=0;i<d;i++)out=add(out,T[idx(i,c)],v[1+i]);return out};
const Ueq=[];for(let i=0;i<d;i++)for(let j=0;j<d;j++)for(let k=0;k<d;k++){let A=zero(r*d),v=T[idx(i,j)],w=T[idx(i,k)];for(let s=0;s<r;s++){A[s*d+k]=mod(A[s*d+k]+v[1+d+s]);A[s*d+j]=mod(A[s*d+j]-w[1+d+s])}let rhs=add(affineMulT(w,j),affineMulT(v,k),-1);Ueq.push([...A,...rhs])}
const H=eliminate(Ueq,r*d);if(H.r!==r*d)return{name,r,prolongationRank:H.r,unknown:true};const U=Array.from({length:r*d},(_,i)=>H.A[H.piv.indexOf(i)].slice(r*d));
function mulT(v,c){let out=affineMulT(v,c);for(let s=0;s<r;s++)out=add(out,U[s*d+c],v[1+d+s]);return out}
const table=Array.from({length:D},()=>Array(D));for(let i=0;i<D;i++)for(let j=i;j<D;j++){let v;if(i===0)v=basis[j];else if(j<=d)v=T[idx(i-1,j-1)];else if(i<=d)v=U[(j-d-1)*d+i-1];else{const [a,b]=pairs[free[j-d-1]];v=mulT(U[(i-d-1)*d+a],b)}table[i][j]=table[j][i]=v}
function mul(a,b){let v=zero(D);for(let i=0;i<D;i++)if(a[i])for(let j=0;j<D;j++)if(b[j])v=add(v,table[i][j],a[i]*b[j]%P);return v}
const X=N.map((v,i)=>[mod(a[i]),...v.map(mod),...zero(r)]);const J=[],append=v=>{if(eliminate([...J,v],D).r>J.length){J.push(v);return true}return false};
for(const x of X)append(add(mul(x,x),x,-1));for(let i=0;i<D;i++)for(let j=0;j<D;j++)for(let k=0;k<D;k++)append(add(mul(table[i][j],basis[k]),mul(basis[i],table[j][k]),-1));for(let i=0;i<J.length;i++)for(const e of basis)append(mul(e,J[i]));const nonzero=v=>eliminate([...J,v],D).r>J.length;
// independently brute-force only fixed small t1..td, extras affine exact integer/half values via mod
let brute=0;for(let z=0;z<1<<d;z++){const x=N.map((row,i)=>mod(a[i]+row.reduce((s,w,j)=>s+w*(z>>j&1),0)));if(x.every(v=>v===0||v===1))brute++}
if(!nonzero(basis[0]))return {name,d,r,prolongationRank:H.r,dimension:D,quotientRank:D-J.length,accept:false,brute};
let w=basis[0],bits=[];for(const x of X){const next=mul(x,w);if(nonzero(next)){bits.push(1);w=next}else bits.push(0)}
const t=bits.slice(0,d);if(!bits.every((v,i)=>v===mod(a[i]+N[i].reduce((s,w,j)=>s+w*t[j],0))))throw Error("bad actual word");
return{name,d,r,prolongationRank:H.r,dimension:D,quotientRank:D-J.length,accept:true,bits,brute}}
const half=inv(2);return [solve("deficiency1 YES",[[1,0],[0,1]],[0,0]),solve("deficiency1 NO",[[1,0],[0,1],[1,0]],[0,0,half]),solve("deficiency0 YES",[[1,0],[0,1],[1,1]],[0,0,0]),solve("deficiency0 NO",[[1,0],[0,1],[1,1]],[0,0,half]),solve("larger deficiency zero prolongation",[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,1,0,0],[0,0,1,1],[1,0,1,0]],[0,0,0,0,0,0,0])]
}
console.log(JSON.stringify(finiteAlgebraControls(),null,2));
