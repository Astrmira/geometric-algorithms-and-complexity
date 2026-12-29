/* Standalone finite replay; no raw data. Node.js or any modern JS. */
const fixtures=[
{n:6,checks:[[2,0,4],[3,4,5],[4,1,2],[3,1,5],[4,1,3],[5,4,2],[5,2,1],[0,3,5],[0,2,3],[0,2,1],[1,5,0],[0,3,4]],coset:3563,dist:3},
{n:8,checks:[[5,2,1],[2,3,6],[6,2,7],[3,4,2],[6,5,7],[5,4,1],[2,0,1],[4,1,0],[0,2,3],[0,7,4],[5,3,7],[7,5,4],[3,1,0],[6,0,1],[7,3,6],[5,6,4]],coset:17228,dist:4},
{n:10,checks:[[9,8,0],[6,5,7],[3,2,1],[7,0,8],[0,1,4],[5,3,8],[9,8,6],[9,0,2],[6,4,9],[5,2,4],[0,9,3],[5,1,6],[7,0,3],[6,7,4],[3,2,5],[8,7,1],[4,3,2],[6,7,9],[1,5,8],[1,2,4]],coset:384170,dist:5}
];
function assert(x,m){if(!x)throw Error(m)}
let rng=0x123498;function rand(n){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return(rng>>>0)%n}
function parity(x){let b=0;while(x){x&=x-1;b^=1}return b}
function build(cs,a){
 let next=0,C=[],net=[],payload=[],groups=Array.from({length:cs.checks.length},()=>Array(3));
 const alloc=()=>next++;
 const clause=(vars,forbid)=>{assert(new Set(vars).size===3,"improper");let id=C.length;C.push({vars,forbid});return id};
 let occ=Array.from({length:cs.n},()=>[]);cs.checks.forEach((v,j)=>v.forEach((x,l)=>occ[x].push({j,l})));
 for(let vi=0;vi<cs.n;vi++){let d=occ[vi].length,T=[],E=[],adj=[];const tv=()=>{let i=T.length;T.push(i);adj.push([]);return i};const te=(a,b)=>{E.push([a,b]);adj[a].push(b);adj[b].push(a)};
 let spine=Array.from({length:d},tv),G=[];for(let i=1;i<d;i++)te(spine[i-1],spine[i]);
 for(let i=0;i<d;i++){let r=tv(),child=[tv(),tv()],leaves=[tv(),tv(),tv(),tv()];te(spine[i],r);for(let j=0;j<2;j++){te(r,child[j]);for(let k=0;k<2;k++)te(child[j],leaves[2*j+k])}G.push({r,child,leaves,check:occ[vi][i].j,slot:occ[vi][i].l})}
 let port=[],nodes=[];for(let i=0;i<T.length;i++){if(adj[i].length===3){let m=new Map;for(let j of adj[i]){let p=alloc();m.set(j,p);nodes.push(p)}port.push(m)}else{let p=alloc();nodes.push(p);port.push(p)}}
 function pv(i,j){let m=port[i];return typeof m==="number"?m:m.get(j)}
 let arcs=[];function arc(a,b){let z=alloc(),p=alloc(),q=alloc(),ids=[];ids.push(clause([a,b,z],[1,0,0]));for(let x=0;x<2;x++)for(let y=0;y<2;y++)ids.push(clause([z,p,q],[1,x,y]));arcs.push({a,b,z,p,q,ids})}
 for(let [i,j]of E){arc(pv(i,j),pv(j,i));arc(pv(j,i),pv(i,j))}
 for(let i=0;i<T.length;i++)if(adj[i].length===3){let A=adj[i];for(let j=0;j<3;j++)arc(pv(i,A[j]),pv(i,A[(j+1)%3]))}
 for(let g of G){g.ids=g.leaves.map(i=>port[i]);groups[g.check][g.slot]=g.ids}
 assert(nodes.length===92&&arcs.length===160&&d===6,"counts");net.push({T,E,adj,G,port,nodes,arcs})
 }
 for(let j=0;j<cs.checks.length;j++){let p=[];for(let r=0;r<4;r++){let b1=r>>1,b2=r&1,b3=1^((a>>j)&1)^b1^b2;p.push(clause(groups[j].map(g=>g[r]),[b1,b2,b3]))}payload.push(p)}
 assert(C.length===808*cs.n&&next===572*cs.n,"global counts");
 let inc=Array.from({length:next},()=>[]),signed=new Set;
 C.forEach((c,i)=>{c.vars.forEach(v=>inc[v].push(i));let s=c.vars.map((v,j)=>[v,c.forbid[j]]).sort((a,b)=>a[0]-b[0]).map(x=>x.join(":")).join();assert(!signed.has(s),"duplicate");signed.add(s)});
 assert(inc.every(x=>x.length<=5&&x.length>0),"occurrences");
 let Q=[0],sv=new Set(Q),sc=new Set;for(let i=0;i<Q.length;i++)for(let j of inc[Q[i]])if(!sc.has(j)){sc.add(j);for(let v of C[j].vars)if(!sv.has(v)){sv.add(v);Q.push(v)}}assert(sc.size===C.length,"connected");
 return{cs,a,next,C,net,groups,payload,inc}
}
function costClause(F,A,j){let c=F.C[j];return c.vars.every((v,i)=>A[v]===c.forbid[i])?1:0}
function active(e,A){return A[e.a]===1&&A[e.b]===0}
function eqCost(F,A){let sum=0;for(let g of F.net)for(let e of g.arcs)for(let j of e.ids)sum+=costClause(F,A,j);return sum}
function transform(F,A,sel,flip){
 let B=new Uint8Array(F.next);
 for(let vi=0;vi<F.net.length;vi++){let g=F.net[vi],perm=g.T.slice(),s=(flip>>vi)&1;
 for(let h of g.G){if(!sel.has(h.check))continue;let v=F.cs.checks[h.check],mask=(((flip>>v[0])&1)<<1)|((flip>>v[1])&1);for(let j=0;j<2;j++)perm[h.child[j]]=h.child[j^(mask>>1)];for(let r=0;r<4;r++)perm[h.leaves[r]]=h.leaves[r^mask]}
 for(let i=0;i<g.T.length;i++){let p=g.port[i],j=perm[i];if(typeof p==="number")B[g.port[j]]=A[p]^s;else for(let [z,v]of p)B[g.port[j].get(perm[z])]=A[v]^s}
 for(let [i,j]of g.E)assert(g.adj[perm[i]].includes(perm[j]),"tree automorphism");
 let ar0=[[],[]],ar1=[[],[]];for(let e of g.arcs){ar0[Number(active(e,A))].push(e);ar1[Number(active(e,B))].push(e)}
 for(let c=0;c<=1;c++){assert(ar0[c].length===ar1[c].length,"Euler");for(let j=0;j<ar0[c].length;j++){let a=ar0[c][j],b=ar1[c][j];B[b.z]=A[a.z];B[b.p]=A[a.p];B[b.q]=A[a.q]}}
 }return B
}
function moments(F){
 let M=F.C.length,A=F.C.map((c,i)=>new Set([i]));for(let list of F.inc)for(let i of list)for(let j of list)A[i].add(j);
 function joint(indices,scale){let a=new Map;for(let j of indices){let c=F.C[j];for(let i=0;i<3;i++){let v=c.vars[i],b=c.forbid[i];if(a.has(v)&&a.get(v)!==b)return 0;a.set(v,b)}}return scale/(1<<a.size)}
 let var64=0n;for(let i=0;i<M;i++)for(let j of A[i])var64+=BigInt(joint([i,j],64)-1);
 let triples=new Set;for(let i=0;i<M;i++)for(let j of A[i]){let U=new Set([...A[i],...A[j]]);for(let k of U)triples.add([i,j,k].sort((a,b)=>a-b).join(","))}
 let third512=0n;for(let key of triples){let [i,j,k]=key.split(",").map(Number),mult=i===k?1:i===j||j===k?3:6;third512+=BigInt(mult*(joint([i,j,k],512)-joint([i,j],64)-joint([i,k],64)-joint([j,k],64)+2))}
 return {mean8:M,var64:var64.toString(),third512:third512.toString(),triples:triples.size}
}
// Blind solver uses ONLY signed clause list and variable count.
function blind(C,n){
 let inc=Array.from({length:n},()=>[]),scope=new Map;C.forEach((c,i)=>{c.vars.forEach(v=>inc[v].push(i));let k=c.vars.slice().sort((a,b)=>a-b).join();let a=scope.get(k)||[];a.push(i);scope.set(k,a)});
 let removed=new Set,privateVars=new Set,arcs=[],quartets=0;
 for(let ids of scope.values())if(ids.length===4){let vars=C[ids[0]].vars,can=[];
 for(let z of vars){let pq=vars.filter(v=>v!==z),S=new Set(ids.map(i=>pq.map(v=>C[i].forbid[C[i].vars.indexOf(v)]).join()));if(ids.every(i=>C[i].forbid[C[i].vars.indexOf(z)]===1)&&S.size===4&&inc[z].length===5&&pq.every(v=>inc[v].length===4)){let e=inc[z].find(i=>!ids.includes(i)),c=C[e],other=c.vars.filter(v=>v!==z),a=other.find(v=>c.forbid[c.vars.indexOf(v)]===1),b=other.find(v=>c.forbid[c.vars.indexOf(v)]===0);if(c.forbid[c.vars.indexOf(z)]===0&&a!==undefined&&b!==undefined)can.push({z,pq,e,a,b})}}
 if(can.length>1)return {status:"UNKNOWN"};if(can.length===1){let w=can[0];if([w.z,...w.pq].some(x=>privateVars.has(x))||[...ids,w.e].some(x=>removed.has(x)))return {status:"UNKNOWN"};[w.z,...w.pq].forEach(v=>privateVars.add(v));for(let i of [...ids,w.e])removed.add(i);arcs.push([w.a,w.b]);quartets++}}
 if(arcs.some(a=>a.some(v=>privateVars.has(v))))return {status:"UNKNOWN"};
 let adj=Array.from({length:n},()=>[]),rev=Array.from({length:n},()=>[]);for(let[a,b]of arcs){adj[a].push(b);rev[b].push(a)}
 let seen=new Set,order=[];function dfs(i){if(seen.has(i))return;seen.add(i);for(let j of adj[i])dfs(j);order.push(i)}for(let i=0;i<n;i++)if(!privateVars.has(i))dfs(i);
 let label=Array(n).fill(-1),rank=0;function dfs2(i){if(label[i]>=0)return;label[i]=rank;for(let j of rev[i])dfs2(j)}for(let i=order.length-1;i>=0;i--)if(label[order[i]]<0){dfs2(order[i]);rank++}
 if(arcs.some(([a,b])=>label[a]!==label[b]))return {status:"UNKNOWN"};
 let bank=new Map;for(let i=0;i<C.length;i++)if(!removed.has(i)){let c=C[i];if(c.vars.some(v=>privateVars.has(v)))return {status:"UNKNOWN"};let V=[...new Set(c.vars.map(v=>label[v]))].sort((a,b)=>a-b),k=V.join(),a=bank.get(k)||{V,clauses:[]};a.clauses.push(c);bank.set(k,a)}
 let equations=[];for(let{V,clauses}of bank.values()){let S=[];for(let x=0;x<1<<V.length;x++)if(clauses.every(c=>!c.vars.every((v,i)=>((x>>V.indexOf(label[v]))&1)===c.forbid[i])))S.push(x);if(!S.length)return {status:"NO",quartets,rank,groups:bank.size};
 let normals=[];for(let h=1;h<1<<V.length;h++){let b=parity(h&S[0]);if(S.every(x=>parity(h&x)===b))normals.push([h,b])}let A=[];for(let x=0;x<1<<V.length;x++)if(normals.every(([h,b])=>parity(h&x)===b))A.push(x);if(A.length!==S.length)return {status:"UNKNOWN",quartets,rank,groups:bank.size};for(let[h,b]of normals){let a=0n;for(let j=0;j<V.length;j++)if((h>>j)&1)a|=1n<<BigInt(V[j]);equations.push([a,b])}}
 let piv=new Map;for(let[a,b]of equations){for(let j=0;j<rank;j++)if(a&(1n<<BigInt(j))){if(piv.has(j)){let[c,d]=piv.get(j);a^=c;b^=d}else{piv.set(j,[a,b]);break}}if(a===0n&&b)return{status:"NO",quartets,rank,groups:bank.size}}
 let sol=0n;function bp(x){let z=0;while(x){x&=x-1n;z^=1}return z}for(let j=rank-1;j>=0;j--)if(piv.has(j)){let[a,b]=piv.get(j);if(bp(a&sol)!==b)sol|=1n<<BigInt(j)}
 let x=new Uint8Array(n);for(let i=0;i<n;i++)if(label[i]>=0)x[i]=Number((sol>>BigInt(label[i]))&1n);
 assert(C.every(c=>!c.vars.every((v,j)=>x[v]===c.forbid[j])),"blind witness failed");return{status:"YES",quartets,rank,groups:bank.size}
}
function main(){let out={fixtures:[],subsetCount:0,eqChecks:0,payloadChecks:0,inverseChecks:0,blindTests:0,unknownControls:0};
 for(let cs of fixtures){cs.m=cs.checks.length;cs.masks=cs.checks.map(v=>v.reduce((s,x)=>s^(1<<x),0));let F=build(cs,0),G=build(cs,cs.coset),mf=moments(F),mg=moments(G);assert(JSON.stringify(mf)===JSON.stringify(mg),"moment mismatch");
 function subsets(i,B){if(B.length){let S=new Set(B),flip=-1;for(let x=0;x<1<<cs.n;x++)if(B.every(j=>parity(cs.masks[j]&x)===((cs.coset>>j)&1))){flip=x;break}assert(flip>=0,"flip absent");out.subsetCount++;let A=Uint8Array.from({length:F.next},()=>rand(2)),D=transform(F,A,S,flip),C=transform(G,D,S,flip);assert(C.every((v,j)=>v===A[j]),"inverse");out.inverseChecks+=F.next;
 assert(eqCost(F,A)===eqCost(G,D),"eq cost");out.eqChecks+=F.C.length+G.C.length-8*cs.m;
 for(let j of B){let x=cs.checks[j],mask=(((flip>>x[0])&1)<<1)|((flip>>x[1])&1);for(let l=0;l<4;l++){assert(costClause(F,A,F.payload[j][l])===costClause(G,D,G.payload[j][l^mask]),"payload");out.payloadChecks++}}}if(B.length>=3)return;for(let j=i;j<cs.m;j++)subsets(j+1,[...B,j])}subsets(0,[]);
 let yes=blind(F.C,F.next),no=blind(G.C,G.next);assert(yes.status==="YES"&&no.status==="NO","blind pair");out.blindTests+=2;
 let pert=F.C.filter((_,i)=>i!==F.payload[0][0]),u=blind(pert,F.next);assert(u.status==="UNKNOWN","nonaffine fallback");out.unknownControls++;
 out.fixtures.push({n:cs.n,vars:F.next,clauses:F.C.length,moments:mf,yes,no,perturbed:u.status});
 }
 return out
}
const result=main(); if(typeof console!=="undefined")console.log(JSON.stringify(result));