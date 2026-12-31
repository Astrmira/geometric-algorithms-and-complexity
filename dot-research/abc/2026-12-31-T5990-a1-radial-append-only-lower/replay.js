console.log(JSON.stringify((()=>{
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>[-a[0],a[1]],sub=(a,b)=>add(a,ng(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,sq=a=>mul(a,a),sum=L=>L.reduce(add,R(0)),dot=(u,v)=>sum(u.map((x,k)=>mul(x,v[k]))),vsub=(u,v)=>u.map((x,k)=>sub(x,v[k])),vadd=(u,v)=>u.map((x,k)=>add(x,v[k])),scale=(a,v)=>v.map(x=>mul(a,x)),det=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0]));
let stats={asserts:0,banks:0,labels:0,badChecks:0,sinkChecks:0,distinctRadius:0,sameLayer:0,earlierLayer:0,unperturbedMargins:0,smallRowChecks:0,smallRowSelected:0};const A=(x,s)=>{stats.asserts++;if(!x)throw Error(s||"assert")};
function stereo(v){let s=dot(v,v),d=add(R(1),s);return [div(sub(R(1),s),d),...v.map(x=>div(mul(R(2),x),d))]}
function grid(n,m){let out=[[]];for(let j=0;j<m;j++)out=out.flatMap(a=>Array.from({length:n+1},(_,i)=>a.concat([i])));return out}
let banks=[];
function run(d,L){let b={...stats},eps=R(1,L*L),beta=sub(R(1),eps),alpha=sub(R(1),sq(beta)),m=d-2,ns=m?Math.floor(L/(8*m)):0,base=grid(ns,m),nl=Math.floor(L*L/32),P=[],Q=[],U=[],rads=[],layer=[],N=(nl+1)*base.length,a=add(R(1,2),eps);
for(let j=0;j<=nl;j++){let [c,s]=stereo([R(8*j,L*L)]);let tau=[ng(s),c,...Array.from({length:m},()=>R(0))];for(let z of base){let [v,...rest]=stereo(z.map(k=>R(2*k,L))),u=[mul(v,c),mul(v,s),...rest];A(cmp(dot(u,u),R(1))===0&&cmp(dot(u,tau),R(0))===0&&cmp(dot(tau,tau),R(1))===0);let q=vadd(scale(a,u),scale(R(1,2),tau)),r=add(R(1),R(P.length,1000*N*L*L));A(cmp(dot(q,q),R(1))<0);if(rads.length){A(cmp(r,rads.at(-1))>0);stats.distinctRadius++}A(cmp(sub(dot(vsub(q,u),vsub(q,u)),mul(sq(beta),dot(q,q))),ng(mul(R(23,32),eps)))<=0);stats.unperturbedMargins++;
U.push(u);P.push(scale(r,u));Q.push(q);rads.push(r);layer.push(j)}}
A(P.length===N);for(let j=0;j<N;j++){let q=Q[j],p=P[j],qq=dot(q,q),bad=sub(dot(vsub(q,p),vsub(q,p)),mul(sq(beta),qq));A(cmp(bad,R(0))<0);stats.badChecks++;for(let i=0;i<j;i++){
 let v=sub(R(1),mul(R(2),dot(q,U[i])));A(cmp(v,mul(R(2),eps))>=0,"unperturbed strict sink margin");
 let cl=sub(dot(P[i],P[i]),mul(R(2),dot(q,P[i])));A(cmp(cl,R(0))>0,"perturbed strict sink");stats.sinkChecks++;if(layer[i]===layer[j])stats.sameLayer++;else stats.earlierLayer++;
 }}
let small=null;if(d===2){let step=Math.max(1,Math.floor(L/16)),ids=[];for(let j=0;j<N;j+=step)ids.push(j);if(ids.at(-1)!==N-1)ids.push(N-1);let V=P.map(p=>scale(div(R(1),dot(p,p)),p)),b0=div(add(R(1),beta),R(2));let k=0;
for(let j=0;j<N;j++){while(k+1<ids.length-1&&j>ids[k+1])k++;let x=V[ids[k]],y=V[ids[Math.min(k+1,ids.length-1)]],w=scale(b0,V[j]),dd=det(x,y);if(!cmp(dd,R(0))){A(cmp(det(w,x),R(0))===0);A(cmp(dot(w,w),dot(x,x))<=0)}else{let l=div(det(w,y),dd),r=div(det(x,w),dd);A(cmp(l,R(0))>=0&&cmp(r,R(0))>=0&&cmp(add(l,r),R(1))<=0,"scaled inversion not inside selected chord triangle")}
stats.smallRowChecks++}
small={step,selected:ids.length,ids};stats.smallRowSelected+=ids.length}
stats.banks++;stats.labels+=N;banks.push({d,L,N,longitudinal:nl+1,transverse:base.length,epsilon:eps.map(String),small,counts:Object.fromEntries(Object.keys(stats).map(k=>[k,stats[k]-b[k]]))})}
for(let L of [8,16,32,64,96,128])run(2,L);
for(let L of [8,12,16,24,32])run(3,L);
for(let L of [8,16,24,32])run(4,L);
for(let L of [8,16,24,32])run(5,L);
return {stats,banks};
})(),null,2));