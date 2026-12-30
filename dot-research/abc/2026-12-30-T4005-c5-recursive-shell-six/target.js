
function targetForcedBank(A,B,k,only=null){
 let base=B.F5.filter((m,i)=>!B.cov[i]&&(!only||only.includes(m))),targets=[...new Set(base.flatMap(m=>{let L=Array.from({length:16},(_,i)=>i).filter(i=>m>>i&1);return [...C(5,3)].map(J=>mask(J.map(i=>L[i])));} ))],bank=new Map,hist={},rowCount=0,want=B.rows.map(R=>new Set(targets.map(t=>t&~R.m)));
 for(let R of B.rows)for(let t of targets){let desired=t&~R.m;for(let p of [0,1]){let I=p?(65535^R.m^R.I):R.I,delta=I^desired,l=pc(delta)+p;if(l>k)continue;rowCount++;let L=Array.from({length:16},(_,i)=>i).filter(i=>delta>>i&1).map(i=>A.ids[R.m|1<<i]);if(p)L.push(A.ids[R.m|1<<16]);L.sort((a,b)=>a-b);let key=L.join(',');if(!bank.has(key)){bank.set(key,L);hist[l]=(hist[l]||0)+1;}}}
 function hit(X){let map=new Map;for(let x of X)for(let [r,m] of B.affected[x])map.set(r,(map.get(r)||0)^m);for(let [r,m] of map)if(want[r].has(B.rows[r].I^m))return true;return false;}
 return {base,targets,sets:[...bank.values()],hist,rowCount,hit};}
function gpIncidence(A){
 let rel=new Int16Array(680680*6),inc=new Int32Array(A.I.length*660),pos=new Int16Array(A.I.length),i=0;
 for(let J of C(A.n,3)){let Sm=mask(J),L=Array.from({length:A.n},(_,j)=>j).filter(j=>!(Sm>>j&1));for(let K of C(L.length,4)){let R=gpRelation(A.ids,Sm,K.map(j=>L[j]));for(let [k,x] of R.entries()){rel[6*i+k]=x;inc[660*x+pos[x]++]=i;}i++;}}
 assert(i===680680&&Array.from(pos).every(x=>x===660),'full GP incidence');
 return {rel,inc};
}
function targetShell(A,D,k){
 let B=flipTraceBank(A),G=targetForcedBank(A,B,k),{rel,inc}=gpIncidence(A),N=A.I.length,visited=new Set,valid=[],low=[],stats={k,seeds:G.sets.length,seedHist:G.hist,seedRows:G.rowCount,nodes:0,bySize:{},gpChecks:0,hitPruned:0,invalidLeaf:0,invalidBranch:0,validBranch:0,validCount:0,validHist:{},validSize:{},affValid:0,min:7,mutations:0};
 let toggle=new Uint8Array(N);
 function Rsign(r){let i=6*r,a=rel[i],b=rel[i+1],c=rel[i+2],d=rel[i+3],e=rel[i+4],f=rel[i+5],s=x=>A.signs[x]*(toggle[x]?-1:1);return [s(a)*s(b),-s(c)*s(d),s(e)*s(f)];}
 function findBad(X){for(let x of X)for(let i=0;i<660;i++){let r=inc[660*x+i],s=Rsign(r);stats.gpChecks++;if(!validGP(s))return r;}return -1;}
 function mutations(X){let seen=new Set,delta=new Map;for(let x of X)for(let i=0;i<660;i++){let r=inc[660*x+i];if(seen.has(r))continue;seen.add(r);let s=Rsign(r),p=s[0]===s[1]?2:s[0]===s[2]?1:0,j=6*r,base=[A.signs[rel[j]]*A.signs[rel[j+1]],-A.signs[rel[j+2]]*A.signs[rel[j+3]],A.signs[rel[j+4]]*A.signs[rel[j+5]]],q=base[0]===base[1]?2:base[0]===base[2]?1:0;
 if(p!==q){for(let x of [rel[j+2*q],rel[j+2*q+1]])delta.set(x,(delta.get(x)||0)-1);for(let x of [rel[j+2*p],rel[j+2*p+1]])delta.set(x,(delta.get(x)||0)+1);}}
 let out=[];for(let i=0;i<N;i++)if(!toggle[i]&&D.count[i]+(delta.get(i)||0)===0)out.push(i);stats.mutations+=out.length;return out;}
 function dfs(X){
 let key=X.join(',');if(visited.has(key))return;visited.add(key);stats.nodes++;stats.bySize[X.length]=(stats.bySize[X.length]||0)+1;if(!G.hit(X)){stats.hitPruned++;return;}
 for(let x of X)toggle[x]=1;let bad=findBad(X),opts=[];
 if(bad<0){let r=summarizeFlip(A,B,X,true);stats.validCount++;stats.validHist[r.s]=(stats.validHist[r.s]||0)+1;stats.validSize[X.length]=(stats.validSize[X.length]||0)+1;stats.min=Math.min(stats.min,r.s);let aff=X.some(x=>A.masks[x]>>16&1);if(aff)stats.affValid++;valid.push({X,score:r.s,T:r.T,aff});if(r.s<7){let v={X,W:X.map(x=>A.I[x]),r,aff};low.push(v);if(low.length<=5)text(v);}if(X.length<k){stats.validBranch++;opts=X.length===k-1?mutations(X):Array.from({length:N},(_,i)=>i).filter(i=>!toggle[i]);}}
 else if(X.length===k)stats.invalidLeaf++;
 else{stats.invalidBranch++;for(let j=0;j<6;j++)if(!toggle[rel[6*bad+j]])opts.push(rel[6*bad+j]);}
 for(let x of X)toggle[x]=0;for(let y of opts)dfs([...X,y].sort((a,b)=>a-b));}
 for(let [i,X] of G.sets.entries()){dfs(X);if(i%10000===9999)text({i,stats});}
 valid.sort((a,b)=>a.X.length-b.X.length||a.X.join(',').localeCompare(b.X.join(',')));return {stats,valid,low};}
