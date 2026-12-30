'use strict';
// Pure GF4 affine bad-flat arrangement: simultaneous F2 order3 J solve,
// arbitrary recovered field basis and exact greedy fiber peeling/count.
function mul(a,b){let r=0;for(let j=0;j<2;j++){if(b>>j&1)r^=a<<j}if(r&4)r^=7;return r}
const inv=a=>{if(!a)throw Error('zero scalar');return mul(a,a)},trace=a=>a^mul(a,a),par=x=>{let r=0;for(;x;x&=x-1)r^=1;return r};
function solveGF2(eq,n){const P=new Map;for(let [v,b]of eq){while(v){const k=v.toString(2).length-1,z=P.get(k);if(!z){P.set(k,[v,b]);break}v^=z[0];b^=z[1]}if(!v&&b)throw Error('J system inconsistent')}
 let x=0n;for(const k of [...P.keys()].sort((a,b)=>a-b)){let[v,b]=P.get(k);v&=x;while(v){b^=1;v&=v-1n}if(b)x|=1n<<BigInt(k)}return x}
function lin(vs){const P=new Map,B=[];function red(v){let c=0;while(v){const k=31-Math.clz32(v),z=P.get(k);if(!z)break;v^=z[0];c^=z[1]}return[v,c]}for(const h of vs){const[v,c]=red(h);if(v){P.set(31-Math.clz32(v),[v,c^(1<<B.length)]);B.push(h)}}return{B,red}}
function rank4(R,k){const A=R.map(x=>x.slice());let r=0;for(let j=0;j<k&&r<A.length;j++){const i=A.findIndex((x,t)=>t>=r&&x[j]);if(i<0)continue;[A[r],A[i]]=[A[i],A[r]];const a=inv(A[r][j]);A[r]=A[r].map(x=>mul(a,x));for(let h=r+1;h<A.length;h++){const b=A[h][j];A[h]=A[h].map((x,t)=>x^mul(b,A[r][t]))}r++}return r}
const scale=(v,a)=>v.map(x=>mul(x,a)),dot=(a,b)=>a.reduce((s,x,i)=>s^mul(x,b[i]),0);
function canon(v,c){const a=inv(v.find(x=>x));return {v:scale(v,a),c:mul(c,a)}}
const key=o=>o.v.join('')+':'+o.c;
function subsets(a,k){const O=[];function rec(i,L){if(L.length===k){O.push(L);return}for(let j=i;j<=a-k+L.length;j++)rec(j+1,[...L,j])}rec(0,[]);return O}
function test(spec,p){
 const k=spec.k,d=2*k,axes=Array.from({length:d},(_,i)=>1<<i);
 for(let t=0;t<3*d;t++){const i=(t+p)%d,j=(i+1+(t+p)%(d-1))%d;axes[i]^=axes[j]}
 const tr=x=>axes.reduce((s,a,i)=>x>>i&1?s^a:s,0),bits=v=>v.reduce((x,a,i)=>x|(a<<(2*i)),0);
 const rows=spec.H.map(o=>({p:tr(bits(o.v)),q:tr(bits(scale(o.v,2))),b:trace(o.c),c:trace(mul(2,o.c))}));
 const planes=new Map;for(const z of rows){const P=[z.p,z.q,z.p^z.q].sort((a,b)=>a-b);planes.set(P.join(','),P)}
 const eq=[],N=d*d+planes.size;let t=0;for(const P of planes.values()){const[u,v]=P,ev=1n<<BigInt(d*d+t++);for(let b=0;b<d;b++){let U=0n,V=0n;for(let i=0;i<d;i++){if(u>>i&1)U^=1n<<BigInt(b*d+i);if(v>>i&1)V^=1n<<BigInt(b*d+i)}
   if(u>>b&1)U^=ev;if(v>>b&1)V^=ev;eq.push([U,v>>b&1],[V,(u^v)>>b&1])}}
 const sol=solveGF2(eq,N),JA=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>Number(sol>>BigInt(j*d+i)&1n)<<j).reduce((a,b)=>a|b,0)),J=x=>JA.reduce((s,v,i)=>x>>i&1?s^v:s,0);
 for(let i=0;i<d;i++)if((J(J(1<<i))^J(1<<i)^(1<<i))!==0)throw Error('J order3');
 let B=[];for(let i=0;i<d;i++){const u=1<<i;if(lin(B).red(u)[0])B.push(u,J(u))}
 if(B.length!==d||lin(B).B.length!==d)throw Error('GF4 basis');const F=lin(B);
 function coord(x){const [r,c]=F.red(x);if(r)throw Error('coord');return Array.from({length:k},(_,i)=>c>>(2*i)&3)}
 let bank=[];for(const z of rows){const a=coord(z.p),b=coord(z.q),j=a.findIndex(x=>x),s=mul(b[j],inv(a[j]));if(b.some((x,i)=>x!==mul(s,a[i]))||s===1||!s)throw Error('plane not GF4 line');const C=[0,1,2,3].filter(c=>trace(c)===z.b&&trace(mul(s,c))===z.c);if(C.length!==1)throw Error('RHS');bank.push(canon(a,C[0]))}
 bank=[...new Map(bank.map(o=>[key(o),o])).values()];
 let certificate=false;const bankKeys=new Set(bank.map(key));for(const I of subsets(bank.length,4)){for(let s=0;s<81;s++){let z=s;const Q=I.map(i=>{const a=1+z%3;z=Math.floor(z/3);return{v:scale(bank[i].v,a),c:mul(bank[i].c,a)}}),U=Q.slice(1).map(o=>o.v.map((x,j)=>x^Q[0].v[j]));if(rank4([...U,Q[0].v],k)===rank4(U,k))continue;let ok=true;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const v=Q[i].v.map((x,t)=>x^Q[j].v[t]),c=Q[i].c^Q[j].c;if(v.some(Boolean)){if(!bankKeys.has(key(canon(v,c))))ok=false}else if(!c)ok=false}if(ok)certificate=true}}let count=1,layers=[];while(bank.length){const r=rank4(bank.map(o=>o.v),k);let pick=null;
  for(let a=1;a<=4&&!pick;a++)for(const I of subsets(bank.length,a)){const S=new Set(I),R=bank.filter((_,i)=>!S.has(i)),T=I.map(i=>bank[i]);if(rank4(R.map(o=>o.v),k)!==r-1||T.some(o=>rank4([...R.map(x=>x.v),o.v],k)!==r))continue;
   // Small pure quotient functional search; production Gaussian.
   let lam=null;for(let x=0;x<4**k;x++){const v=Array.from({length:k},(_,i)=>x>>(2*i)&3);if(R.every(o=>!dot(o.v,v))&&dot(T[0].v,v)){lam=v;break}}
   if(!lam)throw Error('quotient');const Q=T.map(o=>({v:scale(o.v,inv(dot(o.v,lam))),c:mul(o.c,inv(dot(o.v,lam)))})),Rk=new Set(R.map(key));let ok=true;
   for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){const v=Q[i].v.map((x,t)=>x^Q[j].v[t]),c=Q[i].c^Q[j].c;if(v.some(Boolean)){if(!Rk.has(key(canon(v,c))))ok=false}else if(!c)throw Error('duplicate normalized')}
   if(ok){pick={R,a};break}
  }
  if(!pick)throw Error('good hidden flag not acquired');layers.push(pick.a);count*=4-pick.a;bank=pick.R;if(!count)break
 }
 let brute=0;for(let h=0;h<1<<d;h++)if(rows.every(z=>par(h&z.p)!==z.b||par(h&z.q)!==z.c))brute++;if(brute!==count||(certificate&&brute!==0))throw Error('count mismatch/cert');return{k,rows:rows.length,layers,count,certificate,checks:1<<d}
}
function run(){
 const H=(v,c=0)=>({v,c}),A={k:3,H:[H([1,0,0]),H([0,1,0]),H([1,1,0]),H([0,0,1]),H([0,1,1]),H([1,1,1])]},
 B={k:3,H:[H([1,0,0]),H([1,0,0],1),H([0,1,0]),H([0,1,0],1),H([1,1,0]),H([0,0,1]),H([0,1,1])]},
 C={k:3,H:[H([1,0,0]),H([0,1,0]),H([1,1,0]),H([0,0,1],2)]},D={k:1,H:[0,1,2,3].map(c=>H([1],c))};
 return[A,B,C,D].flatMap(s=>[0,1,2].map(p=>test(s,p)))
}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
