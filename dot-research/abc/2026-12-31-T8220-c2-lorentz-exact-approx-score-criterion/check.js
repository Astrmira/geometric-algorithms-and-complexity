"use strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function Q(n,d=1n){if(!d)throw Error("zero");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const sq=a=>mul(a,a), int=x=>[x,1n];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const diff=(a,b)=>a.map((x,i)=>x-b[i]), norm=x=>dot(x,x);
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
function ok(x,msg){if(!x)throw Error(msg)}
const zero=Q(0n), one=Q(1n), two=Q(2n);

const sumQ=a=>a.reduce((x,y)=>add(x,y),zero),dotQ=(a,b)=>sumQ(a.map((x,i)=>mul(x,b[i]))),normQ=a=>dotQ(a,a),absQ=a=>a[0]<0n?neg(a):a;
const vsub=(a,b)=>a.map((x,i)=>sub(x,b[i]));
function rank(M){if(!M.length)return 0;let A=M.map(r=>r.slice()),n=A.length,p=A[0].length,k=0;for(let j=0;j<p&&k<n;j++){let i=k;while(i<n&&!A[i][j])i++;if(i===n)continue;[A[k],A[i]]=[A[i],A[k]];for(let l=k+1;l<n;l++){if(!A[l][j])continue;let a=A[k][j],b=A[l][j];A[l]=A[l].map((x,u)=>a*x-b*A[k][u]);let g=A[l].reduce((s,x)=>x?(s?gcd(s,x):abs(x)):s,0n);if(g>1n)A[l]=A[l].map(x=>x/g)}k++}return k}

let st={degenerateRanks:[],originalRowRank5Banks:0,originalQueryRank5Banks:0,actualNullRowPerturbations:0,kernelOnlyRows:0,perturbedNullChecks:0,querySpacelikeChecks:0,positiveActualRadiusChecks:0,originalTimelikeQueries:0,actualSpherePowerFactorizations:0,approxScoreErrorChecks:0,negativeProjectiveRowScales:0};
for(let pp=1;pp<=3;pp++){let nx=pp-1,k=4-pp;st.degenerateRanks.push(pp+1);
 function vec(x,z,u,v){return [...x,...z,u,v].map(a=>typeof a==="bigint"?Q(a):a)}
 const zeros=n=>Array(n).fill(0n),basis=(n,j)=>Array.from({length:n},(_,i)=>i===j?1n:0n);
 let R=[],F=[];
 for(let j=0;j<k;j++)R.push(vec(zeros(nx),basis(k,j),0n,0n));
 R.push(vec(zeros(nx),zeros(k),1n,0n),vec(zeros(nx),zeros(k),0n,1n));
 for(let j=0;j<nx;j++)R.push(vec(basis(nx,j),zeros(k),1n,1n));
 R.push(vec(zeros(nx),zeros(k),0n,-1n)); // negative projective scale permitted
 // The first five explicit rows span by triangular elimination: kernel bases, u/v axes, each x basis plus u/v.
 ok(rank(R.map(r=>r.map(x=>{ok(x[1]===1n,"original integer row");return x[0]})))===5,"actual full row rank");st.originalRowRank5Banks++;
 for(let j=0;j<5;j++)F.push(basis(5,j).map(a=>Q(a)));ok(rank(F.map(r=>r.map(x=>{ok(x[1]===1n,"original integer query");return x[0]})))===5,"actual full query rank");st.originalQueryRank5Banks++;
 F.push(vec(zeros(nx),zeros(k),1n,1n)); // original timelike dual, kernel component zero
 F.push(vec(zeros(nx),basis(k,0),1n,1n)); // kernel spacelike after perturb
 let dual0=f=>sub(normQ(f.slice(0,nx)),mul(Q(4n),mul(f[3],f[4])));
 for(let f of F)if(f.slice(nx,3).every(z=>cmp(z,zero)===0)&&cmp(dual0(f),zero)<0)st.originalTimelikeQueries++;
 for(let b of [8,24,64]){let t=Q(1n,1n<<BigInt(b)),eps=sq(sq(t)),lam=sq(t),Rn=[],Fn=[];
 for(let r of R){let x=r.slice(0,nx),z=r.slice(nx,3),u=r[3],v=r[4];
 ok(cmp(sub(normQ(x),mul(u,v)),zero)===0,"original degenerate null");
 if(cmp(u,zero)===0&&cmp(v,zero)===0){st.kernelOnlyRows++;u=lam;v=mul(lam,normQ(z))}
 else if(cmp(u,zero)!==0){
   if(cmp(v,zero)===0&&cmp(normQ(z),zero)===0){z=z.slice();z[0]=t}
   v=add(v,div(mul(eps,normQ(z)),u))
 }else u=add(u,div(mul(eps,normQ(z)),v));
 ok(cmp(v,zero)!==0,"usable standard affine chart");
 ok(cmp(sub(add(normQ(x),mul(eps,normQ(z))),mul(u,v)),zero)===0,"exact perturbed Lorentz null");st.perturbedNullChecks++;
 let Z=[...x,...z.map(a=>mul(lam,a))],p=Z.map(a=>div(a,v));ok(cmp(normQ(p),div(u,v))===0,"true sphere row point from projective null");st.actualNullRowPerturbations++;
 if(cmp(v,zero)<0)st.negativeProjectiveRowScales++;
 Rn.push({r:[...x,...z,u,v],p,v});
 }
 for(let f of F){let fx=f.slice(0,nx),fz=f.slice(nx,3),fu=f[3],fv=f[4];
 if(fz.every(x=>cmp(x,zero)===0)){fz=fz.slice();fz[0]=t}
 if(cmp(fu,zero)===0)fu=t;
 let l=[...fx,...fz.map(a=>div(a,lam))],qstar=sub(normQ(l),mul(Q(4n),mul(fu,fv)));ok(cmp(qstar,zero)>0,"actual dual spacelike");st.querySpacelikeChecks++;
 let c=l.map(a=>neg(div(a,mul(two,fu)))),r2=sub(normQ(c),div(fv,fu));ok(cmp(r2,zero)>0&&cmp(r2,div(qstar,mul(Q(4n),sq(fu))))===0,"positive ordinary sphere radius");st.positiveActualRadiusChecks++;
 Fn.push({f:[...fx,...fz,fu,fv],fu,c,r2})
 }
 for(let i=0;i<R.length;i++)for(let j=0;j<F.length;j++){let original=dotQ(R[i],F[j]),near=dotQ(Rn[i].r,Fn[j].f),power=sub(Fn[j].r2,normQ(vsub(Rn[i].p,Fn[j].c)));
 ok(cmp(near,neg(mul(power,mul(Rn[i].v,Fn[j].fu))))===0,"actual physical sphere power exact factorization");st.actualSpherePowerFactorizations++;
 ok(cmp(absQ(sub(near,original)),mul(Q(100n),t))<=0,"original finite numerical scores approximated");st.approxScoreErrorChecks++}
 }
}
console.log({complete:true,physical:st});
