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
 return {signedYES:flip,semanticWords:128,semanticOptimum:opt,semanticCostHistogram:counts,ownerMatching:true,evenSimpleCycles:even,oddSimpleCycles:odd,physicalVariables:n,physicalRows:rows.length,physicalBackfillBad:bad.length,physicalBadRowIDs:bad,allPass:true}
}
const o=[test(false),test(true)];if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
