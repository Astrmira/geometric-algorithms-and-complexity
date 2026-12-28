// Fixed actual hybrid grouped-source controls. Exact local menu and block projections only.
function pop(x){let c=0;while(x){c+=x&1;x>>=1}return c}
function val(group,p){return group.signs.every(s=>s.some((sg,i)=>(p>>i&1)===Number(sg===1)))}
function menu(group){return Array.from({length:8},(_,i)=>i).filter(p=>val(group,p))}
function bij(M){for(let p=0;p<8;p++){let ok=true;for(let i=0;i<3;i++){if(!M.some(x=>(x>>i&1)===(p>>i&1)))ok=false;for(let j=i+1;j<3;j++){let mask=(1<<i)|(1<<j);if(!M.some(x=>(x&mask)===(p&mask)))ok=false}}if(ok!==M.includes(p))return false}return true}
function delta(M,n){if(!M.length)return false;for(let x of M)for(let y of M){let d=x^y;for(let i=0;i<n;i++)if(d>>i&1){let ok=false;for(let j=0;j<n;j++)if(d>>j&1&&M.includes(x^(1<<i|1<<j)))ok=true;if(!ok)return false}}return true}
function analyze(groups,target){let ids=[...new Set(groups.flatMap(g=>g.roots))],inc=new Map(ids.map(x=>[x,[]])),P=new Map(ids.map(x=>[x,0])),N=new Map(ids.map(x=>[x,0])),rows=new Set,proper=true,m=0;
groups.forEach((g,i)=>{g.roots.forEach(x=>inc.get(x).push(i));if(new Set(g.roots).size!==3)proper=false;for(let s of g.signs){m++;rows.add(g.roots.map((x,j)=>x+":"+s[j]).sort().join("|"));g.roots.forEach((x,j)=>{let T=s[j]===1?P:N;T.set(x,T.get(x)+1)})}});
let M=groups.map(menu),J=groups.map((g,i)=>bij(M[i])),D=groups.map((g,i)=>delta(M[i],3)),seen=new Set,blocks=[],co=new Set([0]),cq=[0];
for(let h=0;h<cq.length;h++)for(let e of groups[cq[h]].roots)for(let j of inc.get(e))if(!co.has(j)){co.add(j);cq.push(j)}
for(let i=0;i<groups.length;i++)if(J[i]&&!seen.has(i)){let Q=[i],S=new Set([i]);seen.add(i);for(let h=0;h<Q.length;h++)for(let e of groups[Q[h]].roots)for(let j of inc.get(e))if(J[j]&&!S.has(j)){S.add(j);Q.push(j);seen.add(j)}
let edges=[...new Set(Q.flatMap(j=>groups[j].roots))],boundary=edges.filter(e=>inc.get(e).some(j=>!S.has(j))).sort(),inside=edges.filter(e=>inc.get(e).every(j=>S.has(j))),ord=boundary.concat(inside),idx=new Map(ord.map((e,i)=>[e,i]));
let adj=Array.from({length:2*ord.length},()=>[]),add=(x,y)=>adj[x].push(y);
for(let g of Q){let local=groups[g].roots.map(e=>idx.get(e)),menu=M[g];for(let i=0;i<3;i++)for(let a=0;a<2;a++){if(!menu.some(x=>(x>>i&1)===a))add(2*local[i]+a,2*local[i]+(a^1));for(let j=i+1;j<3;j++)for(let b=0;b<2;b++)if(!menu.some(x=>(x>>i&1)===a&&(x>>j&1)===b)){add(2*local[i]+a,2*local[j]+(b^1));add(2*local[j]+b,2*local[i]+(a^1));}}}
function can(units){let V=new Set(units),A=units.slice();for(let h=0;h<A.length;h++){if(V.has(A[h]^1))return false;for(let y of adj[A[h]])if(!V.has(y)){V.add(y);A.push(y)}}return true}
let unary=[],forbidden=[];for(let i=0;i<boundary.length;i++)for(let a=0;a<2;a++){if(!can([2*i+a]))unary.push([boundary[i],a]);for(let j=i+1;j<boundary.length;j++)for(let b=0;b<2;b++)if(!can([2*i+a,2*j+b]))forbidden.push([boundary[i],a,boundary[j],b])}
blocks.push({groups:Q.length,boundary:boundary.length,inside:inside.length,unary,forbidden,exactProduct:unary.length===0&&forbidden.length===boundary.length/2&&forbidden.every(([x,a,y,b])=>x.startsWith("qA")&&y==="qB"+x.slice(2)&&a===1&&b===0)})}
let bad=groups.reduce((s,g)=>s+g.signs.filter(sg=>!sg.some((v,i)=>target(g.roots[i])===Number(v===1))).length,0);
return{n:ids.length,m,groups:groups.length,proper,distinct:rows.size===m,degree5:ids.every(x=>P.get(x)+N.get(x)===5),balanced:ids.every(x=>P.get(x)===2&&N.get(x)===3),connected:co.size===groups.length,allRootsTwoGroups:ids.every(x=>inc.get(x).length===2),bijGroups:J.filter(Boolean).length,nonDelta:D.filter(x=>!x).length,blocks,actualBad:bad}}
function pos(k,torus){let t=torus?k*k:3,groups=[],shift=(i,dx,dy)=>torus?(((Math.floor(i/k)+dy+k)%k)*k+(i%k+dx+k)%k):(i+dx+dy+3)%3;function add(roots,signs){groups.push({roots,signs})}
for(let i=0;i<t;i++){let u1=shift(i,1,0),u2=torus?shift(i,0,1):shift(i,2,0),v1=shift(i,-1,0),v2=torus?shift(i,0,-1):shift(i,-2,0);
add(["qB"+i,"o"+i+","+u1,"o"+i+","+u2],[[-1,1,1],[-1,-1,-1]]);
add(["qA"+i,"o"+v1+","+i,"o"+v2+","+i],[[1,-1,1],[1,1,-1],[-1,-1,-1]]);
let pref=i+":";for(let j=0;j<3;j++){add([pref+"x"+j,j===0?"qA"+i:pref+"u"+j,pref+"v"+j],[[1,-1,1],[1,-1,-1]]);
let u=(j+2)%3,v=(j+1)%3;add([pref+"x"+j,u===0?"qB"+i:pref+"u"+u,(v===0?((i+t-1)%t)+":v0":pref+"v"+v)],[[-1,1,1],[-1,1,-1],[-1,-1,-1]])}}
return analyze(groups,()=>0)}
function neg(){let groups=[];for(let i=0;i<3;i++)groups.push({roots:[0,1,2].map(j=>"e"+i+j),signs:i===0?[[1,1,1],[1,-1,-1]]:[[1,1,1],[-1,-1,-1]]});for(let j=0;j<3;j++)groups.push({roots:[0,1,2].map(i=>"e"+i+j),signs:j===0?[[-1,1,-1],[-1,-1,1],[-1,-1,-1]]:[[1,-1,-1],[-1,1,-1],[-1,-1,1]]});return analyze(groups,x=>Number(x[1]===x[2]))}
let result={giantTorusZone:pos(3,true)};
console.log(JSON.stringify(result,null,2));