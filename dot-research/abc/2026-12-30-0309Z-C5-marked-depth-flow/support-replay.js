
function markedTypes(K){
 let bank=new Map,stats={paths:0,choices:0},top={u:Array(K).fill(1),g:Array(K).fill(0),m:Array(K).fill(0),path:'D'.repeat(K)+'U'.repeat(K),marks:[]};bank.set(top.u.concat(top.g,top.m).join(','),top);
 function add(path){
  stats.paths++;if(path===top.path)return;let dep=K,states=[K],u=Array(K).fill(0),g=Array(K).fill(0),rk=[],ds=[-1],us=[-1];
  for(let j=0;j<path.length;j++){let z=path[j],before=dep;dep+=z==='D'?-1:1;rk.push(Math.max(dep,before));states.push(dep);if(z==='D'){ds.push(j);if(dep<K)u[dep]++;if(j&&path[j-1]==='U'&&dep<K)g[dep]++;}else us.push(j);}
  let low=states.map((v,i)=>v<K?i:-1).filter(i=>i>=0),opts=[];
  for(let d of ds)for(let v of us){if(!low.every(k=>(d>=k)||(v>=0&&v<k)))continue;let m=Array(K).fill(0);for(let j of [d,v])if(j>=0&&rk[j]<=K)m[rk[j]-1]++;stats.choices++;opts.push({u,g,m,path,marks:[d,v].filter(x=>x>=0)});}
  for(let x of opts)if(!opts.some(y=>y.m.every((v,i)=>v<=x.m[i])&&y.m.some((v,i)=>v<x.m[i])))bank.set(x.u.concat(x.g,x.m).join(','),x)
 }
 function rec(d,u,p){if(!d&&!u){add(p);return;}if(d)rec(d-1,u,p+'D');if(u)rec(d,u-1,p+'U');}
 rec(K,K,'');return {P:[...bank.values()],stats};
}

