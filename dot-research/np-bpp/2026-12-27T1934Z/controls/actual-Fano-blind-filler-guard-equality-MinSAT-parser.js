'use strict';
// Fano NAE true NO/YES core and actual balanced exact-five equality completion.
const lines=[];for(let a=1;a<=7;a++)for(let b=a+1;b<=7;b++){let c=a^b,r=[a-1,b-1,c-1].sort((x,y)=>x-y);if(!lines.some(z=>z.join(",")===r.join(",")))lines.push(r)}
const red=lines[0],target=Array.from({length:7},(_,i)=>+red.includes(i));
function test(flip){const factors=lines.map((r,j)=>r.map((v,k)=>[v,flip&&j===0&&k===0?0:1])),sem=factors.flatMap(r=>[r,r.map(([v,b])=>[v,1-b])]),cost=x=>sem.reduce((s,r)=>s+Number(!r.some(([v,b])=>x[v]===b)),0);let opt=99,counts={};for(let w=0;w<128;w++){const x=Array.from({length:7},(_,i)=>(w>>i)&1),d=cost(x);counts[d]=(counts[d]||0)+1;opt=Math.min(opt,d)}if(opt!==Number(!flip)||cost(target)!==opt)throw Error("core");
 const owner=Array(7).fill(-1);function aug(f,seen){for(const[v]of factors[f])if(!seen[v]){seen[v]=1;if(owner[v]<0||aug(owner[v],seen)){owner[v]=f;return true}}return false}for(let f=0;f<7;f++)if(!aug(f,Array(7).fill(0)))throw Error("owner matching");
 const owned=Array(7);owner.forEach((f,v)=>owned[f]=v);const arcs=factors.map((r,i)=>{const a=r.find(([v])=>v===owned[i])[1];return r.filter(([v])=>v!==owned[i]).map(([v,b])=>[owner[v],1^a^b])});let even=0,odd=0;
 for(let s=0;s<7;s++){function dfs(v,seen,p){for(const[w,b]of arcs[v]){if(w===s){if((p^b)===0)even++;else odd++}else if(w>s&&!(seen&(1<<w)))dfs(w,seen|(1<<w),p^b)}}dfs(s,1<<s,0)}
 if((even>0)!==flip)throw Error("signed cycle");
 // Actual physical clones and forced-zero guards.
 let n=0,cl=Array.from({length:7},()=>[]),ptr=Array(7).fill(0),rows=[],x=[];for(let v=0;v<7;v++)for(let j=0;j<6;j++){cl[v].push(n++);x.push(target[v])}
 for(const r of sem)rows.push(r.map(([v,b])=>[cl[v][ptr[v]++],b]));
 let guards=[];for(let v=0;v<7;v++)for(let j=0;j<5;j++){const u=cl[v][j],w=cl[v][j+1],f=n++,fp=n++;x.push(0,0);guards.push(f,fp);rows.push([[u,0],[w,1],[f,1]],[[u,1],[w,0],[fp,1]])}
 for(const f of guards){const a=n++,b=n++,c=n++;x.push(0,0,0);rows.push([[f,0],[a,1],[b,1]],[[f,0],[a,0],[b,0]],[[f,0],[a,1],[b,0]],[[a,0],[b,1],[c,1]],[[a,0],[b,1],[c,0]])}
 n+=2;x.push(0,0);if(n!==324||rows.length!==434)throw Error("core count");
 const deg=Array.from({length:n},()=>[0,0]);for(const r of rows)for(const[v,b]of r)deg[v][b]++;const fresh=[];
 for(let v=0;v<deg.length;v++){const[a,b]=deg[v],target=a<=3&&b<=2?[3,2]:[2,3];if(a>target[0]||b>target[1])throw Error("sign");for(let s=0;s<2;s++)for(let j=deg[v][s];j<target[s];j++){const g=n++,h=n++;x.push(0,0);fresh.push(g,h);rows.push([[v,s],[g,0],[h,0]])}}
 if(fresh.length!==636)throw Error("fresh");for(let j=0;j<fresh.length;j+=3){let[u,v,w]=fresh.slice(j,j+3);rows.push([[u,1],[v,1],[w,0]],[[u,0],[v,1],[w,1]],[[u,1],[v,0],[w,0]],[[u,0],[v,0],[w,1]])}
 const fd=Array.from({length:n},()=>[0,0]);for(const r of rows)for(const[v,b]of r)fd[v][b]++;if(n!==960||rows.length!==1600||fd.some(([a,b])=>a+b!==5||Math.min(a,b)!==2)||rows.some(r=>new Set(r.map(a=>a[0])).size!==3))throw Error("not exact5");
 const bad=rows.flatMap((r,i)=>r.some(([v,b])=>x[v]===b)?[]:[i]);if(bad.length!==opt)throw Error("physical upper");
 return {signedYES:flip,semanticWords:128,semanticOptimum:opt,semanticCostHistogram:counts,ownerMatching:true,evenSimpleCycles:even,oddSimpleCycles:odd,physicalVariables:n,physicalRows:rows.length,physicalBackfillBad:bad.length,physicalBadRowIDs:bad,allPass:true,_rows:rows,_x:x,_fresh:fresh}
}

