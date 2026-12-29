// Exact symbolic eventual signs over Z[ε], no floating comparisons.
"use strict";
const ok=(x,msg)=>{if(!x)throw Error(msg)},P=(...a)=>a.map(BigInt),A=(p,q)=>Array.from({length:Math.max(p.length,q.length)},(_,i)=>(p[i]||0n)+(q[i]||0n)),neg=p=>p.map(x=>-x),sub=(p,q)=>A(p,neg(q)),M=(p,q)=>{let r=Array(p.length+q.length-1).fill(0n);p.forEach((a,i)=>q.forEach((b,j)=>r[i+j]+=a*b));return r},sg=p=>{let a=p.find(x=>x!==0n)||0n;return a>0n?1:a<0n?-1:0},ps=(a,b)=>a.map((v,i)=>sub(v,b[i])),dot=(a,b)=>A(M(a[0],b[0]),M(a[1],b[1])),det=(a,b)=>sub(M(a[0],b[1]),M(a[1],b[0])),ori=(S,a,b,c)=>sg(det(ps(S[b],S[a]),ps(S[c],S[a]))),cross=(S,a,b,u,v)=>ori(S,a,b,u)*ori(S,a,b,v)<0&&ori(S,u,v,a)*ori(S,u,v,b)<0,ed=(i,j)=>i<j?i+","+j:j+","+i;
function stock(m){let h=BigInt(m),D=h*(h-1n),Z=50n*D*D;let S=[[P(0),P(0)],[P(0,2n*Z),P(0,0,3n*Z/2n)],[P(0),P(Z)],[P(4n*Z/5n),P(3n*Z/10n)]],c=[],T=[];for(let i=1n;i<=h;i++){let R=D+i*(i-1n),X=3n*D-2n*R;c.push(S.length);S.push([P(0,-R*Z/D),P(0,0,10n*D*R+5n*R*R)]);T.push(S.length);S.push([P(0,10n*D*X),P(3n*Z,0,100n*D*X-2n*X*X)])}
 return {S,c,T,h,scale:Z}}