const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},Z=R(0),O=R(1),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,C=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v>0n?1:v<0n?-1:0},A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),fmt=a=>a[0]+'/'+a[1],q=n=>Array.isArray(n)?n:typeof n==='string'&&n.includes('/')?R(...n.split('/')):R(n);
function dot(a,b){let z=Z;for(let i=0;i<a.length;i++)if(sg(a[i])&&sg(b[i]))z=A(z,M(a[i],b[i]));return z}
function inverse(X){let n=X.length,T=X.map((r,i)=>r.slice().concat(Array.from({length:n},(_,j)=>i===j?O:Z)));for(let k=0;k<n;k++){let p=k;while(p<n&&!sg(T[p][k]))p++;if(p===n)throw Error('singular');if(p!==k)[T[p],T[k]]=[T[k],T[p]];let d=T[k][k];for(let j=0;j<2*n;j++)T[k][j]=D(T[k][j],d);for(let i=0;i<n;i++)if(i!==k&&sg(T[i][k])){let a=T[i][k];for(let j=0;j<2*n;j++)T[i][j]=S(T[i][j],M(a,T[k][j]));}}return T.map(r=>r.slice(n));}
function support(K,P,obj){
 let w=obj.map(q),L=1+2*(K-1),cols=P.map(t=>[O,...t.g.slice(1).map((v,j)=>R(v-t.u[j])),...t.m.slice(1).map(v=>R(v-2*t.u[0]))]),cost=P.map(t=>dot(t.u.map(n=>R(n)),w));
 let b=Array.from({length:L},(_,j)=>j?Z:O);for(let j=1;j<L;j++){cols.push(Array.from({length:L},(_,i)=>i===j?O:Z));cost.push(Z)}
 let B=[0,...Array.from({length:L-1},(_,j)=>P.length+j)],iters=0,inv,z,y;
 while(true){
  iters++;if(iters>10000)throw Error('too many iterations');
  inv=inverse(Array.from({length:L},(_,i)=>B.map(j=>cols[j][i])));z=inv.map(r=>dot(r,b));if(z.some(x=>sg(x)<0))throw Error('infeasible basis');
  let cb=B.map(j=>cost[j]);y=Array.from({length:L},(_,i)=>dot(cb,inv.map(r=>r[i])));let enter=-1;
  for(let j=0;j<cols.length;j++)if(!B.includes(j)&&sg(S(cost[j],dot(y,cols[j])))>0){enter=j;break;}
  if(enter<0)break;
  let d=inv.map(r=>dot(r,cols[enter])),l=-1,r0=null;
  for(let i=0;i<L;i++)if(sg(d[i])>0){let ratio=D(z[i],d[i]);if(l<0||C(ratio,r0)<0||C(ratio,r0)===0&&B[i]<B[l]){l=i;r0=ratio;}}
  if(l<0)throw Error('unbounded');B[l]=enter;
 }
 let primal=B.map((j,i)=>({j,w:z[i]})).filter(e=>e.j<P.length&&sg(e.w)>0),v=Array.from({length:K},(_,i)=>primal.reduce((s,e)=>A(s,M(e.w,R(P[e.j].u[i]))),Z)),value=dot(v,w);
 if(C(value,y[0])!==0||y.slice(1).some(t=>sg(t)<0))throw Error('bad dual');if(cols.some((c,j)=>C(dot(y,c),cost[j])<0))throw Error('dual infeasible');
 return {K,types:P.length,iters,value:fmt(value),v:v.map(fmt),primal:primal.map(e=>({j:e.j,w:fmt(e.w),...P[e.j]})),dual:y.map(fmt)};
}
function dualDP(K,obj,dual){
 let w=obj.map(q),y=dual.map(q),al=Array(K+1).fill(Z),be=Array(K+1).fill(Z);for(let j=2;j<=K;j++){al[j]=y[j-1];be[j]=y[K+j-2];}
 let memo=new Map;
 function solve(d,u,pending,used,prevU){
  let depth=d+u,key=[d,u,pending,used,prevU].join(',');if(memo.has(key))return memo.get(key);
  if(depth===0||(depth<K&&!pending&&!used)||(!d&&u===K&&pending)){let r={count:0n,best:null};memo.set(key,r);return r;}
  if(!d&&u===K){let r={count:1n,best:Z,steps:''};memo.set(key,r);return r;}
  let count=0n,best=null,steps='';
  function add(type,mark,nd,nu,np,nv,pr){let t=solve(nd,nu,np,nv,pr);if(!t.count)return;count+=t.count;let cost=Z,ndep=nd+nu,r=Math.max(depth,ndep);
   if(type==='D'&&ndep<K){let j=ndep+1;cost=w[j-1];if(j<K)cost=A(cost,al[j+1]);if(prevU)cost=S(cost,al[j]);}
   if(mark&&r<=K)cost=S(cost,be[r]);
   let z=A(cost,t.best);if(best===null||C(z,best)>0){best=z;steps=(mark?type.toLowerCase():type)+t.steps;}
  }
  if(d){add('D',false,d-1,u,pending,used,0);if(pending)add('D',true,d-1,u,0,used,0);}
  if(u<K){add('U',false,d,u+1,pending,used,1);if(!used)add('U',true,d,u+1,pending,1,1);}
  let z={count,best,steps};memo.set(key,z);return z;
 }
 let a=solve(K,0,0,0,0),b=solve(K,0,1,0,0),t=w.reduce((s,x)=>A(s,x),Z);for(let j=2;j<=K;j++)t=A(t,A(al[j],M(R(2),be[j])));
 let best=t,steps='top1';for(let o of [a,b])if(o.count&&C(o.best,best)>0){best=o.best;steps=o.steps;}
 if(C(best,y[0])>0)throw Error('DAG dual violation');
 return {K,states:memo.size,markedPathChoices:String(a.count+b.count),best:fmt(best),dualBound:fmt(y[0]),steps};
}

let individual=[],fixed=[],certs=[];for(let K=2;K<=7;K++){let {P,stats}=markedTypes(K),obj=Array.from({length:K},(_,i)=>+(i===K-1)),ans=support(K,P,obj),cert=dualDP(K,obj,ans.dual);if(BigInt(cert.markedPathChoices)!==BigInt(stats.choices))throw Error('DAG count mismatch');if(cert.best!==ans.value)throw Error('DAG bound mismatch');individual.push(ans);certs.push({...cert,obj});}
let K=6,{P}=markedTypes(K),profiles=[["1/2","3/2",1,1,1,1],["1/2","1/2",1,2,1,1],["1/3",1,"5/3",1,1,1],["1/4","3/4","3/4","5/4",2,1],["2/5","4/5","9/5",1,1,1]];for(let a of profiles){let obj=a.slice().reverse(),ans=support(K,P,obj),cert=dualDP(K,obj,ans.dual);if(cert.best!==ans.value)throw Error('weighted DAG bound mismatch');fixed.push({a,...ans});certs.push({...cert,obj});}
console.log(JSON.stringify({individual,fixed,certs},null,2));
