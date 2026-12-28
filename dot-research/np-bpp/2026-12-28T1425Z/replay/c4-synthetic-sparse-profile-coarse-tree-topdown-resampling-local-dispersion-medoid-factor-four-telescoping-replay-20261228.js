'use strict';
// Pure top-down latent resampling/local profile dispersion/medoid factor4.
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rat(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const A=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),M=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),Div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),Sub=(x,y)=>A(x,[-y[0],y[1]]),Abs=x=>[abs(x[0]),x[1]],cmp=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0,zero=rat(0),sum=L=>L.reduce(A,zero),key=x=>x.join(',');
function tuples(M){let A=[[]];for(const m of M)A=A.flatMap(a=>m.map(x=>[...a,x]));return A}
const get=(M,k)=>M.get(k)||zero;
function add(M,k,v){const z=A(get(M,k),v);if(z[0])M.set(k,z);else M.delete(k)}
function dist(P,Q){return sum([...new Set([...P.keys(),...Q.keys()])].map(k=>Abs(Sub(get(P,k),get(Q,k)))))}
function tree(ids){if(ids.length===1)return{ids,i:ids[0]};const n=Math.floor(ids.length/2);return{ids,L:tree(ids.slice(0,n)),R:tree(ids.slice(n))}}
function test(p){
 const n=3,all=tuples(Array.from({length:n},()=>[0,1,2])),bank=[];for(const x of all){const j=x.reduce((s,v,i)=>s+v*3**i,0),w=(j*7+p*5)%11+1;if((j+p)%3||j===0)bank.push({x,w})}
 const total=bank.reduce((s,t)=>s+t.w,0),mu=new Map(bank.map(t=>[key(t.x),rat(t.w,total)])),root=tree([0,1,2]),nodes=[];function init(T){nodes.push(T);if(T.L){init(T.L);init(T.R)}}init(root);
 let med=0;
 for(const T of nodes){T.U=[0,1,2].filter(i=>!T.ids.includes(i));const rows=new Map,marg=new Map;
  for(const {x,w}of bank){const a=key(T.ids.map(i=>x[i])),u=key(T.U.map(i=>x[i]));if(!rows.has(a))rows.set(a,new Map);add(rows.get(a),u,rat(w,total));add(marg,a,rat(w,total))}
  T.rows=[...rows].map(([a,R])=>({a,w:marg.get(a),r:new Map([...R].map(([u,v])=>[u,Div(v,marg.get(a))]))}));
  function dispersion(q){const groups=new Map,masses=new Map;for(const r of T.rows){const z=q.get(r.a);if(!groups.has(z))groups.set(z,new Map);for(const [u,v]of r.r)add(groups.get(z),u,M(r.w,v));add(masses,z,r.w)}
   let d=zero;for(const r of T.rows){const z=q.get(r.a),mean=new Map([...groups.get(z)].map(([u,v])=>[u,Div(v,masses.get(z))]));d=A(d,M(r.w,dist(r.r,mean)))}return d}
  let qBest;if(T===root)qBest=new Map(T.rows.map(r=>[r.a,0]));else{
   let opt=null;for(let b=0;b<1<<T.rows.length;b++){const q=new Map(T.rows.map((r,i)=>[r.a,b>>i&1])),z=dispersion(q);if(!opt||cmp(z,opt)<0)opt=z}
   let best=null;for(const r of T.rows)for(const s of T.rows){const q=new Map;let cost=zero;for(const v of T.rows){const a=dist(v.r,r.r),b=dist(v.r,s.r),x=cmp(a,b)<=0;q.set(v.a,x?0:1);cost=A(cost,M(v.w,x?a:b))}if(!best||cmp(cost,best)<0){best=cost;qBest=q}}
   if(cmp(dispersion(qBest),M(rat(4),opt))>0)throw Error('median factor4');med++
  }
  T.q=qBest;T.disp=dispersion(qBest);T.states=[...new Set(qBest.values())];T.counts=new Map;T.split=new Map;T.emit=new Map;
 }
 for(const {x,w}of bank){function visit(T){const q=T.q.get(key(T.ids.map(i=>x[i])));add(T.counts,q,rat(w,total));if(T.L){const a=visit(T.L),b=visit(T.R);add(T.split,q+','+a+','+b,rat(w,total))}else add(T.emit,q+','+x[T.i],rat(w,total));return q}visit(root)}
 function likelihood(T,x){const V=T.states.map(z=>!T.L?Div(get(T.emit,z+','+x[T.i]),T.counts.get(z)):zero);
  if(T.L){const L=likelihood(T.L,x),R=likelihood(T.R,x);for(const [k,w]of T.split){const[z,a,b]=k.split(',').map(Number),i=T.states.indexOf(z);V[i]=A(V[i],M(Div(w,T.counts.get(z)),M(L[T.L.states.indexOf(a)],R[T.R.states.indexOf(b)])))}}return V}
 const nu=new Map;for(const x of all){const V=likelihood(root,x),z=sum(root.states.map((q,i)=>M(root.counts.get(q),V[i])));if(z[0])nu.set(key(x),z)}
 function kernel(P,T,strict){const R=new Map;for(const[k,w]of P){const x=k.split(',').map(Number),a=key(T.ids.map(i=>x[i])),q=T.q.get(a);if(q===undefined){if(strict)throw Error('unsupported current pattern');add(R,k,w);continue}
   const L=T.rows.filter(r=>T.q.get(r.a)===q),m=sum(L.map(r=>r.w));for(const r of L){const b=r.a.split(',').map(Number),y=x.slice();for(let i=0;i<T.ids.length;i++)y[T.ids[i]]=b[i];add(R,key(y),M(w,Div(r.w,m)))}}
  return R}
 for(const T of nodes)if(cmp(dist(mu,kernel(mu,T,false)),T.disp)!==0)throw Error('local dispersion formula');
 let P=mu;for(const T of nodes.slice(1))P=kernel(P,T,true);if(cmp(dist(P,nu),zero)!==0)throw Error('kernel composition not fitted law');
 const bound=sum(nodes.slice(1).map(T=>T.disp));if(cmp(dist(mu,nu),bound)>0)throw Error('telescoping bound');
 return{med,likelihoodChecks:all.length}
}
function run(){let M=0,C=0;for(let p=0;p<6;p++){const r=test(p);M+=r.med;C+=r.likelihoodChecks}return{cases:6,medianNodeChecks:M,likelihoodChecks:C}}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
