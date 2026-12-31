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

const sumQ=a=>a.reduce((s,x)=>add(s,x),zero),dotQ=(a,b)=>sumQ(a.map((x,i)=>mul(x,b[i]))),normQ=a=>dotQ(a,a);
const vsub=(a,b)=>a.map((x,i)=>sub(x,b[i]));const absQ=a=>a[0]<0n?neg(a):a;
const rho=[Q(1n,2n),Q(3n)],Del=sub(rho[1],rho[0]);let rows=[],queries=[];
for(let asp=0;asp<2;asp++)for(let x=-2n;x<=2n;x++)for(let y=-1n;y<=1n;y++){
 let B=Q(2n+abs(x)+abs(y),2n),A0=mul(rho[asp],B),X=mul(Q(-2n*x),A0),Y=mul(Q(-2n*y),B);
 let threshold=(x+y)%2n===0n?A0:add(A0,B);let C=sub(add(mul(A0,Q(x*x)),mul(B,Q(y*y))),threshold);
 rows.push({asp,A:A0,B,X,Y,C,closed:(x-y)%2n===0n,x,y,threshold})
}
for(let s=-3n;s<=3n;s++)for(let t=-2n;t<=2n;t++)queries.push([Q(s),Q(t)]);
function esc(r,s,t){return sumQ([mul(r.A,sq(s)),mul(r.X,s),mul(r.B,sq(t)),mul(r.Y,t),r.C])}
function mapRow(r,C,lam){let eps=sq(lam),S=sumQ([sq(r.X),sq(r.Y),sq(C)]);ok(cmp(S,zero)>0,"nondegenerate original ellipse coefficients");
 let g=mul(Del,r.B),z=div(mul(eps,S),g),u=r.asp===0?z:g,v=r.asp===0?neg(g):neg(z);
 let Z5=neg(v);ok(cmp(Z5,zero)>0,"positive projective denominator");ok(cmp(add(mul(u,v),mul(eps,S)),zero)===0,"true sphere lift quadric");
 let Ap=div(sub(mul(rho[1],u),mul(rho[0],v)),Del),Bp=div(sub(u,v),Del);
 let p=[r.X,r.Y,C].map(f=>div(mul(lam,f),Z5));ok(cmp(normQ(p),div(u,Z5))===0,"actual physical point lift");
 return {A:Ap,B:Bp,X:r.X,Y:r.Y,C,p,Z5}
}
function mapQuery(q,lam){let eps=sq(lam),s=add(q[0],eps),t=q[1],a=div(add(mul(rho[1],sq(s)),sq(t)),Del),b=div(add(mul(rho[0],sq(s)),sq(t)),Del);
 ok(cmp(a,zero)>0,"nonzero norm coefficient after rational tiny shift");let c=[s,t,one].map(f=>neg(div(f,mul(two,mul(a,lam))))),r2=sub(normQ(c),div(b,a));ok(cmp(r2,zero)>0,"positive real sphere radius");
 return {s,t,a,b,c,r2}
}
let st={rows:rows.length,queries:queries.length,actualBoundaryScores:0,openBoundaries:0,closedBoundaries:0,approxSpherePowerIdentities:0,actualStrictSignRealizations:0,signSpherePowerIdentities:0,errorToEpsBounds:0,positiveSphereRadii:0,actualOriginQueries:0,allRational:true};
for(let r of rows)for(let [s,t] of queries)if(cmp(esc(r,s,t),zero)===0){st.actualBoundaryScores++;if(r.closed)st.closedBoundaries++;else st.openBoundaries++}
for(let b of [20,40,80]){let lam=Q(1n,1n<<BigInt(b)),eps=sq(lam),delta=Q(1n,1n<<20n),qnew=queries.map(q=>mapQuery(q,lam));
 st.positiveSphereRadii+=qnew.length;st.actualOriginQueries+=qnew.filter(z=>cmp(z.s,eps)===0&&cmp(z.t,zero)===0).length;
 for(let row of rows){let Cshift=add(row.C,row.closed?neg(delta):delta),ra=mapRow(row,row.C,lam),rs=mapRow(row,Cshift,lam);
 for(let i=0;i<queries.length;i++){
 let q=qnew[i],orig=esc(row,...queries[i]);
 // Direct actual true sphere power, not inferred from factorization.
 let Pa=sub(q.r2,normQ(vsub(ra.p,q.c))),Ps=sub(q.r2,normQ(vsub(rs.p,q.c)));
 let ea=neg(mul(Pa,mul(q.a,ra.Z5))),es=neg(mul(Ps,mul(q.a,rs.Z5)));
 ok(cmp(ea,esc(ra,q.s,q.t))===0&&cmp(es,esc(rs,q.s,q.t))===0,"actual direct sphere power factorization");st.approxSpherePowerIdentities++;st.signSpherePowerIdentities++;
 ok(cmp(absQ(sub(ea,orig)),mul(Q(1000000n),eps))<=0,"uniform approximation error O(eps) this fixed bank");st.errorToEpsBounds++;
 let truth=row.closed?cmp(orig,zero)<=0:cmp(orig,zero)<0;
 ok(cmp(Ps,zero)!==0&&(cmp(Ps,zero)>0)===truth,"all original ellipse signs incl boundary identical in actual strict balls");st.actualStrictSignRealizations++;
 }}
}
console.log({complete:true,physical:st});
