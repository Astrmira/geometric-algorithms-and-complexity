'use strict';
// Pure finite sparse polynomial identity / tensor signature checks.
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function frac(n,d=1n){if(!d)throw Error('zero divisor');if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
function add(P,k,c){const v=(P.get(k)||0n)+c;if(v)P.set(k,v);else P.delete(k)}
function mul(P,Q){const R=new Map;for(const [a,x]of P)for(const[b,y]of Q)add(R,a+b,x*y);return R}
function minus(P,Q){const R=new Map(P);for(const [a,x]of Q)add(R,a,-x);return R}
function scale(P,c){const R=new Map;for(const [k,v]of P)if(c*v)R.set(k,c*v);return R}
const p3=i=>3n**BigInt(i);
function der(P,i){const q=p3(i),R=new Map;for(const [k,v]of P){const e=k/q%3n;if(e)add(R,k-q,e*v)}return R}
function eq(P,Q){return P.size===Q.size&&[...P].every(([k,v])=>Q.get(k)===v)}
function graphComp(vars,edges){const a=new Map(vars.map(i=>[i,[]]));for(const[i,j]of edges){a.get(i).push(j);a.get(j).push(i)}
 const seen=new Set,out=[];for(const i of vars){if(seen.has(i))continue;const L=[i];seen.add(i);for(let t=0;t<L.length;t++)for(const j of a.get(L[t]))if(!seen.has(j)){seen.add(j);L.push(j)}out.push(L)}return out}
function varsIn(P,n){const a=[];for(let i=0;i<n;i++)if(der(P,i).size)a.push(i);return a}
function findSplit(P,n){
 const vars=varsIn(P,n);if(vars.length<=1)return null;
 const edges=[],data=[],cand=new Map;
 for(let i=0;i<vars.length;i++)for(let j=i+1;j<vars.length;j++){
  const u=vars[i],v=vars[j],ij=der(der(P,u),v),D=minus(mul(P,ij),mul(der(P,u),der(P,v)));
  data.push({u,v,ij,D});if(ij.size){edges.push([u,v]);const [k,c]=ij.entries().next().value,[a,b]=frac(D.get(k)||0n,c);if(eq(scale(D,b),scale(ij,a)))cand.set(a+'/'+b,[a,b])}
 }
 const ac=graphComp(vars,edges);if(ac.length>1)return{kind:'sum',groups:ac};
 const good=[];for(const [a,b]of cand.values()){const es=data.filter(z=>!eq(scale(z.D,b),scale(z.ij,a))).map(z=>[z.u,z.v]);const C=graphComp(vars,es);if(C.length>1)good.push({kind:'prod',groups:C,shift:[a,b]})}
 if(good.length>1)throw Error('nonunique shift');return good[0]||null
}
function inside(k,group){let a=0n;for(const i of group){const q=p3(i);a+=k/q%3n*q}return a}
function factorChildren(P,G){
 const children=[];for(const C of G){const h=[...P.keys()].find(k=>k-inside(k,C)!==0n);if(h===undefined)throw Error('no nonconstant slice');const o=h-inside(h,C),F=new Map;
  for(const[k,a]of P)if(k-inside(k,C)===o)F.set(inside(k,C),a)
  let c=0n;for(const a of F.values())c=gcd(c,a);children.push(new Map([...F].map(([k,v])=>[k,v/c])))
 }
 return children
}
function evalP(P,x,n){let s=0n;for(const[k,c]of P){let sign=1n;for(let i=0;i<n;i++)if(k/p3(i)%3n===1n&&(x>>i&1))sign=-sign;s+=sign*c}return s}
function minmaxBrute(P,n){let lo=null,hi=null;for(let x=0;x<1<<n;x++){const v=evalP(P,x,n);if(lo===null||v<lo)lo=v;if(hi===null||v>hi)hi=v}return[lo,hi]}
function rec(P,n,stat){
 const split=findSplit(P,n);if(!split){stat.leaves++;return minmaxBrute(P,n)}
 stat[split.kind]++;
 if(split.kind==='sum'){let lo=P.get(0n)||0n,hi=lo;for(const C of split.groups){const F=new Map([...P].filter(([k])=>k!==0n&&inside(k,C)===k)),[a,b]=rec(F,n,stat);lo+=a;hi+=b}return[lo,hi]}
 const C=factorChildren(P,split.groups),R=C.reduce((a,b)=>mul(a,b),new Map([[0n,1n]]));
 const [a,b]=split.shift,k=[...R.keys()].find(v=>v!==0n),[s,t]=frac(P.get(k),R.get(k));
 if(!eq(scale(minus(scale(P,b),new Map(a?[[0n,a]]:[])),t),scale(R,s*b)))throw Error('factor identity');
 let L=1n,H=1n;for(const F of C){const [f,g]=rec(F,n,stat),v=[L*f,L*g,H*f,H*g];L=v.reduce((x,y)=>x<y?x:y);H=v.reduce((x,y)=>x>y?x:y)}
 const low=s>0n?L:H,high=s>0n?H:L;
 const aa=a*t+s*b*low,bb=a*t+s*b*high,den=b*t;if(aa%den||bb%den)throw Error('not integer');return[aa/den,bb/den]
}
// Integer column matroid rank with primitive elimination, no floating-point.
function pivCols(P,S,T,n,skipZero){
 const E=[],rows=new Set,cols=new Map;
 for(const[k,c]of P){const r=inside(k,S),q=inside(k,T);if(skipZero&&!q)continue;rows.add(r);if(!cols.has(q))cols.set(q,new Map);cols.get(q).set(r,c)}
 const R=[...rows].sort((a,b)=>a<b?-1:a>b?1:0),C=[...cols].map(([q,M])=>{let B=0n,g=0n;for(const x of M.values()){B+=abs(x);g=gcd(g,x)}return{q,M,B,g,w:B/g+1n}}).sort((a,b)=>a.w<b.w?-1:a.w>b.w?1:0);
 const piv=new Map,out=[];for(const c of C){let v=R.map(r=>c.M.get(r)||0n),ok=false;for(let i=0;i<v.length;i++){if(!v[i])continue;if(!piv.has(i)){piv.set(i,v);ok=true;break}
   const w=piv.get(i),a=v[i],b=w[i];v=v.map((x,j)=>b*x-a*w[j]);let d=0n;for(const x of v)d=gcd(d,x);if(d>1n)v=v.map(x=>x/d)}
  if(ok)out.push(c)}
 return out
}
function residual(P,S,T,x,n){
 const A=new Map;for(const[k,c]of P){const r=inside(k,S),q=inside(k,T);let u=c;for(const i of S)if(r/p3(i)%3n===1n&&(x>>i&1))u=-u;add(A,q,u)}return A
}
function tensorDP(P,n,skipZero,minimize){
 const all=Array.from({length:n},(_,i)=>i),stats={maxRank:0,states:0,maxStates:0,merges:0};
 function visit(S){
  const T=all.filter(i=>!S.includes(i)),J=pivCols(P,S,T,n,skipZero);stats.maxRank=Math.max(stats.maxRank,J.length);
  const bound=J.reduce((a,c)=>a*c.w,1n),M=new Map;
  function put(x,count){const r=residual(P,S,T,x,n),sig=J.map(c=>r.get(c.q)||0n).join('/'),a=r.get(0n)||0n,z=M.get(sig);
   if(z){if(skipZero){const u=minimize?a<z.a:a>z.a;if(u)M.set(sig,{x,a,count})}
    else {if(!eq(r,residual(P,S,T,z.x,n)))throw Error('signature collision');z.count+=count}}
   else M.set(sig,{x,a,count});
  }
  if(S.length===1){put(0,1n);put(1<<S[0],1n)}
  else {const k=Math.floor(S.length/2),L=visit(S.slice(0,k)),R=visit(S.slice(k));for(const v of L.values())for(const w of R.values()){stats.merges++;put(v.x|w.x,v.count*w.count)}}
  if(BigInt(M.size)>bound)throw Error('signature bound');stats.states+=M.size;stats.maxStates=Math.max(stats.maxStates,M.size);return M
 }
 const root=visit(all),v=[...root.values()],vals=v.map(z=>evalP(P,z.x,n));
 let lo=vals.reduce((a,b)=>a<b?a:b),hi=vals.reduce((a,b)=>a>b?a:b);
 return{lo,hi,counts:v.reduce((a,z)=>a+z.count,0n),stats}
}
function run(){
 const v=i=>new Map([[p3(i),1n]]),K=a=>new Map(a?[[0n,BigInt(a)]]:[]),sum=(...p)=>p.reduce((a,b)=>minus(a,scale(b,-1n)),new Map);
 const P=sum(K(7),mul(sum(scale(v(0),2n),scale(v(1),3n),K(-1)),sum(scale(v(2),5n),scale(v(3),-2n),K(4))));
 const Q=sum(K(4),scale(v(6),2n),mul(sum(K(3),mul(sum(v(0),scale(v(1),2n)),sum(v(2),scale(v(3),-1n),K(5)))),sum(v(4),v(5))));
 const V=sum(K(1),mul(v(0),v(2)),mul(v(1),v(3)),mul(mul(v(0),v(1)),mul(v(2),v(3))));
 const ctl=[[P,4],[Q,7],[V,4]];for(let i=0;i<40;i++){const R=new Map;for(let k=0;k<1<<6;k++)if((k*19+i*23+(k^i)*7)%11<3){let a=0n;for(let j=0;j<6;j++)if(k>>j&1)a+=p3(j);add(R,a,BigInt(((k*3+i*5)%9)-4))}ctl.push([R,6])}
 let alg=0,sums=0,products=0,leaves=0,states=0,merges=0,wordChecks=0,maxRank=0;
 for(const [R,n]of ctl){const [a,b]=minmaxBrute(R,n),stat={sum:0,prod:0,leaves:0},[u,w]=rec(R,n,stat);
  if(u!==a||w!==b)throw Error('recursive minmax');alg++;sums+=stat.sum;products+=stat.prod;leaves+=stat.leaves;
  const f=tensorDP(R,n,false,true),m=tensorDP(R,n,true,true),x=tensorDP(R,n,true,false);
  if(f.lo!==a||f.hi!==b||m.lo!==a||x.hi!==b||f.counts!==1n<<BigInt(n))throw Error('tensor DP answers');
  for(const z of [f,m,x]){states+=z.stats.states;merges+=z.stats.merges;maxRank=Math.max(maxRank,z.stats.maxRank)}
  wordChecks+=1<<n
 }
 return {alg,sums,products,leaves,states,merges,wordChecks,maxRank}
}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
