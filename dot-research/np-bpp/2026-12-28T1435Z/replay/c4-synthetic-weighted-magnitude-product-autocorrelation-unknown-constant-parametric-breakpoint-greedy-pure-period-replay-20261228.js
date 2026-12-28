'use strict';
// Pure magnitude-weighted autocorrelation candidate parameter scan.
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rat(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}
const A=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),M=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),D=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),S=(x,y)=>A(x,[-y[0],y[1]]),cmp=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0,zero=rat(0),one=rat(1),key=x=>x.join('/');
const lead=x=>31-Math.clz32(x);
function lin(vs){const p=new Map,B=[];function red(v){while(v&&p.has(lead(v)))v^=p.get(lead(v));return v}for(const h of vs){const v=red(h);if(v){p.set(lead(v),v);B.push(h)}}return{B,quo:v=>{for(const k of [...p.keys()].sort((a,b)=>b-a))if(v>>k&1)v^=p.get(k);return v}}}
function period(m){const S=[...m.keys()],s=S[0],z=x=>m.get(x)||zero;return S.map(x=>x^s).filter(h=>S.every(x=>cmp(z(x),z(x^h))===0))}
function candidate(M){
 const S=[...M.keys()].filter(x=>x!==0),T=[0,...S],diff=new Set;for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)diff.add(T[i]^T[j]);
 const lines=[...diff].map(h=>{let a=0;for(const x of S)if((x^h)!==0&&M.has(x^h))a+=Math.abs(M.get(x)*M.get(x^h));return{h,a:rat(a),b:rat(2*Math.abs(M.get(h)||0))}});
 const cuts=new Map([['0/1',zero]]);for(const x of S){const t=rat(Math.abs(M.get(x)));cuts.set(key(t),t)}
 for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){const a=lines[i],b=lines[j],d=S0(a.b,b.b);if(d[0]){const t=D(S0(b.a,a.a),d);if(cmp(t,zero)>=0)cuts.set(key(t),t)}}
 const L=[...cuts.values()].sort(cmp),out=[];for(let i=0;i<L.length;i++){out.push(L[i]);if(i+1<L.length)out.push(D(A(L[i],L[i+1]),rat(2)));else out.push(A(L[i],one))}
 return {cuts:L,out};
 function S0(a,b){return rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
}
function greedy(M,t){const m=new Map;for(const[x,c]of M)if(x!==0&&c)m.set(x,rat(Math.abs(c)));if(t[0])m.set(0,t);
 const H=lin(period(m)),Q=new Map,reps=new Map;for(const[x,w]of m){const q=H.quo(x);if(Q.has(q)&&cmp(Q.get(q),w))throw Error('not constant magnitude');Q.set(q,w);reps.set(q,x)}
 const V=[...Q.keys()],hist=new Map,lift=new Map;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const h=V[i]^V[j];hist.set(h,A(hist.get(h)||zero,M0(Q.get(V[i]),Q.get(V[j]))));if(!lift.has(h))lift.set(h,reps.get(V[i])^reps.get(V[j]))}
 const G=lin([...hist].sort((a,b)=>-cmp(a[1],b[1])||a[0]-b[0]).map(x=>x[0]));return{H:H.B,L:G.B.map(h=>lift.get(h))};
 function M0(a,b){return rat(a[0]*b[0],a[1]*b[1])}
}
function test(spec,p,kappa){
 const d=spec.reduce((s,z)=>s+z.d,0),axes=Array.from({length:d},(_,i)=>1<<i);for(let i=0;i<3*d;i++){const j=(i+p)%d,k=(j+1+(i+p)%(d-1))%d;axes[j]^=axes[k]}
 const tr=x=>axes.reduce((s,a,i)=>x>>i&1?s^a:s,0),inv=new Map(Array.from({length:1<<d},(_,x)=>[tr(x),x]));
 const local=[];let off=0,Q=new Map([[0,1]]);for(const F of spec){const m=new Map(F.S.map((x,i)=>[x,rat(Math.abs(F.c[i]))])),H=new Set(period(m));local.push({off,d:F.d,H});
  const R=new Map;for(const[a,c]of Q)for(let i=0;i<F.S.length;i++)R.set(a^(F.S[i]<<off),c*F.c[i]);Q=R;off+=F.d}
 const P=new Map([...Q].map(([x,c])=>[tr(x),c]));P.set(0,(P.get(0)||0)+kappa);if(!P.get(0))P.delete(0);
 const t=rat(Math.abs(Q.get(0)||0)),cand=candidate(P),exact=cand.cuts.findIndex(x=>cmp(x,t)===0);let chosen;
 if(exact>=0)chosen=cand.cuts[exact];else{const i=cand.cuts.findIndex(x=>cmp(x,t)>0);chosen=i<0?A(cand.cuts.at(-1),one):D(A(cand.cuts[i-1],cand.cuts[i]),rat(2))}
 const g=greedy(P,chosen);for(const u of g.L){let x=inv.get(u),non=0;for(const f of local)if(!f.H.has(x>>f.off&((1<<f.d)-1)))non++;if(non!==1)throw Error('mixed greedy direction')}
 const sumH=local.reduce((s,f)=>s+Math.log2(f.H.size),0);if(g.H.length!==sumH)throw Error('wrong magnitude period dimension');
 return{d,support:Q.size,period:g.H.length,pure:g.L.length,candidates:cand.out.length,t:key(t),chosen:key(chosen)}
}
function run(){const a=[{d:2,S:[0,1,2,3],c:[1,2,-3,7]},{d:2,S:[0,1,2,3],c:[2,-5,4,9]}],b=[{d:2,S:[0,1,2,3],c:[1,-1,4,4]},{d:2,S:[0,1,2,3],c:[2,3,-5,7]}],c=[{d:3,S:[4,5,6],c:[2,-4,7]},{d:2,S:[0,1,2],c:[1,3,-2]}];const e=[{d:2,S:[0,1,2,3],c:[5,11,-19,37]},{d:2,S:[0,1,2,3],c:[7,-13,23,41]}];return[...([a,b,c].flatMap((s,i)=>[0,1].map(p=>test(s,p,17+i)))),test(e,0,17)]}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
