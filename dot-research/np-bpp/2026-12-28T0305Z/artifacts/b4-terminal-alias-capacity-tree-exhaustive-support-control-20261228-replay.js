// Pure finite abstract support and degree-capacity checks.
const result = (()=>{
let count={supports:0,instances:0,words:0,contradictions:0,forcedInstances:0,signedAliases:0,deficientInstances:0,crossHubPairInstances:0,capacityCases:0,capacityFeasible:0};
function part(n){let a=[];function go(v,g,k){if(v===n){a.push(g.slice());return}for(let i=0;i<=k;i++){g[v]=i;go(v+1,g,Math.max(k,i+1))}}go(0,[],0);return a}
function DSU(n){let p=Array.from({length:n},(_,i)=>i),o=Array(n).fill(0);function f(i){if(p[i]===i)return[i,0];const[r,s]=f(p[i]);o[i]^=s;p[i]=r;return[r,o[i]]}
function union(i,j,d){const[a,b]=f(i),[c,e]=f(j);if(a===c)return(b^e)===d;p[c]=a;o[c]=b^e^d;return true}return{f,union}}
function tree(cap){let k=cap.length;if(k<=1)return[];if(cap.reduce((a,b)=>a+b,0)<2*(k-1))return null;let d=Array(k).fill(1),s=[],q=k-2;for(let i=0;i<k;i++){let z=Math.min(q,cap[i]-1);for(let a=0;a<z;a++)s.push(i);q-=z;d[i]+=z}let out=[];function link(a,b){if(a===b||d[a]<=0||d[b]<=0)throw Error("bad tree");d[a]--;d[b]--;out.push([a,b])}for(const j of s)link(d.findIndex(x=>x===1),j);const t=d.map((x,i)=>x===1?i:-1).filter(i=>i>=0);if(t.length!==2)throw Error("bad tail");link(...t);return out}
function plan(S,g,n){let ref=S[0],cl=[],off=[],classes=[],signatures=new Map,forced=-1;
for(let p=0;p<n;p++){const b=ref>>p&1;off[p]=b;let sig=0;for(let j=0;j<S.length;j++)if((S[j]>>p&1)^b)sig|=1<<j;
if(!signatures.has(sig)){signatures.set(sig,classes.length);classes.push([])}let c=signatures.get(sig);cl[p]=c;classes[c].push(p);if(!sig)forced=c}
const U=DSU(classes.length);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(g[i]===g[j]&&!U.union(cl[i],cl[j],off[i]^off[j]))return{bad:true,pins:[],pairs:[],def:[],forced:forced>=0,signed:false};
const comp=new Map,coff=[],root=[];
for(let c=0;c<classes.length;c++){const[r,o]=U.f(c);coff[c]=o;root[c]=r;if(!comp.has(r))comp.set(r,[]);comp.get(r).push(c)}
const pairs=[],pins=[],def=[];function fix(a,t){return a.flatMap(c=>classes[c].map(p=>[p,t^coff[c]^off[p]]))}
for(const[r,a]of comp){if(forced>=0&&r===root[forced]){pins.push(...fix(a,coff[forced]));continue}let tr=tree(a.map(c=>classes[c].length));if(tr===null){def.push(a);continue}const pp=a.map(c=>classes[c].slice());for(const[i,j]of tr){let p=pp[i].pop(),q=pp[j].pop();if(p===undefined||q===undefined)throw Error("capacity");pairs.push([p,q,coff[cl[p]]^coff[cl[q]]^off[p]^off[q]])}}
const branches=[];function visit(i,a){if(i===def.length){branches.push(a);return}for(let t=0;t<2;t++)visit(i+1,a.concat(fix(def[i],t)))}visit(0,pins);
return{bad:false,pairs,branches,forced:forced>=0,signed:classes.some(a=>new Set(a.map(p=>off[p])).size>1),def:def.length,cross:pairs.some(([p,q])=>g[p]!==g[q])}
}
for(let n=1;n<=4;n++){const P=part(n),N=1<<n,limit=1<<N;for(let m=1;m<limit;m++){let S=[];for(let x=0;x<N;x++)if(m>>x&1)S.push(x);count.supports++;for(const g of P){count.instances++;const plan0=plan(S,g,n);if(plan0.bad)count.contradictions++;if(plan0.forced)count.forcedInstances++;if(plan0.signed)count.signedAliases++;if(plan0.def)count.deficientInstances++;if(plan0.cross)count.crossHubPairInstances++;
for(const x of S){let target=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(g[i]===g[j]&&((x>>i^x>>j)&1))target=false;let ok=false;if(!plan0.bad&&plan0.pairs.every(([i,j,d])=>((x>>i^x>>j)&1)===d)&&plan0.branches.some(br=>br.every(([i,d])=>(x>>i&1)===d)))ok=true;if(ok!==target)throw Error("certificate mismatch");count.words++}}}}
// Independent Prüfer enumeration tests degree-cap criterion for all capacities in {1,2,3} up to k=6.
for(let k=2;k<=6;k++){const allDeg=[];function seq(len,d){if(len===k-2){allDeg.push(d.slice());return}for(let i=0;i<k;i++){d[i]++;seq(len+1,d);d[i]--}}seq(0,Array(k).fill(1));function caps(i,a){if(i<k){for(let c=1;c<=3;c++){a[i]=c;caps(i+1,a)}return}const exists=allDeg.some(d=>d.every((x,j)=>x<=a[j])),tr=tree(a);if((tr!==null)!==exists)throw Error("capacity criterion");if(tr){let d=Array(k).fill(0),U=DSU(k);for(const[u,v]of tr){d[u]++;d[v]++;if(U.f(u)[0]===U.f(v)[0])throw Error("cycle");U.union(u,v,0)}if(tr.length!==k-1||d.some((x,j)=>x>a[j]))throw Error("bad spanning tree");count.capacityFeasible++}count.capacityCases++}caps(0,[])}
return count
})();
if(typeof module!=="undefined")module.exports=result;
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
