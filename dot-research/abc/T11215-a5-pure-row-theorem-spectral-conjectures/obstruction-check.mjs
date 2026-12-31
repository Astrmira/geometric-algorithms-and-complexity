import assert from "node:assert/strict";
let checks=0;
const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);this.a=a/g;this.b=b/g}
 static of(x){return x instanceof Q?x:new Q(x)}
 add(x){x=Q.of(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
 sub(x){x=Q.of(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
 mul(x){x=Q.of(x);return new Q(this.a*x.a,this.b*x.b)}
 div(x){x=Q.of(x);return new Q(this.a*x.b,this.b*x.a)}
 cmp(x){x=Q.of(x);const t=this.a*x.b-x.a*this.b;return t<0n?-1:t>0n?1:0}
 sq(){return this.mul(this)} str(){return this.a+"/"+this.b}
}
const z=new Q(0),o=new Q(1),sum=a=>a.reduce((s,x)=>s.add(x),z),eq=(a,b)=>{assert(a.cmp(b)===0);checks++},ge=(a,b)=>{assert(a.cmp(b)>=0);checks++};
const C1=[[0,[8,2],1079,4365],[0,[8,1,1],217,873],[0,[3,3,3,1],37,8730],[1,[7,7],1459,5820],[1,[4,4,4,2],202,1455],[1,Array(14).fill(1),643,5820]];
const R1=[[[[0,1],[1,7]],1459,2910],[[[0,2],...Array.from({length:6},()=>[1,1])],1079,4365],[[[0,3],...Array.from({length:5},()=>[1,1])],37,2910],[[[0,8]],2164,4365],[[...Array.from({length:4},()=>[1,2])],101,2910],[[[1,4],[1,4]],101,485]];
const C2=[[0,[8,8,2],63,130],[0,[3,3,3,3,3,3],1,65],[1,[8,8,5,1],82,225],[1,[3,3,3,3,3,3,3,1],61,450]];
const R2=[[[[0,2],[1,1],[1,5]],1711,17550],[[[0,2],[1,3],[1,3]],3397,8775],[[[0,3],[1,5]],6,65],[[[0,8]],63,65],[[...Array.from({length:8},()=>[1,1])],883,17550],[[[1,3],[1,5]],613,3510],[[[1,8]],164,225]];
const info=[];
for(const [q,C,R,e] of [[1,C1,R1,new Q(25,24)],[2,C2,R2,new Q(81,40)]]){
 const m=[new Q(4*q+1,4),new Q(4*q+3,4)],mu=new Q(2*q+1,2),pi=new Q(1,2);
 for(let a=0;a<2;a++){
  const cols=C.filter(x=>x[0]===a);eq(sum(cols.map(x=>new Q(x[2],x[3]))),pi);
  for(const [,p] of cols)eq(new Q(p.reduce((s,x)=>s+x,0),8),m[a]);
  eq(sum(cols.map(x=>new Q(x[2],x[3]).mul(new Q(x[1].reduce((s,v)=>s+v*v,0),64)))),pi.mul(e));
  for(let l=1;l<=8;l++)eq(sum(cols.map(x=>new Q(x[2],x[3]).mul(x[1].filter(v=>v===l).length))),sum(R.map(x=>new Q(x[1],x[2]).mul(x[0].filter(([b,v])=>b===a&&v===l).length))));
 }
 eq(sum(R.map(x=>new Q(x[1],x[2]))),mu);
 for(const [p] of R)eq(new Q(p.reduce((s,[a,x])=>s+x,0)),new Q(8));
 const cross=sum(R.map(([p,a,b])=>new Q(a,b).mul(new Q(p.filter(x=>x[0]===0).reduce((s,[,x])=>s+x,0)*p.filter(x=>x[0]===1).reduce((s,[,x])=>s+x,0),64))));
 const threshold=pi.sq().mul(m[0].mul(m[1]).div(mu).sub(e));ge(cross,threshold);
 info.push({q,e:e.str(),cross:cross.str(),threshold:threshold.str()});
 const maxPure=new Q(q).add(new Q(1,16)),pureNeed=pi.sq().mul(m[0].mul(m[1]).div(mu).sub(maxPure));assert(pureNeed.cmp(new Q(3,32))>0);checks++;
}

let swaps=0,patternEdges=0;
const ok=x=>{assert(x);checks++};
function matchRows(rowSlots,colSlots){
 const R=rowSlots.length,C=colSlots.length,delta=Math.max(rowSlots.reduce((x,s)=>Math.max(x,s.length),0),colSlots.reduce((x,s)=>Math.max(x,s.length),0)),left=new Map,right=new Map;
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

function lcm(a,b){return a/gcd(a,b)*b}
const actual=[];
for(const [q,C,R,e] of [[1,C1,R1,new Q(25,24)],[2,C2,R2,new Q(81,40)]]){
 let T0=[...C,...R].reduce((s,x)=>lcm(s,BigInt(x.at(-1))),2n),Delta=Math.max(...C.map(x=>x[1].length),...R.map(x=>x[0].length));
 const counts=new Map;for(const [a,p,wn,wd] of C)for(const l of p){let key=a+":"+l;counts.set(key,(counts.get(key)||0n)+T0*BigInt(wn)/BigInt(wd))}
 const mn=[...counts.values()].reduce((a,b)=>a<b?a:b),copies=BigInt(2*Delta*Delta)/mn+1n,T=T0*copies;
 const rs=[],cs=[],typ=[];for(const [a,p,wn,wd] of C){const n=Number(T*BigInt(wn)/BigInt(wd)),slots=p.map(l=>a+":"+l);for(let i=0;i<n;i++){cs.push(slots);typ.push(a)}}
 for(const [p,wn,wd] of R){const n=Number(T*BigInt(wn)/BigInt(wd)),slots=p.map(([a,l])=>a+":"+l);for(let i=0;i<n;i++)rs.push(slots)}
 const startSwaps=swaps,E=matchRows(rs,cs),rowMass=Array.from({length:rs.length},()=>[0,0]),marg=Array(cs.length).fill(0),diag=[0n,0n];
 for(const v of E){const [a,l]=v.h.split(":").map(Number);rowMass[v.r][a]+=l;marg[v.c]+=l;diag[a]+=BigInt(l*l)}
 for(const r of rowMass)ok(r[0]+r[1]===8);
 for(let i=0;i<marg.length;i++)ok(marg[i]===8*q+(typ[i]===0?2:6));
 for(let a=0;a<2;a++)eq(new Q(diag[a]*2n,T*64n),e);
 const cross=new Q(rowMass.reduce((s,r)=>s+BigInt(r[0]*r[1]),0n),T*64n);
 eq(cross,q===1?new Q(5,48):new Q(9,80));
 actual.push({q,T:Number(T),M:rs.length,edges:E.length,swaps:swaps-startSwaps});
}
console.log(JSON.stringify({checks,info,actual,swaps,patternEdges},null,2));