function sym(m){let {S,c,T}=stock(m),n=S.length,D=S.map(a=>S.map(b=>dot(ps(a,b),ps(a,b)))),H=c.slice().reverse().concat([0,1,3],T);
 for(let i=0;i<H.length;i++){ok(ori(S,H[i],H[(i+1)%H.length],2)>0,"interior b "+m);for(let j=i+1;j<H.length;j++)for(let k=j+1;k<H.length;k++)ok(ori(S,H[i],H[j],H[k])>0,"strict hull "+m)}
 let F=new Set();for(let i=0;i<n;i++){let v=S.map((_,j)=>j).filter(j=>i!==j).sort((j,k)=>sg(sub(D[i][j],D[i][k])));ok(sg(sub(D[i][v[0]],D[i][v[1]]))<0,"unique nearest "+m+" "+i);F.add(ed(i,v[0]))}
 let exp=new Set([ed(0,1),ed(0,2),ed(1,3),ed(0,c[0])]);for(let i=1;i<m;i++){exp.add(ed(c[i-1],c[i]));exp.add(ed(T[i-1],T[i]))}ok(exp.size===F.size&&[...F].every(e=>exp.has(e)),"forced chain "+m+" "+[...F]);
 let R=new Set([ed(2,T[m-1]),ed(3,T[0]),...c.map(v=>ed(v,1))]),G=new Set([...F,...R]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)ok(S.some((_,u)=>u!==s&&G.has(ed(s,u))&&sg(sub(D[t][u],D[t][s]))<0),"G row "+[m,s,t]);
 const A=[0,1,...c];for(let i=0;i<m;i++){let q=A.filter(s=>sg(sub(D[T[i]][s],D[T[i]][c[i]]))<0);ok(q.length===1&&q[0]===1,"unique short responder "+[m,i,q]);ok(cross(S,c[i],1,0,2),"forced blocks fan");ok(!F.has(ed(c[i],1)),"fan not compulsory")}
 let re=[...R].map(e=>e.split(",").map(Number));for(let i=0;i<re.length;i++)for(let j=0;j<i;j++)ok(!cross(S,...re[i],...re[j]),"residual planar");
 // Exact macro row checks and strict endpoint preference.
 const closer=(s,t)=>S.map((_,u)=>u).filter(u=>sg(sub(D[t][u],D[t][s]))<0),same=(x,y)=>x.slice().sort((a,b)=>a-b).join(",")===y.slice().sort((a,b)=>a-b).join(",");
 for(let t of T){ok(same(closer(2,t),T),"b must connect top");ok(same(closer(3,t),[2,...T]),"U must use b or top");}
 ok(closer(T.at(-1),0).every(v=>!T.includes(v)),"left endpoint must exit top");ok(closer(T[0],3).every(v=>!T.includes(v)),"right endpoint must exit top");
 for(let t of [0,1,2,3,...c])for(let p of [T[0],T.at(-1)])for(let u of [2,3])ok(sg(sub(D[t][u],D[t][p]))<0,"both exits help all outside");
 for(let t of T)for(let p of [T[0],T.at(-1)])for(let u of [2,3])ok(sg(sub(D[t][u],D[t][p]))>0,"neither exit helps top row");
 for(let s of [2,3])for(let t of [0,1,2,3,...c])if(s!==t)for(let u of [T[0],T.at(-1)])ok(sg(sub(D[t][u],D[t][s]))>0,"top attachment cannot affect outside target row");
 ok(sg(sub(D[2][T.at(-1)],D[2][T[0]]))<0&&sg(sub(D[3][T[0]],D[3][T.at(-1)]))<0,"noncrossed long-pair strict preference");
 return {m,n,orderedRows:n*(n-1),forced:F.size,residual:R.size,strictHullTriples:H.length*(H.length-1)*(H.length-2)/6}
}

