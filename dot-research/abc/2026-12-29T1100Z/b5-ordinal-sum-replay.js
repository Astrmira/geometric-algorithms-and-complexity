// Exact ordinal-sum fibers and trace transport
"use strict";
function orderedComps(t,p=[],out=[]){if(t===0){out.push(p);return out;}for(let j=1;j<=Math.min(t,4);j++)orderedComps(t-j,p.concat(j),out);return out;}
function orders(s){let o=[];let pairs=[];for(let i=0;i<s;i++)for(let j=i+1;j<s;j++)pairs.push([i,j]);for(let w=0;w<3**pairs.length;w++){let reach=Array.from({length:s},(_,i)=>1<<i);let u=w;for(let [i,j]of pairs){let r=u%3;u=Math.floor(u/3);if(r===1)reach[i]|=1<<j;if(r===2)reach[j]|=1<<i;}let good=true;for(let i=0;i<s;i++)for(let j=0;j<s;j++)if(reach[i]>>j&1)if((reach[i]&reach[j])!==reach[j])good=false;if(good)o.push(reach);}return o;}
function*prod(s,idx=0,ls=[]){if(idx===s.length){yield ls;return;}for(let q of tab[s[idx]])yield*prod(s,idx+1,ls.concat([q]));}
let tab={};for(let i=1;i<=4;i++)tab[i]=orders(i);
function bank(reach){let n=reach.length,o=[];for(let x=0;x<1<<n;x++){let ok=true;for(let i=0;i<n;i++)if(x>>i&1)if((x&reach[i])!==reach[i])ok=false;if(ok)o.push(x);}return o;}
function cover(reach){return reach.map((r,i)=>{let s=r&~(1<<i);for(let j=0;j<reach.length;j++)if(j!==i&&(r>>j&1))s&=~(reach[j]&~(1<<j));return s;});}
function closure(c){let r=c.map((x,i)=>x|1<<i);for(let k=0;k<r.length;k++)for(let i=0;i<r.length;i++)if(r[i]>>k&1)r[i]|=r[k];return r;}
function check(c,m){if(!c)throw Error(m);}
let result={combinedOrders:0,blockFibers:0,states:0,positiveTraces:0,traceProjectionChecks:0,disjointProjectionChecks:0,coverRestrictionChecks:0};
for(let t=1;t<=6;t++)for(let sizes of orderedComps(t))for(let blocks of prod(sizes)){
 let R=[],offset=0, specs=[];
 for(let i=0;i<blocks.length;i++){let s=sizes[i],mask=(1<<s)-1,tail=((1<<t)-1)^((1<<(offset+s))-1);specs.push({o:offset,s,mask,tail,r:blocks[i]});for(let x of blocks[i])R.push(x<<offset|tail);offset+=s;}
 let W=bank(R), C=cover(R), fibers=[], allSet=0n, tm=new Map(W.map((x,j)=>[x,1n<<BigInt(j)]));
 result.combinedOrders++;result.states+=W.length;
 for(let {o,s,mask,tail,r}of specs){
  let kept=C.slice(o,o+s).map(x=>(x>>o)&mask);
  check(closure(kept).every((x,j)=>x===r[j]),"cover restriction");
  result.coverRestrictionChecks++;
  let xs=bank(r).map(x=>(x<<o)|tail);
  check(xs.every(x=>tm.has(x)),"fiber feasible");
  let f=xs.reduce((a,x)=>a|tm.get(x),0n);allSet|=f;
  fibers.push({o,s,mask,tail,r,xs,f});result.blockFibers++;
 }
 check(allSet===((1n<<BigInt(W.length))-1n),"fiber cover");
 let traces=[];
 for(let z=0;z<3**t;z++){
  let u=z,yes=0,no=0;for(let i=0;i<t;i++){let a=u%3;u=Math.floor(u/3);if(a===1)yes|=1<<i;if(a===2)no|=1<<i;}
  let g=0n;for(let x of W)if((x&yes)===yes&&(x&no)===0)g|=tm.get(x);
  if(g===0n)continue;result.positiveTraces++;traces.push(g);
  for(let {o,s,mask,tail,xs,f}of fibers){let intersect=g&f;let yp=(yes>>o)&mask,np=(no>>o)&mask;let projected=xs.reduce((a,x)=>{let p=(x>>o)&mask;return a|((p&yp)===yp&&(p&np)===0?tm.get(x):0n)},0n);let compatible=((yes&~(mask<<o))&tail)===(yes&~(mask<<o))&&((no&~(mask<<o))&tail)===0;check(intersect===(compatible?projected:0n),"trace projection");result.traceProjectionChecks++;}
 }
 // Deduplicate trace identities; disjointness of nonempty traces after restriction is literal intersection.
 let distinct=[...new Set(traces)];
 for(let i=0;i<distinct.length;i++)for(let j=0;j<i;j++)if(!(distinct[i]&distinct[j]))for(let {f}of fibers){check(!((distinct[i]&f)&(distinct[j]&f)),"disjoint projection");result.disjointProjectionChecks++;}
}
console.log(JSON.stringify({labeledOrders:Object.values(tab).map(x=>x.length),...result},null,2));