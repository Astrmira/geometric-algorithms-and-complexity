import assert from "node:assert/strict";
let checks=0,matchingBanks=0,swaps=0,patternEdges=0,roundBanks=0,mixtureBanks=0;
const ok=x=>{assert(x);checks++};
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a<0n?-a:a};
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n);if(b<0n){a=-a;b=-b}const g=gcd(a,b);this.a=a/g;this.b=b/g}
 static of(x){return x instanceof Q?x:new Q(x)}
 add(x){x=Q.of(x);return new Q(this.a*x.b+this.b*x.a,this.b*x.b)}
 sub(x){x=Q.of(x);return new Q(this.a*x.b-this.b*x.a,this.b*x.b)}
 mul(x){x=Q.of(x);return new Q(this.a*x.a,this.b*x.b)}
 div(x){x=Q.of(x);return new Q(this.a*x.b,this.b*x.a)}
 abs(){return this.a<0n?new Q(-this.a,this.b):this}
 cmp(x){x=Q.of(x);const t=this.a*x.b-this.b*x.a;return t<0n?-1:t>0n?1:0}
 sq(){return this.mul(this)}
 floor(){assert(this.a>=0n);return Number(this.a/this.b)}
 ceil(){assert(this.a>=0n);return Number((this.a+this.b-1n)/this.b)}
}
const z=new Q(0),o=new Q(1),sum=a=>a.reduce((x,y)=>x.add(y),z),min=(a,b)=>a.cmp(b)<=0?a:b;
const eq=(a,b)=>ok(a.cmp(b)===0),ge=(a,b)=>ok(a.cmp(b)>=0);
let seed=123419;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function matchRows(rowSlots,colSlots){
 const R=rowSlots.length,C=colSlots.length,delta=Math.max(...rowSlots.map(s=>s.length),...colSlots.map(s=>s.length)),left=new Map,right=new Map;
 for(let r=0;r<R;r++)for(const h of rowSlots[r]){if(!left.has(h))left.set(h,[]);left.get(h).push(r)}
 for(let c=0;c<C;c++)for(const h of colSlots[c]){if(!right.has(h))right.set(h,[]);right.get(h).push(c)}
 const E=[],cat=new Map,ra=Array.from({length:R},()=>new Map),ca=Array.from({length:C},()=>new Map);
 function add(r,c){ra[r].set(c,(ra[r].get(c)||0)+1);ca[c].set(r,(ca[c].get(r)||0)+1)}
 function del(r,c){for(const [m,key] of [[ra[r],c],[ca[c],r]]){const n=m.get(key)-1;if(n)m.set(key,n);else m.delete(key)}}
 for(const [h,L] of left){const S=right.get(h);ok(S&&S.length===L.length);ok(L.length>2*delta*delta);cat.set(h,[]);
  for(let j=0;j<L.length;j++){cat.get(h).push(E.length);E.push({r:L[j],c:S[j],h});add(L[j],S[j])}
 }
 for(const h of right.keys())ok(left.has(h));
 for(let i=0;i<E.length;i++){const e=E[i];while(ra[e.r].get(e.c)>1){
  const j=cat.get(e.h).find(j=>!ra[e.r].has(E[j].c)&&!ca[e.c].has(E[j].r));ok(j!==undefined);
  const f=E[j],c=e.c,c2=f.c;del(e.r,c);del(f.r,c2);e.c=c2;f.c=c;add(e.r,c2);add(f.r,c);swaps++;
 }}
 for(let r=0;r<R;r++)for(const [,n] of ra[r])ok(n===1);
 for(let c=0;c<C;c++)for(const [,n] of ca[c])ok(n===1);
 const rs=Array.from({length:R},()=>[]),cs=Array.from({length:C},()=>[]);
 for(const e of E){rs[e.r].push(e.h);cs[e.c].push(e.h)}
 for(let r=0;r<R;r++)ok(rs[r].sort().join(",")===rowSlots[r].slice().sort().join(","));
 for(let c=0;c<C;c++)ok(cs[c].sort().join(",")===colSlots[c].slice().sort().join(","));
 patternEdges+=E.length;return E;
}
for(let d=2;d<=5;d++)for(let rep=0;rep<9;rep++){
 const M=3+rand(4),K=3+rand(4),type=Array.from({length:K},()=>rand(3)),V=Array.from({length:M},()=>{const r=Array(K).fill(0);for(let j=0;j<d;j++)r[rand(K)]++;return r});
 const rs=V.map(r=>r.flatMap((v,i)=>v?[(type[i]+":"+v)]:[]));
 const cs=Array.from({length:K},(_,i)=>V.flatMap(r=>r[i]?[(type[i]+":"+r[i])]:[]));
 const Delta=Math.max(...rs.map(x=>x.length),...cs.map(x=>x.length)),copies=2*Delta*Delta+2;
 const rr=Array.from({length:copies},()=>rs).flat(),cc=Array.from({length:copies},()=>cs).flat(),E=matchRows(rr,cc);
 // Direct fragment energy and aggregate row-type Gram reconstructed from matched edges.
 const rows=Array.from({length:rr.length},()=>Array(3).fill(0)),colEnergy=Array(cc.length).fill(0);
 for(const e of E){const [a,l]=e.h.split(":").map(Number);rows[e.r][a]+=l;colEnergy[e.c]+=l*l}
 for(let i=0;i<rows.length;i++)ok(rows[i].reduce((a,b)=>a+b,0)===d);
 for(let i=0;i<cc.length;i++)ok(colEnergy[i]===cs[i%K].reduce((v,h)=>v+Number(h.split(":")[1])**2,0));
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){
  const actual=rows.reduce((n,r)=>n+r[a]*r[b],0),orig=V.reduce((n,r)=>{const s=Array(3).fill(0);r.forEach((x,i)=>s[type[i]]+=x);return n+s[a]*s[b]},0)*copies;ok(actual===orig);
 }
 matchingBanks++;
}
// Integer lower-bound circulation via super-source/sink maxflow.
function flowRound(V,typ,d){
 const M=V.length,K=V[0].length,k=Math.max(...typ)+1,source=0,row=1,node=1+M,col=node+M*k,sink=col+K,N=sink+1,SS=N,TT=N+1,G=Array.from({length:N+2},()=>[]),bal=Array(N).fill(0);
 function edge(u,v,c){const f={v,c,rev:G[v].length,orig:c};G[u].push(f);G[v].push({v:u,c:0,rev:G[u].length-1,orig:0});return f}
 function bound(u,v,lo,hi){ok(lo<=hi);bal[u]-=lo;bal[v]+=lo;const f=edge(u,v,hi-lo);return {f,lo}}
 const cell=Array.from({length:M},()=>Array(K));
 for(let j=0;j<M;j++){bound(source,row+j,d,d);for(let a=0;a<k;a++){
  const mass=sum(V[j].filter((_,i)=>typ[i]===a)).mul(d);bound(row+j,node+j*k+a,mass.floor(),mass.ceil())
 }for(let i=0;i<K;i++){const v=V[j][i].mul(d);cell[j][i]=bound(node+j*k+typ[i],col+i,v.floor(),v.ceil())}}
 for(let i=0;i<K;i++){const c=sum(V.map(r=>r[i])).mul(d);eq(c,new Q(c.floor()));bound(col+i,sink,c.floor(),c.floor())}
 bound(sink,source,M*d,M*d);
 let need=0;for(let v=0;v<N;v++)if(bal[v]>0){edge(SS,v,bal[v]);need+=bal[v]}else if(bal[v]<0)edge(v,TT,-bal[v]);
 let got=0;
 while(true){const par=Array(N+2).fill(null),q=[SS];par[SS]={u:-1};for(let qh=0;qh<q.length&&par[TT]===null;qh++){const u=q[qh];for(let p=0;p<G[u].length;p++){const e=G[u][p];if(e.c>0&&par[e.v]===null){par[e.v]={u,p};q.push(e.v)}}}
 if(par[TT]===null)break;let f=1e9;for(let v=TT;v!==SS;v=par[v].u){const {u,p}=par[v];f=Math.min(f,G[u][p].c)}for(let v=TT;v!==SS;v=par[v].u){const {u,p}=par[v],e=G[u][p];e.c-=f;G[v][e.rev].c+=f}got+=f;
 }ok(got===need);
 return cell.map(r=>r.map(({f,lo})=>new Q(lo+f.orig-f.c,d)))
}
for(let d=2;d<=8;d++)for(let rep=0;rep<20;rep++){
 const M=3+rand(6),K=3+rand(5),k=1+rand(3),typ=Array.from({length:K},()=>rand(k));
 const V=Array.from({length:M},()=>{const r=Array(K).fill(0);for(let j=0;j<d;j++)r[rand(K)]++;return r.map(x=>new Q(x,d))});
 const margins=Array.from({length:K},(_,i)=>sum(V.map(r=>r[i])));
 for(let rep2=0;rep2<30;rep2++){
  const j=rand(M),l=rand(M),a=rand(K),b=rand(K);if(j===l||a===b)continue;const f=min(V[j][a],V[l][b]).div(3);V[j][a]=V[j][a].sub(f);V[l][b]=V[l][b].sub(f);V[j][b]=V[j][b].add(f);V[l][a]=V[l][a].add(f)
 }
 const W=flowRound(V,typ,d);
 for(let j=0;j<M;j++){eq(sum(W[j]),o);for(let i=0;i<K;i++){ge(new Q(1,d),W[j][i].sub(V[j][i]).abs());ge(W[j][i],z)}
 for(let a=0;a<k;a++)ge(new Q(1,d),sum(W[j].filter((_,i)=>typ[i]===a)).sub(sum(V[j].filter((_,i)=>typ[i]===a))).abs())}
 for(let i=0;i<K;i++)eq(sum(W.map(r=>r[i])),margins[i]);
 for(let a=0;a<k;a++){
 const err=sum(V.flatMap((r,j)=>r.map((x,i)=>typ[i]===a?x.sq().sub(W[j][i].sq()).abs():z)));
 const margin=sum(margins.filter((_,i)=>typ[i]===a));ge(margin.mul(2).div(d),err)
 }
 roundBanks++;
}
// Exact low-energy alternatives for genuine multitype banks with row-type sums retained
// and rational independent replacement mixing weights.
for(let d of [2,4,6,8]){
 const M=8,K=5,V=[[d,0,0,0,0],[0,d,0,0,0],[0,0,d,0,0],[0,0,0,d,0],[0,0,0,0,d],[d/2,d/2,0,0,0],[0,0,d/2,d/2,0],[0,0,0,0,d]],typ=[0,0,0,0,1],Delta=2*d,copies=2*Delta*Delta+3;
 const T=K*copies,MR=M*copies,newTypeRows=Array.from({length:MR},()=>[0,0]),perEnergy=[];
 for(let a=0;a<2;a++){
  const ix=[...Array(K).keys()].filter(i=>typ[i]===a),deg=V.map(r=>ix.reduce((n,i)=>n+r[i],0)),marg=ix.map(i=>V.reduce((n,r)=>n+r[i],0));
  const rs=Array.from({length:copies},()=>deg.map(n=>Array(n).fill("u"))).flat(),cs=Array.from({length:copies},()=>marg.map(n=>Array(n).fill("u"))).flat(),E=matchRows(rs,cs);
  const colD=Array(cs.length).fill(0);for(const e of E){newTypeRows[e.r][a]++;colD[e.c]++}
  for(let j=0;j<MR;j++)ok(newTypeRows[j][a]===deg[j%M]);for(let i=0;i<colD.length;i++)ok(colD[i]===marg[i%ix.length]);
  const high=new Q(V.reduce((n,r)=>n+ix.reduce((s,i)=>s+r[i]*r[i],0),0),ix.length*d*d),low=new Q(marg.reduce((x,y)=>x+y,0),ix.length*d*d),target=new Q(11,10);
  ge(high,target);ge(target,low);
  const mix=high.sub(target).div(high.sub(low));ge(mix,z);ge(o,mix);eq(oneMinus(mix).mul(high).add(mix.mul(low)),target);
 }
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  const actual=newTypeRows.reduce((n,r)=>n+r[a]*r[b],0),prev=V.reduce((n,r)=>{const s=[0,0];r.forEach((x,i)=>s[typ[i]]+=x);return n+s[a]*s[b]},0)*copies;ok(actual===prev);
 }
 mixtureBanks++;
}
function oneMinus(x){return o.sub(x)}
console.log(JSON.stringify({matchingBanks,swaps,patternEdges,roundBanks,mixtureBanks,checks},null,2));