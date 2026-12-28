function boxIsolationAudit(seed=0x61d2a49c,tests=100){
 let st=seed>>>0;function rnd(n){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%n}
 const idx=(v,m)=>v.reduceRight((s,x,i)=>s*m[i]+x,0),add=(a,b,m)=>a.map((x,i)=>(x+b[i])%m[i]),sub=(a,b,m)=>a.map((x,i)=>(x+m[i]-b[i])%m[i]),zero=m=>m.map(()=>0),configs=[{m:[2,2],D:3},{m:[3,3],D:5},{m:[4,4],D:7},{m:[6],D:6},{m:[12],D:12},{m:[2,6],D:7}];
 let total={tests,policies:0,reachableTargets:0,isolated:0,nonSingletonMax:0,nonSingletonTight:0,zeroSubsetChecks:0,uniqueTargets:0,cyclic:[]};
 function check(S,m,D){let polys=[],by=new Map();function walk(i,v,a){if(i===S.length){let k=idx(v,m);polys.push({a,k});if(!by.has(k))by.set(k,[]);by.get(k).push(a);return}S[i].forEach((w,j)=>walk(i+1,add(v,w,m),a.concat(j)))}walk(0,zero(m),[]);
 total.policies+=polys.length;for(let [k,F0]of by){total.reachableTargets++;if(F0.length===1)total.uniqueTargets++;let f=F0.slice(),box=[],marked=1;
 for(let i=0;i<S.length;i++){let counts=S[i].map((_,j)=>f.filter(a=>a[i]===j).length),present=counts.map((v,j)=>v?j:-1).filter(j=>j>=0),missing=counts.findIndex(v=>!v);let chosen;
 if(missing<0){chosen=present.reduce((u,v)=>counts[u]<=counts[v]?u:v);box.push([chosen]);marked*=counts.length}
 else{chosen=present[0];box.push([chosen,missing])}
 f=f.filter(a=>a[i]===chosen);if(!f.length)throw Error("lost target")}
 if(f.length!==1||marked>F0.length||F0.filter(a=>a.every((v,i)=>box[i].includes(v))).length!==1)throw Error("isolation");
 let x=f[0],ds=[];for(let i=0;i<box.length;i++)if(box[i].length>1){let a=box[i].find(v=>v!==x[i]);ds.push(sub(S[i][a],S[i][x[i]],m))}
 if(ds.length>=D)throw Error("Davenport violation");if(ds.length===D-1)total.nonSingletonTight++;total.nonSingletonMax=Math.max(total.nonSingletonMax,ds.length);
 for(let t=1;t<1<<ds.length;t++){let a=zero(m);for(let j=0;j<ds.length;j++)if(t>>j&1)a=add(a,ds[j],m);total.zeroSubsetChecks++;if(a.every(v=>v===0))throw Error("second target");}
 if(BigInt(F0.length)*3n**BigInt(D-1)<BigInt(polys.length))throw Error("density lower");total.isolated++;
 }return {policies:polys.length,targets:by.size,unique:[...by.values()].filter(a=>a.length===1).length}}
 for(let t=0;t<tests;t++){let {m,D}=configs[rnd(configs.length)],n=2+rnd(7),S=Array.from({length:n},()=>Array.from({length:2+rnd(2)},()=>m.map(k=>rnd(k))));check(S,m,D)}
 for(let e of [2,3,4,6,12]){let S=Array.from({length:e-1},()=>[[0],[1]]),r=check(S,[e],e);total.cyclic.push({e,...r})}
 return total;
}
if(typeof require!=="undefined")console.log(JSON.stringify(boxIsolationAudit(),null,2));