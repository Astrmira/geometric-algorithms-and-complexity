/* Exact finite algebra controls, no search. Usage: node this.js expected-result.json */
"use strict";
const assert=require("assert"),fs=require("fs");const ab=x=>x<0n?-x:x;
function gcd(a,b){a=ab(a);b=ab(b);while(b){[a,b]=[b,a%b]}return a}
function F(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denom");if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const z=()=>F(),one=()=>F(1),is0=a=>a[0]===0n,add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),zeroVec=n=>Array.from({length:n},z),e=(n,i)=>Array.from({length:n},(_,j)=>F(i===j?1:0));
function rref(A,lim=A[0]?.length??0){A=A.map(r=>r.map(x=>[...x]));let k=0,piv=[];for(let j=0;j<lim&&k<A.length;j++){let i=k;while(i<A.length&&is0(A[i][j]))i++;if(i===A.length)continue;[A[i],A[k]]=[A[k],A[i]];let f=A[k][j];A[k]=A[k].map(x=>div(x,f));for(let l=0;l<A.length;l++){if(l===k)continue;let c=A[l][j];if(!is0(c))A[l]=A[l].map((x,m)=>sub(x,mul(c,A[k][m])));}piv.push(j);k++}return {A,rank:k,piv}}
const rk=A=>rref(A).rank;
function linparam(A,b){let n=A[0].length,E=rref(A.map((row,i)=>[...row.map(x=>F(x)),F(b[i])]),n);for(let i=E.rank;i<E.A.length;i++)if(!is0(E.A[i][n]))return null;let free=Array.from({length:n},(_,i)=>i).filter(i=>!E.piv.includes(i)),d=free.length,aa=zeroVec(n),N=Array.from({length:n},()=>zeroVec(d));free.forEach((i,j)=>N[i][j]=one());E.piv.forEach((i,p)=>{aa[i]=E.A[p][n];free.forEach((j,k)=>N[i][k]=neg(E.A[p][j]));});return {aa,N,d}}
function addv(a,b){return a.map((x,i)=>add(x,b[i]))}
function subv(a,b){return a.map((x,i)=>sub(x,b[i]))}
function scale(a,c){return a.map(x=>mul(x,c))}
function solve(rows){const labs=[...new Set(rows.flat())],A=rows.map(r=>labs.map(l=>+r.includes(l))),b=Array(rows.length).fill(1),param=linparam(A,b);if(!param)return {kind:"NO-linear"};let {aa,N,d}=param;
const pairs=[];for(let i=0;i<d;i++)for(let j=i;j<d;j++)pairs.push([i,j]);let h=pairs.length;
const Q=N.map((nu,i)=>[...pairs.map(([j,k])=>mul(F(j===k?1:2),mul(nu[j],nu[k]))),mul(aa[i],sub(one(),aa[i])),...nu.map(x=>mul(sub(one(),mul(F(2),aa[i])),x))]);
const QE=rref(Q,h),free=Array.from({length:h},(_,i)=>i).filter(i=>!QE.piv.includes(i)),r=free.length,D=1+d+r;if(r>1)throw Error("not predeclared r<=1");
const table=Array.from({length:D},()=>Array(D).fill(null));for(let i=0;i<D;i++)table[0][i]=table[i][0]=e(D,i);
const qt=pairs.map((p,j)=>{let out=zeroVec(D),f=free.indexOf(j);if(f>=0){out[1+d+f]=one();return out;}let row=QE.A[QE.piv.indexOf(j)];for(let c=0;c<=d;c++)out[c]=row[h+c];for(let s=0;s<r;s++)out[1+d+s]=neg(row[free[s]]);return out;});
pairs.forEach(([i,j],k)=>{table[1+i][1+j]=table[1+j][1+i]=qt[k]});
function prod(a,b){let out=zeroVec(D);for(let i=0;i<D;i++)if(!is0(a[i]))for(let j=0;j<D;j++)if(!is0(b[j])){if(!table[i][j])throw Error("undefined product");out=addv(out,scale(table[i][j],mul(a[i],b[j])))}return out}
let prolongRank=0;
if(r===1){const zz=D-1,alpha=(i,j)=>table[1+i][1+j][zz];const AA=[];
for(let i=0;i<d;i++)for(let j=0;j<d;j++)for(let k=0;k<d;k++){let coeff=zeroVec(d);coeff[k]=add(coeff[k],alpha(i,j));coeff[j]=sub(coeff[j],alpha(i,k));let a=[...table[1+i][1+j]],c=[...table[1+i][1+k]];a[zz]=z();c[zz]=z();let rhs=subv(prod(c,e(D,1+j)),prod(a,e(D,1+k)));AA.push([...coeff,...rhs])}
let E=rref(AA,d);prolongRank=E.rank;if(E.rank!==d)throw Error("prolongation not zero");for(let j=0;j<d;j++){let sol=E.A[E.piv.indexOf(j)].slice(d);table[zz][1+j]=table[1+j][zz]=sol;}
let [p,q]=pairs[free[0]];table[zz][zz]=prod(table[zz][1+p],e(D,1+q));}
const xv=aa.map((a,i)=>[a,...N[i],...zeroVec(r)]),residual=xv.map(x=>subv(prod(x,x),x));
const assoc=[];for(let i=0;i<D;i++)for(let j=0;j<D;j++)for(let k=0;k<D;k++){let x=subv(prod(table[i][j],e(D,k)),prod(e(D,i),table[j][k]));if(x.some(y=>!is0(y)))assoc.push(x)}
let J=[];function insert(v){if(v.every(is0))return false;if(rk([...J,v])>J.length){J.push(v);return true;}return false;}
residual.forEach(insert);const resRank=J.length;assoc.forEach(insert);const genRank=J.length;
for(let pos=0;pos<J.length;pos++)for(let k=0;k<D;k++)insert(prod(e(D,k),J[pos]));
let JR=rref(J,D),piv=JR.piv,reduce=v=>{v=[...v];for(let k=0;k<JR.rank;k++){let q=v[piv[k]];if(!is0(q))v=subv(v,scale(JR.A[k],q));}return v;}
let w=reduce(e(D,0)),bits=[];
if(w.every(is0))return {labs,A,b,d,r,D,prolongRank,resRank,assocCount:assoc.length,genRank,idealRank:J.length,quotientDim:D-J.length,unitKilled:true,bits:null};
for(let x of xv){let ww=reduce(prod(x,w));if(ww.every(is0))bits.push(0);else{bits.push(1);w=ww}}
const actual=A.map(row=>row.reduce((s,x,j)=>s+x*bits[j],0)),valid=actual.every((x,i)=>x===b[i]);
return {labs,A,b,d,r,D,prolongRank,resRank,assocCount:assoc.length,genRank,idealRank:J.length,quotientDim:D-J.length,unitKilled:false,bits,actual,valid};
}
const yes0=[["x1","x2","z12"],["x1","x3","z13"],["x2","x3","z23"]];
const yes1=yes0.slice(0,2),no0=[["P","F","G"],["P","F","H"],["P","G","H"],["x","y","F"],["y","z","F"],["z","x","F"]],no1=[...no0,["u","w","s"],["v","w","s"],["u","v","w"]];
const controls={YES_r0:solve(yes0),YES_r1:solve(yes1),NO_r0:solve(no0),NO_r1:solve(no1)};
assert.deepStrictEqual(controls,JSON.parse(fs.readFileSync(process.argv[2],"utf8")));console.log(JSON.stringify(controls));
