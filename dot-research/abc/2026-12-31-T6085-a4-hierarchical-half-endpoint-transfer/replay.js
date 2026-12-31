console.log(JSON.stringify((()=>{
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>[-a[0],a[1]],su=(a,b)=>ad(a,ng(b)),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,sq=a=>mu(a,a),sum=A=>A.reduce(ad,R(0)),dot=(a,b)=>sum(a.map((v,i)=>mu(v,b[i]))),vs=(a,b)=>a.map((v,i)=>su(v,b[i])),va=(a,b)=>a.map((v,i)=>ad(v,b[i])),sc=(a,v)=>v.map(x=>mu(a,x)),det=(a,b)=>su(mu(a[0],b[1]),mu(a[1],b[0])),solve=(u,v,a,b)=>{let d=det(u,v);A(cp(d,R(0))!==0);return [dv(su(mu(a,v[1]),mu(u[1],b)),d),dv(su(mu(u[0],b),mu(a,v[0])),d)]},qj=a=>a.map(String);
const P=[[-4,0],[4,0],[0,-1],[0,8]].map(p=>p.map(x=>R(x))),Z=P.map(p=>dot(p,p)),T=[[1,-4],[-8,0],[2,1],[0,1]].map(p=>p.map(x=>R(x))),K=[0,0,7,8].map(x=>R(x));
const C={"0,1":[R(0),R(0)],"0,2":[R(-2),R(-1,2)],"1,2":[R(2),R(-1,2)],"2,3":[R(0),R(7,2)],"1,3":[R(2),R(4)],"0,3":[R(-2),R(4)]},assigned={"0,2":0,"1,2":2,"2,3":2,"1,3":3,"0,3":3};
let stats={asserts:0,macroPairs:0,physicalPairs:0,comparisons:0,specialPairs:0,specialRootChecks:0,ordinaryTangent:0,sameGroup:0,paidChecks:0,sourceHalf:0};const A=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")};
for(let [key,c] of Object.entries(C)){let [i,j]=key.split(",").map(Number),g=sc(R(2),c),b=su(Z[i],dot(g,P[i]));A(cp(su(Z[j],ad(dot(g,P[j]),b)),R(0))===0);for(let l=0;l<4;l++)if(l!==i&&l!==j){let v=su(Z[l],ad(dot(g,P[l]),b));A(key==="0,1"&&l===2?cp(v,R(0))<0:cp(v,R(0))>0);stats.paidChecks++}if(key==="0,1"){A(cp(dot(g,T[0]),K[0])===0&&cp(dot(g,T[1]),K[1])===0);A(cp(det(T[0],vs(P[0],P[1])),R(0))!==0)}else{let k=assigned[key];A(cp(dot(g,T[k]),K[k])===0);A(cp(det(T[k],vs(P[i],P[j])),R(0))!==0)}stats.macroPairs++}
// For all centers on x=0 through A and B, C and D cannot both lie strictly outside:
// residual at C is -15+2 y, at D is 48-16 y.
A(cp(R(15,2),R(3))>0);
let banks=[];
for(let m of [2,4,8,16,24]){let eta=R(1,1000000),Q=[];for(let i=0;i<4;i++)for(let k=0;k<m;k++){let t=i===0?mu(R(2*k-m+1),eta):i===1?mu(R(-k-1),sq(eta)):mu(R(k),eta),p=va(P[i],sc(t,T[i])),z=ad(ad(Z[i],mu(K[i],t)),sq(t));Q.push({i,k,t,p,z})}
let max=0,ms=0,hs={},records=[];
for(let a=0;a<Q.length;a++)for(let b=a+1;b<Q.length;b++){let u=Q[a],v=Q[b],key=u.i+","+v.i,g,off,paid,typ;
if(u.i===v.i){g=sc(R(2),P[u.i]);let h=su(u.z,dot(g,u.p)),j=su(v.z,dot(g,v.p));off=cp(h,j)>0?h:j;paid=new Set([u.i]);typ="same";stats.sameGroup++}
else if(key==="0,1"){
let s=u.t,t=v.t,C0=su(sq(t),mu(R(2),t));A(cp(C0,R(0))>0&&cp(s,R(0))!==0);
g=solve(T[1],T[0],ad(K[1],mu(R(2),t)),ad(ad(K[0],s),dv(C0,s)));off=su(v.z,dot(g,v.p));A(cp(su(u.z,ad(dot(g,u.p),off)),R(0))===0);paid=new Set([0,1,2]);typ="special";stats.specialPairs++;
for(let w of Q)if(w.i===0){let r=su(w.z,ad(dot(g,w.p),off)),f=mu(su(w.t,s),su(w.t,dv(C0,s)));A(cp(r,f)===0);if(cp(r,R(0))<=0)A(cp(w.t,R(0))===cp(s,R(0)));stats.specialRootChecks++}
for(let w of Q)if(w.i===1)A(cp(su(w.z,ad(dot(g,w.p),off)),sq(su(w.t,t)))===0)
}else{let i=assigned[key],p=u.i===i?u:v,q=u.i===i?v:u;g=solve(T[i],vs(q.p,p.p),ad(K[i],mu(R(2),p.t)),su(q.z,p.z));off=su(p.z,dot(g,p.p));typ="tangent";paid=new Set([u.i,v.i]);stats.ordinaryTangent++;for(let w of Q)if(w.i===i)A(cp(su(w.z,ad(dot(g,w.p),off)),sq(su(w.t,p.t)))===0)}
let count=[0,0,0,0];for(let w of Q){let inCap=cp(w.z,ad(dot(g,w.p),off))<=0;stats.comparisons++;if(inCap){A(paid.has(w.i),"paid outsider");count[w.i]++}}
A(cp(u.z,ad(dot(g,u.p),off))<=0&&cp(v.z,ad(dot(g,v.p),off))<=0);
if(typ==="special"){A(count[0]<=m/2&&count[1]===1&&count[3]===0);stats.sourceHalf++;ms=Math.max(ms,count.reduce((s,x)=>s+x,0))}
if(typ==="tangent")A(count[assigned[key]]===1);
let c=count.reduce((a,b)=>a+b,0);A(c<=3*m/2+1);max=Math.max(max,c);hs[c]=(hs[c]||0)+1;stats.physicalPairs++;
if(typ==="special"&&u.k===0&&v.k===m-1)records.push({source:u.k,target:v.k,g:g.map(qj),off:qj(off),count})
}
banks.push({m,N:4*m,maxCap:max,maxSpecial:ms,hist:hs,records})}
return {stats,banks,macro:P.map(p=>p.map(qj)),directions:T.map(p=>p.map(qj)),kappa:K.map(qj)};
})(),null,2));