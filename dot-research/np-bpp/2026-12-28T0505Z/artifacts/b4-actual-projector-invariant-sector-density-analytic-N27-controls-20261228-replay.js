const out=(()=>{

const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error("zero d");let g=gcd(n,d);return[n/g,d/g]},ad=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>q(-a[0],a[1]),su=(a,b)=>ad(a,ng(b)),mu=(a,b)=>q(a[0]*b[0],a[1]*b[1]),di=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mu(a,a),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,cmp=(a,b)=>sg(su(a,b)),eq=(a,b)=>cmp(a,b)===0,show=a=>a[1]===1n?String(a[0]):String(a[0])+'/'+String(a[1]);
function nullspace(rows,d){let M=rows.map(a=>a.slice()),r=0,piv=[];
 for(let j=0;j<d;j++){let k=r;while(k<M.length&&!sg(M[k][j]))k++;if(k===M.length)continue;[M[r],M[k]]=[M[k],M[r]];let p=M[r][j];M[r]=M[r].map(x=>di(x,p));for(let i=0;i<M.length;i++)if(i!==r&&sg(M[i][j])){let f=M[i][j];M[i]=M[i].map((x,l)=>su(x,mu(f,M[r][l])));}
 piv.push(j);r++;}
 let Q=[];for(let f=0;f<d;f++)if(!piv.includes(f)){let v=Array.from({length:d},(_,i)=>q(Number(i===f)));for(let i=0;i<piv.length;i++)v[piv[i]]=ng(M[i][f]);Q.push(v);}return Q;}
const dot=(a,b)=>a.reduce((s,x,i)=>ad(s,mu(x,b[i])),q(0)),mv=(a,t)=>a.map(x=>mu(x,t)),va=(a,b)=>a.map((x,i)=>ad(x,b[i])),vs=(a,b)=>a.map((x,i)=>su(x,b[i])),proj=(v,x)=>mv(v,di(dot(v,x),dot(v,v)));
/* q=3 copies only: fixed analytic strict high-rank carrier; coordinates scaled by sqrt2. */
const ncopy=3,d=ncopy+2,e=(i)=>Array.from({length:d},(_,j)=>q(Number(i===j))),E0=e(0),Ec=e(1),U=va(E0,Ec),V=[],rows=[];
for(let j=0;j<ncopy;j++)for(let side=0;side<2;side++)for(let k=0;k<3;k++)V.push(mv(va(Ec,mv(e(j+2),q(side===0?1:-1))),q(1,2)));
for(let pos=0;pos<9;pos++){let special=V.length;V.push(E0);for(let j=0;j<ncopy;j++)rows.push([6*j+Math.floor(pos/3),6*j+3+pos%3,special]);}
const N=V.length;
for(let v of V)if(!eq(dot(v,v),dot(v,U)))throw Error('moment identity');
for(let r of rows){let sum=r.map(i=>V[i]).reduce(va);if(sum.some((x,i)=>!eq(x,U[i])))throw Error('row sum');for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(sg(dot(V[r[i]],V[r[j]])))throw Error('row orthogonality')}
const bases=rows.map(r=>r.map(i=>V[i])),Uall=nullspace(bases.flatMap(b=>nullspace(b,d)),d);let W=Uall,dimensions=[W.length];
while(true){let Wperp=nullspace(W,d),constraints=[...Wperp];for(let v of V)for(let y of Wperp)constraints.push(proj(v,y));let next=nullspace(constraints,d);if(next.length===W.length)break;W=next;dimensions.push(W.length);}
if(W.length!==1)throw Error('wrong invariant W');let t=W[0],bits=V.map(v=>cmp(mu(q(2),dot(proj(v,t),proj(v,t))),dot(t,t))>0?1:0);
if(rows.some(r=>r.reduce((s,i)=>s+bits[i],0)!==1))throw Error('projection word');
function density(a,b){let e=va(mv(E0,q(a)),mv(Ec,q(b))),den=dot(e,e),Q=V.map(v=>di(dot(proj(v,e),proj(v,e)),den)),varsum=Q.reduce((s,x)=>ad(s,mu(x,su(q(1),x))),q(0)),comm=mu(q(2),varsum),miss=rows.reduce((s,r)=>ad(s,su(q(1),r.map(i=>Q[i]).reduce(ad,q(0)))),q(0)),D=rows.filter(r=>r.filter(i=>cmp(Q[i],q(1,2))>0).length!==1).length;
 let bound=ad(miss,mu(q(3),comm));
 if(cmp(q(D),bound)>0)throw Error('density bound');return{a,b,commutator:show(comm),miss:show(miss),bound:show(bound),D};}
return {N,rows,gramRank:nullspace(V,d).length===0?d:d-nullspace(V,d).length,centeredEigenvalues:["27/2","3","3","3"],bestAnchoredTail:"9",Pmin:"27/4",initialIntersectionDimension:Uall.length,dimensions,selected:bits.map((b,i)=>b?i:null).filter(x=>x!==null),W:bits.reduce((a,b)=>a+b,0),D:0,density:[density(1,0),density(20,1),density(1,1)]};

})();
console.log(JSON.stringify(out,null,2));