function sqrt(n){let a=0n,b=n+1n;for(;a+1n<b;){let m=(a+b)/2n;if(m*m<=n)a=m;else b=m}return a}
function evalP(p,K){let s=0n;for(let i=0;i<p.length;i++)s+=p[i]*K**BigInt(2-i);return s}
function realAudit(m,K){K=BigInt(K);let {S,c,T}=stock(m),p=S.map(a=>a.map(x=>evalP(x,K))),P0=p.map(a=>a.map(x=>[x])),n=p.length,D=p.map(([x,y])=>p.map(([u,v])=>(x-u)**2n+(y-v)**2n)),E=[],ids=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ids[i][j]=ids[j][i]=E.length;E.push([i,j])}
 let bit=j=>1n<<BigInt(j),edgeBit=(a,b)=>bit(ids[a][b]),name=mask=>E.filter((e,i)=>mask&bit(i)).map(([a,b])=>ed(a,b)),F=0n,rows=[],pop=x=>{let k=0;while(x){k++;x&=x-1n}return k};for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let R=0n;for(let u=0;u<n;u++)if(D[t][u]<D[t][s])R|=edgeBit(s,u);rows.push(R);if(pop(R)===1)F|=R}
 let xc=E.map(([a,b])=>E.reduce((r,[u,v],j)=>r|(cross(P0,a,b,u,v)?bit(j):0n),0n)),fixedConflict=E.reduce((r,_,j)=>r|(F&bit(j)?xc[j]:0n),0n),R=rows.filter(r=>!(r&F)).sort((a,b)=>pop(a)-pop(b)).filter((v,i,L)=>!L.slice(0,i).some(x=>(x&v)===x)),scale=10n**8n,W=E.map(([a,b])=>sqrt(D[a][b]*scale*scale));
 let candidate=edgeBit(2,T.at(-1))|edgeBit(3,T[0]);for(let u of c)candidate|=edgeBit(u,1);let candC=edgeBit(2,T.at(-1))|edgeBit(3,T[0]);for(let u of c)candC|=edgeBit(u,2);
 function cost(mask){let lo=0n,count=0n;for(let j=0;j<E.length;j++)if(mask&bit(j)){lo+=W[j];count++}return[lo,lo+count]}
 function serve(mask){return rows.every(a=>!!(a&mask))}
 function plane(mask){return E.every((_,i)=>!(mask&bit(i))||!(mask&xc[i]))}
 ok(serve(F|candidate)&&plane(candidate),"actual proposed U and R plane");ok(serve(F|candC)&&plane(F|candC),"actual plane upper");
 // Enumerate all row-minimal graph masks with rigorous lower weight <= proposed upper.
 let upper=cost(candidate)[1],seen=new Set(),leaves=new Set(),pruned=0;const bybit=new Map(E.map((_,j)=>[bit(j),j]));
 function rec(mask,L){if(seen.has(mask))return;seen.add(mask);if(L>upper){pruned++;return}let rr=0n,k=n*n;for(let r of R)if(!(r&mask)){let c=pop(r);if(c<k){rr=r;k=c}}if(!rr){leaves.add(mask);return}for(let v=rr;v;v&=v-1n){let x=v&-v,j=bybit.get(x);rec(mask|x,L+W[j])}}
 rec(0n,0n);ok(leaves.size===1&&leaves.has(candidate),"independent exact unrestricted optimality "+[m,String(K),leaves.size]);
 // Independent plane min search with interval comparison and update from any feasible upper.
 let best=candC,bestHi=cost(best)[1],bestLo=cost(best)[0],visited=new Set(),planeLeaves=0,competing=new Set();
 function pl(mask,L,forbid){if(visited.has(mask))return;visited.add(mask);if(L>bestHi)return;let rr=0n,k=n*n;for(let r of R)if(!(r&mask)){let q=r&~forbid;let m=pop(q);if(!m)return;if(m<k){k=m;rr=q}}
 if(!rr){planeLeaves++;let [lo,hi]=cost(mask);if(hi<bestLo){best=mask;bestHi=hi;bestLo=lo;competing.clear()}else if(lo<=bestHi)competing.add(mask);return}
 for(let v=rr;v;v&=v-1n){let x=v&-v,j=bybit.get(x);pl(mask|x,L+W[j],forbid|xc[j])}}
 pl(0n,0n,fixedConflict);
 // Plane lower bound is exact independent of min search: each c_i has its own residual far responder.
 let sumLB=0n;for(let s of c){let t=T[c.indexOf(s)],opts=[];for(let u=0;u<n;u++)if(D[t][u]<D[t][s]&&!(edgeBit(s,u)&fixedConflict))opts.push(u);ok(opts.length&&opts.every(u=>u===2||T.includes(u)),"actual plane responder restriction");let lo=opts.reduce((x,u)=>W[ids[s][u]]<x?W[ids[s][u]]:x,W[ids[s][opts[0]]]);sumLB+=lo}
 ok(bestLo>=sumLB,"actual plane lower");return{m,K:String(K),sites:n,unrestrictedSearchStates:seen.size,unrestrictedWeightPrunes:pruned,unrestrictedOptima:leaves.size,planeSearchStates:visited.size,planeLeaves,planeTiesOrNearMasks:competing.size,planeMin:name(best),UresLower:String(cost(candidate)[0]),UresUpper:String(cost(candidate)[1]),planeCostLower:String(bestLo),planeCostUpper:String(bestHi),planeSeparateLower:String(sumLB),lowerRatioNumerator:String(sumLB),lowerRatioDenominator:String(cost(candidate)[1])}
}
let cases=[[2,100],[2,1000],[3,1000],[4,1000],[5,1000],[8,10000]].map(([m,K])=>realAudit(m,K));console.log(JSON.stringify(cases,null,2));