// Blind parser from actual raw rows only; no original clone/guard/factor IDs.
function parse(rows,n){
 const sorted=r=>r.slice().sort((a,b)=>a[0]-b[0]),scope=r=>sorted(r).map(([v])=>v).join(","),sign=r=>sorted(r).reduce((a,[v,b],i)=>a|(b<<i),0),inc=Array.from({length:n},()=>[]),scopes=new Map();
 rows.forEach((r,j)=>{for(const[v,b]of r)inc[v].push([j,b]);const k=scope(r);if(!scopes.has(k))scopes.set(k,[]);scopes.get(k).push(j)});
 // Match exact four-pattern support up to any permutation of the distinguished middle variable.
 const fillGroups=[];for(const [k,js]of scopes)if(js.length===4){const masks=new Set(js.map(j=>sign(rows[j])));let ok=false;for(let mid=0;mid<3;mid++){const ex=[0,1,2].filter(i=>i!==mid),want=[1<<ex[0],1<<ex[1],(1<<ex[0])|(1<<mid),(1<<ex[1])|(1<<mid)];if(want.every(x=>masks.has(x)))ok=true}if(ok)fillGroups.push([k.split(",").map(Number),js])}
 const fresh=new Set(),removed=new Set();for(const[vs,js]of fillGroups){for(const v of vs){if(fresh.has(v))throw Error("overlap filler");fresh.add(v)}for(const j of js)removed.add(j)}
 for(const v of fresh){const rem=inc[v].filter(([j])=>!removed.has(j));if(rem.length!==1||rem[0][1]!==0)throw Error("not one pad");const j=rem[0][0],fr=rows[j].filter(([u])=>fresh.has(u));if(fr.length!==2||fr.some(([u,b])=>b!==0))throw Error("bad pad");}
 for(const v of fresh)for(const[j]of inc[v])removed.add(j);
 // Detect guard triple and its unique tail pair. All checks use remaining physical row IDs.
 const remInc=v=>inc[v].filter(([j])=>!removed.has(j)),guards=[],ownedRows=new Set(),usedPriv=new Set();
 for(const[k,all]of scopes){const js=all.filter(j=>!removed.has(j));if(js.length!==3)continue;const vs=k.split(",").map(Number),counts=vs.map(v=>js.reduce((s,j)=>s+rows[j].find(x=>x[0]===v)[1],0));if(![0,1,2].every(c=>counts.includes(c)))continue;const f=vs[counts.indexOf(0)],a=vs[counts.indexOf(2)],b=vs[counts.indexOf(1)];
 const patterns=new Set(js.map(j=>[f,a,b].map(v=>rows[j].find(x=>x[0]===v)[1]).join("")));if(!["011","000","010"].every(x=>patterns.has(x)))continue;
 const cand=remInc(a).filter(([j])=>!js.includes(j)&&rows[j].some(([v,s])=>v===a&&s===0)&&rows[j].some(([v,s])=>v===b&&s===1));if(cand.length!==2)continue;
 const cs=cand.map(([j])=>rows[j].find(([v])=>v!==a&&v!==b));if(cs[0][0]!==cs[1][0]||cs[0][1]===cs[1][1])continue;const c=cs[0][0],tail=cand.map(x=>x[0]),outside=remInc(f).filter(([j])=>!js.includes(j));if(remInc(a).length!==5||remInc(b).length!==5||remInc(c).length!==2||outside.length!==1||outside[0][1]!==1)continue;
 const rr=[...js,...tail];if(rr.some(j=>ownedRows.has(j))||[f,a,b,c].some(v=>usedPriv.has(v)))throw Error("guard overlap");rr.forEach(j=>ownedRows.add(j));[f,a,b,c].forEach(v=>usedPriv.add(v));guards.push({f,a,b,c,rr,outside:outside[0][0]});
 }
 const F=new Set(guards.map(x=>x.f));for(const j of ownedRows)removed.add(j);
 const bin=[],core=[];for(let j=0;j<rows.length;j++)if(!removed.has(j)){const r=rows[j],fs=r.filter(([v])=>F.has(v));if(fs.length){if(fs.length!==1||fs[0][1]!==1)throw Error("bad guarded row");bin.push({j,r:r.filter(([v])=>!F.has(v))})}else core.push({j,r})}
 const by=new Map();for(const b of bin){const k=scope(b.r);if(!by.has(k))by.set(k,[]);by.get(k).push(b)}
 const DSU=Array.from({length:n},(_,i)=>i),find=x=>DSU[x]===x?x:find(DSU[x]);let equalities=0;
 for(const[k,L]of by){if(L.length!==2)throw Error("not equality pair");const a=sorted(L[0].r),b=sorted(L[1].r);if(a.some(([v,s],i)=>b[i][0]!==v||b[i][1]!==1-s)||a[0][1]===a[1][1])throw Error("wrong equality");DSU[find(a[0][0])]=find(a[1][0]);equalities++}
 const semanticRoots=[...new Set(core.flatMap(({r})=>r.map(([v])=>find(v))))].sort((a,b)=>a-b),rid=new Map(semanticRoots.map((v,i)=>[v,i])),pairs=new Map();for(const{j,r}of core){const rr=r.map(([v,b])=>[rid.get(find(v)),b]),k=scope(rr);if(!pairs.has(k))pairs.set(k,[]);pairs.get(k).push({j,r:rr})}
 const factors=[];for(const[k,L]of pairs){if(L.length!==2)throw Error("not NAE pair");const a=sorted(L[0].r),b=sorted(L[1].r);if(a.some(([v,s],i)=>b[i][0]!==v||b[i][1]!==1-s))throw Error("not complementary");factors.push(a)}
 const own=Array(semanticRoots.length).fill(-1);function aug(f,seen){for(const[v]of factors[f])if(!seen[v]){seen[v]=1;if(own[v]<0||aug(own[v],seen)){own[v]=f;return true}}return false}
 for(let i=0;i<factors.length;i++)if(!aug(i,Array(own.length).fill(0)))throw Error("owner Hall");
 const o=Array(factors.length);own.forEach((f,v)=>{if(f>=0)o[f]=v});const arcs=factors.map((r,i)=>{const a=r.find(([v])=>v===o[i])[1];return r.filter(([v])=>v!==o[i]).map(([v,b])=>[own[v],1^a^b])});
 const reach=arcs.map((a,s)=>{const Q=[s],seen=new Set(Q);for(let i=0;i<Q.length;i++)for(const[w]of arcs[Q[i]])if(w>=0&&!seen.has(w)){seen.add(w);Q.push(w)}return seen});
 const visited=new Set(),sinks=[];let badSinks=0;for(let s=0;s<arcs.length;s++)if(!visited.has(s)){const C=[...reach[s]].filter(v=>reach[v].has(s));C.forEach(v=>visited.add(v));if(C.every(v=>arcs[v].every(([w])=>C.includes(w)))){let even=false;for(const u of C){function dfs(v,seen,p){for(const[w,b]of arcs[v]){if(w===u){if((p^b)===0)even=true}else if(w>u&&C.includes(w)&&!seen.has(w)){const z=new Set(seen);z.add(w);dfs(w,z,p^b)}}}dfs(u,new Set([u]),0)}sinks.push({size:C.length,even});if(!even)badSinks++}}
 return {fillerTriples:fillGroups.length,guards:guards.length,equalities,corePhysicalRows:core.length,semanticRoots:semanticRoots.length,NAEFactors:factors.length,sinks,badSinks,allPass:true}
}
const no=test(false),yes=test(true);function check(x){const p=parse(x._rows,x.physicalVariables);if(p.badSinks!==x.semanticOptimum)throw Error("physical opt mismatch");return {...p,physicalBad:x.physicalBackfillBad}}
const mixed=no._rows.concat(no._rows.map(r=>r.map(([v,b])=>[v+960,b])));let a=no._fresh[0],b=a+960;
// Exchange one filler label between disjoint modules only in its four filler rows, not pad.
for(let j=0;j<mixed.length;j++){const local=j%1600;if(local>=434+318){mixed[j]=mixed[j].map(([v,s])=>[v===a?b:v===b?a:v,s])}}
const m=parse(mixed,1920);if(m.badSinks!==2)throw Error("mixed optimum");const x=no._x.concat(no._x),bad=mixed.filter(r=>!r.some(([v,b])=>x[v]===b)).length;if(bad!==2)throw Error("mixed upper");
const out={NO:check(no),YES:check(yes),twoNO:{...m,physicalBackfillBad:bad},allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
