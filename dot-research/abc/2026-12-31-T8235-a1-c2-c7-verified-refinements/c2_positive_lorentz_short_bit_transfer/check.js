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


const innerG=(a,b)=>sub(dotQ(a.slice(0,3),b.slice(0,3)),div(add(mul(a[3],b[4]),mul(a[4],b[3])),two));
function ceilLogDen(a){return a[1].toString(2).length-1}
function roundDyadic(a,bits){let N=1n<<BigInt(bits),sg=a[0]<0n?-1n:1n,n=abs(a[0])*N,q=n/a[1],r=n%a[1];if(2n*r>=a[1])q++;return Q(sg*q,N)}
let rt={actualRoundedPairs:0,strictPredicatesPreserved:0,positiveRoundedRadii:0,maxRoundedCoordinateBits:0,stereoAvoidedRays:0,stereoStrictEvaluations:0};
let st={degenerateBanks:0,nondegenerateBanks:0,limitFutureNullRows:0,perturbedPositiveInfinity:0,queryDualBeforeChangeNegative:0,nullDualZeroInfinity:0,positiveRowScaleChecks:0,positiveQueryScaleChecks:0,positiveTrueRadiusChecks:0,actualSpherePowers:0,approxOriginalScores:0,strictSignChecks:0};
function actualPair(p,c,r2,rs,qs,score,original,t){ok(cmp(rs,zero)>0&&cmp(qs,zero)>0,"positive scales");let F=sub(r2,normQ(vsub(p,c)));
 ok(cmp(score,neg(mul(F,mul(rs,qs))))===0,"positive scaled true ball power");st.actualSpherePowers++;st.positiveRowScaleChecks++;st.positiveQueryScaleChecks++;
 ok(cmp(absQ(sub(score,original)),mul(Q(100n),t))<=0,"approximates original");st.approxOriginalScores++;
 if(cmp(original,zero)!==0){ok(cmp(score,zero)===cmp(original,zero)&&(cmp(F,zero)>0)===(cmp(original,zero)<0),"preserves strict signs with uniform reversal");st.strictSignChecks++}
 let b=ceilLogDen(t),prec=64*b+256,pr=p.map(a=>roundDyadic(a,prec)),cr=c.map(a=>roundDyadic(a,prec)),rr=roundDyadic(r2,prec),Fr=sub(rr,normQ(vsub(pr,cr)));
 ok(cmp(rr,zero)>0,"positive actual rounded radius");rt.positiveRoundedRadii++;
 if(cmp(original,zero)!==0){ok((cmp(Fr,zero)>0)===(cmp(original,zero)<0)&&cmp(Fr,zero)!==0,"same strict physical incidence after short dyadic rounding");rt.strictPredicatesPreserved++}
 for(let a of [...pr,...cr,rr]){let bits=Math.max(abs(a[0]).toString(2).length,a[1].toString(2).length);rt.maxRoundedCoordinateBits=Math.max(rt.maxRoundedCoordinateBits,bits);ok(bits<128*b+1024,"uniform O(b) rounding height")}
 rt.actualRoundedPairs++;
}
for(let pp=1;pp<=3;pp++){let nx=pp-1,k=4-pp,zeros=n=>Array(n).fill(0n),basis=(n,j)=>Array.from({length:n},(_,i)=>i===j?1n:0n),vec=(x,z,u,v)=>[...x,...z,u,v].map(a=>Q(a));
 let R=[],F=[];for(let j=0;j<k;j++)R.push(vec(zeros(nx),basis(k,j),0n,0n));R.push(vec(zeros(nx),zeros(k),1n,0n),vec(zeros(nx),zeros(k),0n,1n));for(let j=0;j<nx;j++)R.push(vec(basis(nx,j),zeros(k),1n,1n));
 for(let j=0;j<5;j++)F.push(basis(5,j).map(a=>Q(a)));F.push(vec(zeros(nx),zeros(k),1n,1n));F.push(vec(zeros(nx),basis(k,0),1n,1n));
 ok(rank(R.map(r=>r.map(x=>x[0])))===5&&rank(F.map(r=>r.map(x=>x[0])))===5,"full rank original positive scaling bank");
 // pure kernel original infinity e_z0, all covector evaluations nonnegative
 let a0=vec(zeros(nx),basis(k,0),0n,0n);ok(F.every(f=>cmp(dotQ(f,a0),zero)>=0),"original weak positive infinity");
 st.degenerateBanks++;
 for(let bits of [8,24,64]){let t=Q(1n,1n<<BigInt(bits)),lam=sq(t),eps=sq(lam);
 // future null chart infinity after exact kernel regularization: u=2lam,v=lam/2
 let a=[...zeros(nx).map(x=>Q(x)),...basis(k,0).map(x=>mul(Q(x),lam)),mul(two,lam),div(lam,two)];
 ok(cmp(innerG(a,a),zero)===0&&cmp(a[3],zero)>0&&cmp(a[4],zero)>0,"future null infinity");st.perturbedPositiveInfinity++;
 let RN=[],FN=[];
 for(let r of R){let x=r.slice(0,nx),z=r.slice(nx,3),u=r[3],v=r[4];ok(cmp(sub(normQ(x),mul(u,v)),zero)===0&&cmp(u,zero)>=0&&cmp(v,zero)>=0,"future original");st.limitFutureNullRows++;
 if(cmp(u,zero)===0&&cmp(v,zero)===0){u=lam;v=mul(lam,normQ(z))}
 else if(cmp(u,zero)>0)v=add(v,div(mul(eps,normQ(z)),u));else u=add(u,div(mul(eps,normQ(z)),v));
 let Z=[...x,...z.map(q=>mul(lam,q)),u,v],V=neg(mul(two,innerG(Z,a)));ok(cmp(innerG(Z,Z),zero)===0&&cmp(V,zero)>0,"all rows actual positive affine chart");
 let U=div(v,a[4]),W=Z.slice(0,3).map((w,i)=>sub(w,mul(U,a[i]))),p=W.map(w=>div(w,V));
 ok(cmp(normQ(p),div(U,V))===0,"actual sphere point after rational infinity chart");RN.push({r:[...x,...z,u,v],p,V});
 }
 for(let f of F){let fx=f.slice(0,nx),fz=f.slice(nx,3),fu=f[3],fv=f[4];if(cmp(sub(normQ(fx),mul(Q(4n),mul(fu,fv))),zero)<0&&fz.every(z=>cmp(z,zero)===0))st.queryDualBeforeChangeNegative++;
 fz=fz.slice();fz[0]=add(fz[0],t);
 let L=[...fx,...fz.map(z=>div(z,lam)),fu,fv],LU=dotQ(L,a),LV=div(fu,a[4]),l=L.slice(0,3).map((z,i)=>add(z,div(mul(two,mul(fu,a[i])),a[4])));
 ok(cmp(LU,zero)>0,"strict positive query infinity eval");
 let c=l.map(z=>neg(div(z,mul(two,LU)))),r2=sub(normQ(c),div(LV,LU));ok(cmp(r2,zero)>0,"actual positive true radius");st.positiveTrueRadiusChecks++;FN.push({f:[...fx,...fz,fu,fv],c,r2,LU})
 }
 for(let i=0;i<R.length;i++)for(let j=0;j<F.length;j++)actualPair(RN[i].p,FN[j].c,FN[j].r2,RN[i].V,FN[j].LU,dotQ(RN[i].r,FN[j].f),dotQ(R[i],F[j]),t);
 }
}
// Nondegenerate case: future standard lifts, infinity e_u, null dual at zero
// infinity incl the "wrong" null sign f_v>0; tangent perturb exact.
let points=[[0n,0n,0n],[1n,0n,0n],[0n,1n,0n],[0n,0n,1n],[2n,0n,0n]],R=points.map(p=>[...p,norm(p),1n].map(x=>Q(x))),F=[];
for(let j=0;j<5;j++)F.push(Array.from({length:5},(_,i)=>Q(i===j?1n:0n)));F.push([zero,zero,zero,zero,zero]);
ok(rank(R.map(r=>r.map(x=>x[0])))===5&&rank(F.map(r=>r.map(x=>x[0])))===5,"nondegenerate full score rank");st.nondegenerateBanks++;
for(let bits of [8,24,64]){let t=Q(1n,1n<<BigInt(bits));for(let j=0;j<F.length;j++){let f=F[j],z=f.slice(),dual=sub(normQ(z.slice(0,3)),mul(Q(4n),mul(z[3],z[4])));ok(cmp(dual,zero)>=0&&cmp(z[3],zero)>=0,"original weak dual and infinity");
 if(j<3){z[3]=t}
 else if(j===3){z[4]=neg(t)}
 else if(j===4){st.nullDualZeroInfinity++;z[0]=t;z[3]=mul(Q(1n,8n),sq(t))}
 else {z[0]=t;z[3]=t}
 let c=z.slice(0,3).map(v=>neg(div(v,mul(two,z[3])))),r2=sub(normQ(c),div(z[4],z[3]));ok(cmp(r2,zero)>0&&cmp(z[3],zero)>0,"strict positive actual radius and query factor");st.positiveTrueRadiusChecks++;
 for(let i=0;i<R.length;i++)actualPair(points[i].map(x=>Q(x)),c,r2,one,z[3],dotQ(R[i],z),dotQ(R[i],f),t);
}}
// Short rational near-generic stereographic infinity: point of original tiny
// positive query margin, first 50 candidate rays forbidden, next valid.
for(let b of [16,64,128]){
 let gap=Q(1n,1n<<BigInt(b)),N=1n<<BigInt(3*b+16);
 function stereot(k){let t=Q(BigInt(k),N),D=add(one,sq(t));return [div(mul(two,t),D),zero,div(sub(sq(t),one),D)]}
 let forbid=new Set();for(let k=0;k<50;k++){let w=stereot(k);forbid.add(w.map(x=>x.join("/")).join(","))}
 let found=false;for(let k=0;k<=50;k++){let w=stereot(k),key=w.map(x=>x.join("/")).join(",");if(forbid.has(key)){rt.stereoAvoidedRays++;continue}
 ok(cmp(normQ(w),one)===0,"rational unit infinity");ok(cmp(add(gap,w[0]),zero)>0&&cmp(sub(gap,w[0]),zero)>0,"tiny positive covector margins stay strict");rt.stereoStrictEvaluations+=2;found=true;break}ok(found,"finite forbidden rays avoided")
}
console.log({complete:true,positiveSphereScores:st,shortRational:rt});
