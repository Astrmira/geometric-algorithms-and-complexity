function check(){let D=[0,1,2,3],m=(x,y)=>x===y?x:0,j=(x,y)=>x===0?y:y===0?x:x===y?x:0,dist=(x,y)=>x===y?0:x===0||y===0?1:2,metric=0;
for(let x of D)for(let y of D)for(let r of D)for(let s of D){if(dist(m(x,y),m(r,s))+dist(j(x,y),j(r,s))>dist(x,r)+dist(y,s))throw Error("contraction");metric++}
let A=D.flatMap(x=>D.map(y=>[x,y])),R=(i,k)=>A.filter(([x,y])=>x===i||y===k||(x===0&&y===0)),rel=[];
for(let [i,k] of [[1,1],[2,1]]){let S=R(i,k),set=new Set(S.map(t=>t.join(","))),cl=0,ineq=0,f=x=>Math.min(...S.map(r=>dist(x[0],r[0])+dist(x[1],r[1])));
for(let x of S)for(let y of S){let a=x.map((v,l)=>m(v,y[l])),b=x.map((v,l)=>j(v,y[l]));if(!set.has(a.join(","))||!set.has(b.join(",")))throw Error("closure");cl++}
for(let x of A)for(let y of A){let a=x.map((v,l)=>m(v,y[l])),b=x.map((v,l)=>j(v,y[l]));if(f(a)+f(b)>f(x)+f(y))throw Error("cost");ineq++}rel.push({i,k,size:S.length,cl,ineq})}
function perms(a){return a.length===0?[[]]:a.flatMap(x=>perms(a.filter(y=>y!==x)).map(p=>[x,...p]))}let P=perms(D),allow=[];for(let [i,k] of [[1,1],[2,1]]){let S=R(i,k),set=new Set(S.map(t=>t.join(","))),first=new Set,n=0;for(let a of P)for(let b of P){let good=true;for(let x of S)for(let y of S){let u=[a[Math.min(a.indexOf(x[0]),a.indexOf(y[0]))],b[Math.min(b.indexOf(x[1]),b.indexOf(y[1]))]],v=[a[Math.max(a.indexOf(x[0]),a.indexOf(y[0]))],b[Math.max(b.indexOf(x[1]),b.indexOf(y[1]))]];if(!set.has(u.join(","))||!set.has(v.join(",")))good=false}if(good){n++;first.add(a.join(","))}}allow.push({n,first:[...first]})}
let common=allow[0].first.filter(x=>allow[1].first.includes(x));if(common.length)throw Error("chain");return {metric,rel,allow,common}
}
console.log(JSON.stringify(check(),null,2));
