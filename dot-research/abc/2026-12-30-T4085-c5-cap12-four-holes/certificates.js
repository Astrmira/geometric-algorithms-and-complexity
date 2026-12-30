
function minimalHoleCertificates(A,D,H,k,storage){
 let B=storage.B,G=targetForcedBank(A,B,k,H===null?null:[H]),rel=storage.rel,inc=storage.inc,N=A.I.length,visited=Array.from({length:k+1},()=>new Set),stats={H,k,seeds:G.sets.length,seedHist:G.hist,seedRows:G.rowCount,nodes:0,bySize:{},hitPruned:0,invalidLeaf:0,invalidBranch:0,gpChecks:0,lowerPruned:0,certPruned:0,validCount:0,certSize:{}},toggle=new Uint8Array(N),cert=[];
 function s(i){return A.signs[i]*(toggle[i]?-1:1);}
 function optsFor(X){let seen=new Set,opts=[],boundSets=[],violations=[],rem=k-X.length;for(let x of X)for(let q=0;q<660;q++){let r=inc[660*x+q];if(seen.has(r))continue;seen.add(r);let j=6*r,p=s(rel[j])*s(rel[j+1]),q0=-s(rel[j+2])*s(rel[j+3]),v=s(rel[j+4])*s(rel[j+5]);stats.gpChecks++;if(p===q0&&q0===v){let Z=[];for(let i=0;i<6;i++)if(!toggle[rel[j+i]])Z.push(rel[j+i]);if(!opts.length||Z.length<opts.length)opts=Z;if(rem<=2)violations.push(Z);if(boundSets.every(a=>a.every(i=>!Z.includes(i)))){boundSets.push(Z);if(boundSets.length>rem)return {bound:true,choices:[]};}}}
 if(!opts.length)return {valid:true,choices:[]};if(rem===1){let C0=opts.filter(x=>violations.every(v=>v.includes(x)));return C0.length?{choices:C0.map(x=>[x])}:{bound:true,choices:[]};}
 if(rem===2){let out=[];for(let y of opts){let missing=violations.filter(v=>!v.includes(y));if(!missing.length){out.push([y]);continue;}let cand=missing[0].filter(z=>missing.every(v=>v.includes(z)));for(let z of cand)if(y!==z)out.push([y,z]);}return out.length?{choices:out}:{bound:true,choices:[]};}
 return {choices:opts.map(i=>[i])};}
 function dfs(X){let key=X.length<=4?X.reduce((s,x)=>s*N+x,0):X.reduce((s,x)=>(s<<13n)|BigInt(x),0n);if(visited[X.length].has(key))return;visited[X.length].add(key);stats.nodes++;stats.bySize[X.length]=(stats.bySize[X.length]||0)+1;if(!G.hit(X)){stats.hitPruned++;return;}if(cert.some(Y=>Y.every(x=>X.includes(x)))){stats.certPruned++;return;}
 for(let x of X)toggle[x]=1;let r=optsFor(X);for(let x of X)toggle[x]=0;if(r.bound){if(X.length===k)stats.invalidLeaf++;else stats.lowerPruned++;return;}
 if(r.valid){stats.validCount++;cert=cert.filter(Y=>!X.every(x=>Y.includes(x)));cert.push(X);return;}
 if(X.length===k){stats.invalidLeaf++;return;}stats.invalidBranch++;for(let Q of r.choices)dfs([...X,...Q].sort((a,b)=>a-b));}
 for(let X of G.sets.sort((a,b)=>a.length-b.length))dfs(X);
 cert.sort((a,b)=>a.length-b.length||a.join(',').localeCompare(b.join(',')));for(let X of cert)stats.certSize[X.length]=(stats.certSize[X.length]||0)+1;return {stats,cert};}
function combineHoleCertificates(R,K){let A=R.map(r=>({H:r.stats.H,cert:r.cert})),seen=new Set,stats={K,nodes:0,pruned:0,best:K+1,complete:0},best=null;
 function dfs(X){let key=X.join(',');if(seen.has(key))return;seen.add(key);stats.nodes++;let need=A.filter(a=>!a.cert.some(C=>C.every(x=>X.includes(x))));if(!need.length){stats.complete++;if(X.length<stats.best){stats.best=X.length;best=X;}return;}
 let choices=need.map(a=>({H:a.H,cert:a.cert.map(C=>({C,add:C.filter(x=>!X.includes(x))})).filter(q=>X.length+q.add.length<=K&&X.length+q.add.length<stats.best)}));if(choices.some(q=>!q.cert.length)){stats.pruned++;return;}
 choices.sort((a,b)=>a.cert.length-b.cert.length);for(let q of choices[0].cert.sort((a,b)=>a.add.length-b.add.length))dfs([...X,...q.add].sort((a,b)=>a-b));}
 dfs([]);return {stats,best};}
