
function recursiveShell(A,k,certificateMethod){
 let gp=gpIncidence(A),memo=new Map,stats={k,calls:0,memo:0,leaves:0,states:0,families:0,repairNodes:0,gpChecks:0,maxCert:0,minSafe:Infinity},ledger=[],low=null;
 function dfs(X,r){stats.calls++;let key=X.join(',');if((memo.get(key)??-1)>=r){stats.memo++;return true;}let U={...A,signs:Array.from(A.signs,(s,i)=>X.includes(i)?-s:s)},B=flipTraceBank(U),safe=B.safe;stats.minSafe=Math.min(stats.minSafe,safe);if(safe<7){low={X,W:X.map(i=>A.I[i]),safe,r};return false;}if(r===0){stats.leaves++;memo.set(key,r);return true;}
 stats.states++;let a=certificateMethod(U,{},null,r,{B,...gp});stats.families++;stats.repairNodes+=a.stats.nodes;stats.gpChecks+=a.stats.gpChecks;stats.maxCert=Math.max(stats.maxCert,a.cert.length);let row={X,r,safe,count:a.cert.length,certSizes:a.stats.certSize,nodes:a.stats.nodes};ledger.push(row);if(stats.states%5===1)text(row);
 for(let Y of a.cert){let Z=X.filter(x=>!Y.includes(x)).concat(Y.filter(y=>!X.includes(y))).sort((a,b)=>a-b);if(!dfs(Z,r-Y.length))return false;}memo.set(key,r);return true;}
 let ok=dfs([],k);return {ok,low,stats,ledger};}
