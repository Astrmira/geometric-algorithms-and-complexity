// Node 18+, exact polynomial signs at ε→0+ and exhaustive actual graph masks on integer banks.
"use strict";
const ok=(x,s)=>{if(!x)throw Error(s)},P=(...a)=>a.map(BigInt),z=[0n],a=(p,q)=>Array.from({length:Math.max(p.length,q.length)},(_,i)=>(p[i]||0n)+(q[i]||0n)),neg=p=>p.map(x=>-x),sub=(p,q)=>a(p,neg(q)),m=(p,q)=>{let out=Array(p.length+q.length-1).fill(0n);p.forEach((x,i)=>q.forEach((y,j)=>out[i+j]+=x*y));return out},sg=p=>{let x=p.find(v=>v!==0n)||0n;return x>0n?1:x<0n?-1:0},diff=(u,v)=>u.map((x,i)=>sub(x,v[i])),dot=(u,v)=>a(m(u[0],v[0]),m(u[1],v[1])),det=(u,v)=>sub(m(u[0],v[1]),m(u[1],v[0])),ori=(p,q,r)=>sg(det(diff(q,p),diff(r,p)));
// Scale all symbolic coordinates by five.
let S=[[P(0),P(0)],[P(0,-5),P(0,0,2)],[P(0,5),P(0,0,2)],[P(0),P(5)],[P(4),P(2)],[P(0,1),P(15)]],E=[],id=Array.from({length:6},()=>[]),D=S.map(p=>S.map(q=>dot(diff(p,q),diff(p,q))));for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){id[i][j]=id[j][i]=E.length;E.push([i,j])}
let hull=[0,2,4,5,1];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)ok(ori(S[hull[i]],S[hull[j]],S[hull[k]])===1,"strict exposed hull");
for(let i=0;i<5;i++)ok(ori(S[hull[i]],S[hull[(i+1)%5]],S[3])===1,"interior");
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)ok(ori(S[i],S[j],S[k])!==0,"no collinear triple");
const names=mask=>E.filter((_,i)=>mask>>i&1).map(([i,j])=>''+i+j);
let rows=[],order=[],f=0;for(let t=0;t<6;t++){let G=[];for(let i of [...Array(6).keys()].sort((i,j)=>sg(sub(D[t][i],D[t][j])))){if(!G.length||sg(sub(D[t][i],D[t][G.at(-1)[0]])))G.push([i]);else G.at(-1).push(i)}order.push(G.map(x=>x.join("")).join("<"));for(let s=0;s<6;s++)if(s!==t){let mask=0;for(let u=0;u<6;u++)if(sg(sub(D[t][u],D[t][s]))<0)mask|=1<<id[s][u];rows.push({s,t,mask});if((mask&-mask)===mask)f|=mask}}
let expected=["0<12<4<3<5","1<0<2<4<3<5","2<0<1<4<3<5","3<04<12<5","4<2<0<1<3<5","5<3<4<2<1<0"];
ok(JSON.stringify(order)===JSON.stringify(expected),"distance order");ok(names(f).join(",")==="01,02,03,24,34,35","forced stock");
let R=rows.filter(x=>!(x.mask&f));ok(R.length===1&&R[0].s===1&&R[0].t===5&&names(R[0].mask).join(",")==="12,13,14,15","single residual demand");
function cross(E,p,q){let[a,b]=p,[c,d]=q;return ori(E[a],E[b],E[c])*ori(E[a],E[b],E[d])<0&&ori(E[c],E[d],E[a])*ori(E[c],E[d],E[b])<0}
ok(cross(S,[0,3],[1,2])&&cross(S,[0,3],[1,4]),"blocking");for(let i=0;i<E.length;i++)if(f>>i&1)ok(!cross(S,E[i],[1,3]),"plane completion");
const sqrt=n=>{let a=0n,b=n+1n;while(a+1n<b){let m=(a+b)/2n;if(m*m<=n)a=m;else b=m}return a};
function audit(K){let k=BigInt(K),p=[[0n,0n],[-10n*k,4n],[10n*k,4n],[0n,10n*k*k],[8n*k*k,4n*k*k],[2n*k,30n*k*k]],q=p.map(v=>v.map(x=>[x])),d=p.map(([x,y])=>p.map(([a,b])=>(a-x)**2n+(b-y)**2n)),unit=10n**8n,L=E.map(([a,b])=>sqrt(d[a][b]*unit*unit)),xc=E.map(e=>E.reduce((m,g,j)=>m|(cross(q,e,g)?1<<j:0),0));
 let all=[],plane=[],F=(1<<15)-1;for(let m=0;m<1<<15;m++){let nb=Array.from({length:6},()=>[]),cost=0n,nn=0,pl=true;for(let j=0;j<15;j++)if(m>>j&1){let[a,b]=E[j];nb[a].push(b);nb[b].push(a);cost+=L[j];nn++;if(m&xc[j])pl=false}
 if(!nb.every((N,s)=>d.every((ds,t)=>s===t||N.some(u=>ds[u]<ds[s]))))continue;
 F&=m;let w={m,cost,hi:cost+BigInt(nn)};all.push(w);if(pl)plane.push(w)}
 ok(F===f,"universal forced stock");let report=A=>{A.sort((x,y)=>x.cost<y.cost?-1:x.cost>y.cost?1:0);ok(A[0].hi<A[1].cost,"unique optimum");return{name:names(A[0].m),feasible:A.length,weightLo:String(A[0].cost),weightHi:String(A[0].hi)}};let U=report(all),C=report(plane);ok(U.name.join(",")==="01,02,03,12,24,34,35"&&C.name.join(",")==="01,02,03,13,24,34,35","optimal graphs");return {K,forced:names(F),U,C};
}
console.log(JSON.stringify({order,unpaid:[R[0].s,R[0].t,names(R[0].mask)],banks:[10,100,1000].map(audit),graphMasks:3*(1<<15)},null,2));