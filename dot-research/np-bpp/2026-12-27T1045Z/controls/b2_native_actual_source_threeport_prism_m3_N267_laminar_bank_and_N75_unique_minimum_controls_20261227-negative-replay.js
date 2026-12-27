const result=(function replayNegativeTriple(){
 const names=["v","h1","h2","h3","s1","s2","s3","p","q"],ids=Object.fromEntries(names.map((n,i)=>[n,i])),rows=[],priceOwner=[];
 const id=n=>{if(!(n in ids)){ids[n]=names.length;names.push(n);}return ids[n];},row=(R,p=null)=>{rows.push(R.map(([v,b])=>[id(v),b]));priceOwner.push(p===null?null:id(p));},assert=(b,m)=>{if(!b)throw Error(m);};
 for(let i=1;i<=3;i++)row([["v",0],[`h${i}`,1],[`s${i}`,1]]);row([["v",1],["p",1],["q",1]],"v");
 let D=Array(9).fill(0),fillers=[],pad=0;for(const r of rows)for(const [v,b]of r)D[v]++;
 for(let v=0;v<9;v++)for(let j=0;j<5-D[v];j++){let a=`f${pad}a`,b=`f${pad}b`;pad++;row([[names[v],0],[a,0],[b,0]],v>=4&&v<=6&&j===0?names[v]:a);fillers.push(a,b);}
 for(let j=0;j<fillers.length;j+=3){let[a,b,c]=fillers.slice(j,j+3);row([[a,0],[b,0],[c,0]],a);row([[a,1],[b,0],[c,0]],b);row([[a,0],[b,1],[c,0]],a);row([[a,0],[b,0],[c,1]],a);}
 let N=names.length,deg=Array(N).fill(0),pos=Array(N).fill(0),c=Array(N).fill(0),old=[],adj=Array.from({length:N},()=>[]),sig=new Set(),bad0=0;
 for(let r=0;r<rows.length;r++){let R=rows[r],vs=R.map(x=>x[0]),key=R.map(([v,b])=>2*v+b).sort((a,b)=>a-b).join(",");assert(new Set(vs).size===3&&!sig.has(key),"distinct");sig.add(key);
  for(const[v,b]of R){deg[v]++;pos[v]+=b;}for(let j=1;j<3;j++){adj[vs[0]].push(vs[j]);adj[vs[j]].push(vs[0]);}
  let T=R.filter(x=>x[1]===0),F=R.filter(x=>x[1]===1);if(T.length===0){bad0++;assert(F.some(x=>x[0]===priceOwner[r]),"reward");c[priceOwner[r]]--;}else if(T.length===1)old.push({r,v:T[0][0],hs:F.map(x=>x[0])});else{assert(T.some(x=>x[0]===priceOwner[r]),"charge");c[priceOwner[r]]++;}
 }
 let seen=new Set([0]),qq=[0];for(let j=0;j<qq.length;j++)for(const v of adj[qq[j]])if(!seen.has(v)){seen.add(v);qq.push(v);}assert(N===75&&rows.length===125&&deg.every(x=>x===5)&&pos.every(x=>x<=2)&&seen.size===N&&bad0===1,"raw75");
 const R=[0,4,5,6],S=new Set(R),ports=[];for(const r of old)for(const h of r.hs)if(S.has(r.v)!==S.has(h))ports.push({r:r.r,v:r.v,h,in:S.has(h)});
 assert(ports.length===3&&ports.every(p=>!p.in),"three OUT");
 const table=[];for(let mask=0;mask<8;mask++){let best=Infinity,feasible=0,witness=null;for(let st=0;st<16;st++){let sel=v=>Boolean(st&(1<<R.indexOf(v)));if(mask&&!sel(0))continue;let rr=old.filter(r=>sel(r.v)),serv=[],cnt=new Set();let ok=false;
   function dfs(k,paid){if(k===rr.length){ok=true;let cost=paid+R.reduce((s,v)=>s+(sel(v)?c[v]:0),0);if(cost<best){best=cost;witness={support:R.filter(sel),service:serv.map(a=>a.slice())};}return;}let r=rr[k],port=ports.findIndex(p=>p.r===r.r);if(mask&(1<<port)){serv.push([r.r,ports[port].h]);dfs(k+1,paid);serv.pop();return;}
     for(const h of r.hs)if(S.has(h)&&sel(h)&&!cnt.has(h)){cnt.add(h);serv.push([r.r,h]);dfs(k+1,paid);serv.pop();cnt.delete(h);}serv.push([r.r,null]);dfs(k+1,paid+1);serv.pop();
   }dfs(0,0);if(ok)feasible++;
  }table.push({cost:best,witness,feasible});}
 const sums=Array.from({length:4},(_,j)=>table[j].cost+table[7^j].cost),min=Math.min(...sums);assert(table.map(t=>t.cost).join()==="0,1,1,0,1,0,0,-1"&&sums.join()==="-1,1,1,1"&&sums.filter(x=>x===min).length===1,"unique min");
 let chosen=new Set([0,1,2,3]),actualBad=rows.filter(r=>!r.some(([v,b])=>Number(chosen.has(v))===b)).length;assert(actualBad===0,"actual exact");
 return {raw:{N,rows,priceOwner},result:{N,clauses:rows.length,exact5:true,connected:seen.size,strictMajority:true,region:R,ports,table,complementSums:sums,uniqueMinimum:true,physicalSupportChecks:128,actualExactSupport:[...chosen],actualBad}};
})();
console.log(JSON.stringify(result));
