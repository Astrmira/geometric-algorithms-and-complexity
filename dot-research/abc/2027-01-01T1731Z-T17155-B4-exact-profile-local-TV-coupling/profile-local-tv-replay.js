
const pop=x=>{let n=0;while(x){n+=x&1;x>>=1}return n};
function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
function fac(n){let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z}
function comp(n,k){let out=[];function f(a,b){if(a.length===k-1){out.push(a.concat(b));return}for(let i=0;i<=b;i++)f(a.concat(i),b-i)}f([],n);return out}
function words(b){let a=b.slice(),n=b.reduce((s,x)=>s+x,0),out=[];function f(v){if(v.length===n){out.push(v);return}for(let i=0;i<a.length;i++)if(a[i]){a[i]--;f(v.concat(i));a[i]++}}f([]);return out}
function subset(ids,k){let out=[];function f(from,a){if(a.length===k){out.push(a);return}for(let j=from;j<ids.length;j++)f(j+1,a.concat(ids[j]))}f(0,[]);return out}
function directGraphs(){
 let examples=[{r:3,L:3,out:4,edges:[[0,1,2],[0,1,3]]},{r:3,L:4,out:4,edges:[[0,1,2],[1,2,3],[0,2,3]]},{r:3,L:4,out:5,edges:[[0,1,2],[2,3,4],[0,3,4]]},{r:2,L:5,out:4,edges:[[0,1,2],[0,1,2],[1,2,3]]}];
 let records=[],checks=0,neigh=0;
 for(let ex of examples){let n=ex.out+ex.L+3*ex.r,graph=ex.edges.map(a=>a.reduce((s,v)=>s|(1<<v),0)),all=graph.slice();
 for(let i=0;i<ex.r;i++)all.push(7<<(ex.out+ex.L+3*i));
 let maps=new Map(),total=0n;
 for(let mask=0;mask<2**n;mask++){let types=[0,0,0,0];for(let g of all)types[pop(mask&g)]++;if(types[0])continue;
  let key=[pop(mask),...types.slice(1)].join(","),o=mask&((1<<ex.out)-1);if(!maps.has(key))maps.set(key,new Map());let M=maps.get(key);M.set(o,(M.get(o)||0n)+1n);total++}
 for(let [key,M] of maps){let target=key.split(",").map(Number);for(let o=0;o<2**ex.out;o++){
  let b=target.slice(1),cover=true;for(let g of graph){let j=pop(o&g);if(!j){cover=false;break}b[j-1]--}
  let C=0n;
  if(cover&&b.every(v=>v>=0)&&b.reduce((s,v)=>s+v,0)===ex.r){let a=target[0]-pop(o)-b.reduce((s,v,i)=>s+v*(i+1),0);C=choose(ex.L,a)*fac(ex.r)/b.reduce((s,v)=>s*fac(v),1n)*3n**BigInt(b[0]+b[1])}
  if(C!==(M.get(o)||0n))throw Error("reservoir count mismatch");checks++;
 }}
 let keys=Array.from(maps.keys()).map(k=>k.split(",").map(Number));for(let i=0;i<keys.length;i++)for(let j=0;j<i;j++){let a=keys[i],b=keys[j],L=a.reduce((s,x,k)=>s+Math.abs(x-b[k]),0);if(L<=3)neigh++}
 records.push({n,outside:ex.out,isolatedVertices:ex.L,isolatedSlots:ex.r,outsideSlots:graph.length,exactProfiles:maps.size,coverAssignments:total.toString()});
 }
 return{records,checks,adjacentProfiles:neigh}
}
function testCoupling(){
 let counts={slotCases:0,slotPaths:0,slotTargetChecks:0,vertexCases:0,vertexPaths:0,vertexTargetChecks:0};
 for(let n=1;n<=5;n++){
 let B=comp(n,3);
 for(let b of B)for(let d of B){let V=words(b),W=words(d),M=new Map(),sur=b.map((x,i)=>Math.max(0,x-d[i])),def=d.map((x,i)=>Math.max(0,x-b[i])),k=sur.reduce((s,x)=>s+x,0),fills=words(def);
  for(let v of V){
   let choices=sur.map((m,i)=>subset(v.map((x,j)=>[x,j]).filter(([x])=>x===i).map(([,j])=>j),m));
   function loop(i,ids){if(i===3){for(let fill of fills){let w=v.slice();for(let j=0;j<ids.length;j++)w[ids[j]]=fill[j];let key=w.join(",");if(w.reduce((s,x,j)=>s+Number(x!==v[j]),0)!==k)throw Error("changed count");M.set(key,(M.get(key)||0)+1);counts.slotPaths++}return}for(let c of choices[i])loop(i+1,ids.concat(c))}
   loop(0,[]);
  }let expected=M.get(W[0].join(","));if(!expected||M.size!==W.length)throw Error("slot support");
  for(let w of W){if(M.get(w.join(","))!==expected)throw Error("slot uniform");counts.slotTargetChecks++}
  counts.slotCases++;
 }
 }
 for(let n=1;n<=8;n++)for(let a=0;a<=n;a++)for(let b=0;b<=n;b++){
 let S=subset(Array.from({length:n},(_,i)=>i),a),T=subset(Array.from({length:n},(_,i)=>i),b),M=new Map();
 for(let v of S){let pool=Array.from({length:n},(_,i)=>i).filter(i=>a<=b?!v.includes(i):v.includes(i));
  for(let chosen of subset(pool,Math.abs(b-a))){let w=a<=b?v.concat(chosen):v.filter(x=>!chosen.includes(x));w.sort((a,b)=>a-b);let k=w.join(",");M.set(k,(M.get(k)||0)+1);counts.vertexPaths++}}
 let expected=M.get(T[0].join(","));if(!expected||M.size!==T.length)throw Error("vertex support");for(let w of T){if(M.get(w.join(","))!==expected)throw Error("vertex uniform");counts.vertexTargetChecks++}counts.vertexCases++;
 }
 return counts;
}
function run(){return {graphs:directGraphs(),exactCoupling:testCoupling()}}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
