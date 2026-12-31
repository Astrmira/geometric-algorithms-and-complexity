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

const data=[{"j":0,"t":"1/16","e":"76586/60025","cross":"488573/6585600","gap":"221209/507091200","infGap":"14123/46099200","valid":true,"min":["14353/37632","7151/37632","1/48","2033/75264","17747/75264","1775/37632","3679/37632","1/2","1/2","4945/18816","4463/37632","1775/75264","1775/37632","2033/75264","69/25088","2033/75264","1/16","76586/60025"],"Tden":"75264","cols":[[0,[35,19],"14353/37632"],[1,[35,21],"7151/37632"],[0,[35,16,1,1,1],"1/48"],[1,[35,16,4,1],"2033/75264"],[1,[35,16,5],"17747/75264"],[1,[35,14,7],"1775/37632"],[0,[35,16,3],"3679/37632"]],"rows":[[[[0,35]],"1/2"],[[[1,35]],"1/2"],[[[0,19],[1,16]],"4945/18816"],[[[0,16],[0,19]],"4463/37632"],[[[1,7],[1,7],[1,21]],"1775/75264"],[[[1,14],[1,21]],"1775/37632"],[[[1,4],[1,5],[1,5],[1,21]],"2033/75264"],[[[0,3],[0,3],[0,3],[1,5],[1,21]],"69/25088"],[[[0,3],[1,1],[1,5],[1,5],[1,21]],"2033/75264"],[[[0,1],[0,3],[1,5],[1,5],[1,21]],"1/16"]]},{"j":1,"t":"13183/10000","e":"13183/10000","cross":"321/4000","gap":"1909/520000","infGap":"143/40000","valid":true,"min":["153/400","97/400","3/400","47/200","3/200","3/400","41/400","3/400","1/2","1/2","3/400","1/4","3/400","47/400","3/400","9/400","3/400","41/200","13183/10000"],"Tden":"400","cols":[[0,[40,24],"153/400"],[1,[40,26],"97/400"],[1,[40,16,6,4],"3/400"],[1,[40,16,10],"47/200"],[0,[40,16,8],"3/200"],[1,[40,14,12],"3/400"],[0,[40,16,4,4],"41/400"],[1,[40,16,4,4,2],"3/400"]],"rows":[[[[0,40]],"1/2"],[[[1,40]],"1/2"],[[[0,24],[1,6],[1,10]],"3/400"],[[[0,24],[1,16]],"1/4"],[[[1,2],[1,12],[1,26]],"3/400"],[[[0,16],[0,24]],"47/400"],[[[1,14],[1,26]],"3/400"],[[[1,4],[1,10],[1,26]],"9/400"],[[[0,8],[0,8],[0,24]],"3/400"],[[[0,4],[1,10],[1,26]],"41/200"]]}];
const dList=[35,40],msList=[[54,56],[64,66]],expected=[new Q(76586,60025),new Q(13183,10000)],crossExpected=[new Q(488573,6585600),new Q(321,4000)],base=[new Q(437,343),new Q(337,256)],gain=[new Q(111,60025),new Q(303,160000)];
const parse=s=>{let [a,b]=s.split("/");return new Q(BigInt(a),BigInt(b))};
let swaps=0,patternEdges=0,translationBanks=0;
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
for(let i=0;i<2;i++){
 const r=data[i],d=BigInt(dList[i]),m=msList[i].map(x=>new Q(x,d)),mu=m[0].add(m[1]).div(2),e=expected[i],C=r.cols.map(([a,p,w])=>[a,p,parse(w)]),R=r.rows.map(([p,w])=>[p,parse(w)]);
 eq(parse(r.e),e);eq(e.sub(base[i]),gain[i]);
 for(let a=0;a<2;a++){
 const cols=C.filter(x=>x[0]===a);eq(sum(cols.map(x=>x[2])),new Q(1,2));
 eq(sum(cols.map(([a,p,w])=>w.mul(new Q(p.reduce((s,l)=>s+l*l,0),d*d))).map(x=>x.mul(2))),e);
 for(const [,p] of cols){eq(new Q(p.reduce((s,x)=>s+x,0),d),m[a]);ok(p.filter(x=>BigInt(x)===d).length===1)}
 for(let l=1;l<=Number(d);l++)eq(sum(cols.map(([,p,w])=>w.mul(p.filter(x=>x===l).length))),sum(R.map(([p,w])=>w.mul(p.filter(([b,v])=>b===a&&v===l).length))));
 }
 eq(sum(R.map(x=>x[1])),mu);const cross=sum(R.map(([p,w])=>{let A=p.filter(x=>x[0]===0).reduce((s,[,v])=>s+v,0),B=p.filter(x=>x[0]===1).reduce((s,[,v])=>s+v,0);eq(new Q(A+B),new Q(d));return w.mul(new Q(A*B,d*d))}));eq(cross,crossExpected[i]);
 for(let q=1;q<=50;q++){
 const mq=mu.add(q-1),eqn=e.add(q-1),req=m[0].add(q-1).mul(m[1].add(q-1)).div(mq).sub(eqn).div(4);ge(cross,req);eq(eqn.sub(base[i].add(q-1)),gain[i]);translationBanks++;
 }
 let T0=[...C,...R].reduce((s,x)=>lcm(s,x.at(-1).b),2n),Delta=Math.max(...C.map(x=>x[1].length),...R.map(x=>x[0].length)),counts=new Map;
 for(const [a,p,w] of C)for(const l of p){const k=a+":"+l;counts.set(k,(counts.get(k)||0n)+T0*w.a/w.b)}
 const mn=[...counts.values()].reduce((a,b)=>a<b?a:b),T=T0*(BigInt(2*Delta*Delta)/mn+1n),rs=[],cs=[],typ=[];
 for(const [a,p,w] of C){const slots=p.map(l=>a+":"+l),n=Number(T*w.a/w.b);for(let j=0;j<n;j++){cs.push(slots);typ.push(a)}}
 for(const [p,w] of R){const slots=p.map(([a,l])=>a+":"+l),n=Number(T*w.a/w.b);for(let j=0;j<n;j++)rs.push(slots)}
 const start=swaps,E=matchRows(rs,cs),rm=Array.from({length:rs.length},()=>[0n,0n]),cm=Array(cs.length).fill(0n),diag=[0n,0n],pure=Array(cs.length).fill(0);
 for(const e of E){const [a,l]=e.h.split(":"),t=Number(a),x=BigInt(l);rm[e.r][t]+=x;cm[e.c]+=x;diag[t]+=x*x;if(x===d)pure[e.c]++}
 for(const r of rm)ok(r[0]+r[1]===d);for(let j=0;j<cm.length;j++){eq(new Q(cm[j],d),m[typ[j]]);ok(pure[j]===1)}
 for(let a=0;a<2;a++)eq(new Q(diag[a]*2n,T*d*d),e);
 eq(new Q(rm.reduce((s,r)=>s+r[0]*r[1],0n),T*d*d),cross);
 actual.push({ratio:i===0?"11/7":"13/8",grid:Number(d),T:Number(T),M:rs.length,edges:E.length,swaps:swaps-start});
}
console.log(JSON.stringify({actual,translationBanks,swaps,patternEdges,checks},null,2));