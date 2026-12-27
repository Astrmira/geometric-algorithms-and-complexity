// Standalone exact BigInt replay; same previously frozen proper balanced exact5 GQ raw and token slots.
const raw={"n":27,"m":45,"rows":[[[0,1],[2,1],[3,1]],[[0,1],[5,1],[6,1]],[[0,0],[12,1],[13,1]],[[0,0],[18,1],[19,1]],[[0,0],[24,1],[25,1]],[[1,1],[2,1],[4,1]],[[1,1],[5,1],[7,1]],[[1,0],[12,1],[14,1]],[[1,0],[18,1],[20,1]],[[1,0],[24,1],[26,1]],[[2,0],[9,1],[10,1]],[[2,0],[15,1],[16,1]],[[2,0],[21,1],[22,1]],[[3,1],[7,1],[8,1]],[[3,0],[11,1],[14,1]],[[3,0],[17,1],[20,1]],[[3,0],[23,1],[26,1]],[[4,1],[6,1],[8,1]],[[4,0],[11,1],[13,1]],[[4,0],[17,1],[19,1]],[[4,0],[23,1],[25,1]],[[5,0],[9,1],[11,0]],[[5,0],[15,1],[17,0]],[[5,0],[21,1],[23,0]],[[6,0],[10,1],[14,0]],[[6,0],[16,1],[20,0]],[[6,0],[22,1],[26,0]],[[7,0],[10,0],[13,0]],[[7,0],[16,0],[19,0]],[[7,0],[22,0],[25,0]],[[8,0],[9,0],[12,0]],[[8,0],[15,0],[18,0]],[[8,0],[21,0],[24,0]],[[9,0],[19,0],[26,0]],[[9,0],[20,0],[25,0]],[[10,0],[17,0],[24,0]],[[10,0],[18,0],[23,0]],[[11,0],[16,0],[24,0]],[[11,0],[18,0],[22,0]],[[12,0],[16,0],[23,0]],[[12,0],[17,0],[22,0]],[[13,0],[15,0],[26,0]],[[13,0],[20,0],[21,0]],[[14,0],[15,0],[25,0]],[[14,0],[19,0],[21,0]]]};
const old={"slot":[7,1,11,13,0,25,-1,-1,-1,-1,5,3,-1,-1,2,29,37,41,49,53,4,19,31,33,43,45,17,15,6,23,-1,-1,-1,-1,9,-1,8,27,35,39,47,51,10,22,-1,-1,-1,-1,12,21,-1,-1,52,-1,14,20,-1,-1,-1,-1,-1,-1,-1,-1,16,48,-1,-1,18,50,-1,-1,36,46,-1,-1,-1,-1,24,32,34,44,26,30,40,42,-1,-1,28,38]};
function run(raw,old){
const rows=raw.rows,n=raw.n,m=raw.m,L=n;const fail=s=>{throw Error(s)}, ok=(b,s)=>{if(!b)fail(s)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a||1n};
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}ok(b!==0n,"zero denominator");const g=gcd(a,b);return [a/g,b/g]}
const Z=q(0),O=q(1),H=q(1,2),add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>a[0]<0n?neg(a):a,prod=a=>a.reduce(mul,O),sum=a=>a.reduce(add,Z),str=a=>a[0]+"/"+a[1],pos=a=>a[0]>0n,eq=(a,b)=>cmp(a,b)===0;
const edges=[];let tokenSeen=new Set(),occ=Array(m).fill(0);
for(let r=0;r<m;r++)for(let k=0;k<2;k++){
 const token=old.slot[2*r+k];if(token<0)continue;ok(!tokenSeen.has(token),"token twice");tokenSeen.add(token);
 const v=Math.floor(token/2), b=token%2;ok(rows[r].some(([vv,bb])=>vv===v&&bb===b),"actual incidence token");edges.push({v,r,b,f:H});occ[r]++;
}
ok(tokenSeen.size===2*n,"every signed token assigned");
for(let r=0;r<m;r++)if(occ[r]<2)edges.push({v:n,r,b:-1,f:q(2-occ[r],2)});
edges.sort((a,b)=>a.v-b.v||a.r-b.r||a.b-b.b);
const initial=edges.map(e=>e.f),sv=Array.from({length:n+1},()=>[]),sr=Array.from({length:m},()=>[]);
edges.forEach((e,i)=>{sv[e.v].push(i);sr[e.r].push(i)});
function verify(f){for(let i=0;i<f.length;i++)ok(cmp(f[i],Z)>=0&&cmp(f[i],O)<=0,"box");for(let v=0;v<=n;v++)ok(eq(sum(sv[v].map(i=>f[i])),q(v===n?m-n:1)),"var mass");for(let r=0;r<m;r++)ok(eq(sum(sr[r].map(i=>f[i])),O),"row mass");}
verify(initial);
function basis(f){
 const N=n+1+m,parent=Array.from({length:N},(_,i)=>i),find=x=>{while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x]}return x},T=Array.from({length:N},()=>[]),chords=[],active=[];
 for(let i=0;i<edges.length;i++)if(pos(f[i])){active.push(i);const {v,r}=edges[i],u=v,w=n+1+r, a=find(u),b=find(w);if(a!==b){parent[a]=b;T[u].push([w,i]);T[w].push([u,i]);}else chords.push(i);}
 const cols=[];
 for(const c of chords){const {v:u,r}=edges[c],w=n+1+r,prev=Array(N).fill(null),queue=[u];prev[u]=[-1,-1];
 for(let k=0;k<queue.length;k++){const x=queue[k];if(x===w)break;for(const [y,ei]of T[x])if(prev[y]===null){prev[y]=[x,ei];queue.push(y)}}
 ok(prev[w]!==null,"tree path");let path=[],x=w;while(x!==u){const [p,ei]=prev[x];path.push(ei);x=p}path.reverse();
 let z=Array(edges.length).fill(0);z[c]=1;path.forEach((ei,i)=>z[ei]=i%2===0?-1:1);
 for(const L of [...sv,...sr])ok(L.reduce((s,i)=>s+z[i],0)===0,"zero tangent");cols.push(z);
 }
 return {cols,h:cols.length,active,chords};
}
function pvec(f){return sv.slice(0,n).map(es=>sum(es.filter(i=>edges[i].b===1).map(i=>f[i])))}
const falseMarg=(p,v,b)=>b===1?sub(O,p[v]):p[v];
function weight(r,p){return prod(rows[r].map(([v,b])=>falseMarg(p,v,b)))}
function groupParam(g,f){return g.ref>=0?f[g.ref]:sum(sv[g.vars[0]].filter(i=>edges[i].b===1).map(i=>f[i]))}
function pattern(g,v){let j=g.vars.indexOf(v);ok(j>=0,"pattern member");return [g.l[j],g.r[j]]}
function groupFor(comp,vars){return {vars,l:vars.map(v=>comp.bits[v][0]),r:vars.map(v=>comp.bits[v][1]),ref:comp.left[vars[0]],refs:vars.map(v=>comp.left[v]),comp:comp.id}}
function singleton(v){return {vars:[v],l:[1],r:[0],ref:-1,comp:-1}}
function phaseComps(f){
 const ve=sv.slice(0,n).map(es=>es.filter(i=>pos(f[i]))), re=sr.map(es=>es.filter(i=>edges[i].v<n&&pos(f[i]))),
 adj=Array.from({length:n},()=>[]), deg2=ve.map(es=>es.length===2);
 for(let r=0;r<m;r++)if(re[r].length===2&&eq(sum(re[r].map(i=>f[i])),O)){const [a,b]=re[r].map(i=>edges[i].v);if(deg2[a]&&deg2[b]){adj[a].push([b,r]);adj[b].push([a,r])}}
 for(let v=0;v<n;v++)ok(adj[v].length<=2,"link degree");
 const seen=new Set(),comps=[],singles=[];
 for(let v=0;v<n;v++)if(!deg2[v])singles.push(singleton(v));
 for(let v=0;v<n;v++)if(deg2[v]&&!seen.has(v)){
 const members=[],qq=[v];seen.add(v);for(let i=0;i<qq.length;i++){let u=qq[i];members.push(u);for(const [w,r]of adj[u])if(!seen.has(w)){seen.add(w);qq.push(w)}}
 const cyc=members.every(u=>adj[u].length===2), ends=members.filter(u=>adj[u].length<=1),start=Math.min(...(cyc?members:ends));
 const order=[],links=[];let u=start,prevR=-1;while(true){order.push(u);const opts=adj[u].filter(x=>x[1]!==prevR).sort((a,b)=>a[1]-b[1]);if(!opts.length)break;const [w,r]=opts[0];links.push(r);if(cyc&&w===start)break;ok(!order.includes(w),"walk repeat");prevR=r;u=w;}ok(order.length===members.length,"all component vars");
 const left={},bits={},right={};
 order.forEach((v,j)=>{let le;
 if(j>0||cyc){const rr=links[(j+links.length-1)%links.length];le=ve[v].find(i=>edges[i].r===rr)}
 else if(order.length>1)le=ve[v].find(i=>edges[i].r!==links[0]);else le=ve[v][0];
 ok(le!==undefined,"left option");const ri=ve[v].find(i=>i!==le);ok(ri!==undefined,"right option");left[v]=le;right[v]=ri;bits[v]=[edges[le].b,edges[ri].b];
 });
 ok(order.every(v=>eq(f[left[v]],f[left[order[0]]])),"same phase");
 comps.push({id:comps.length,order,links,cyc,left,right,bits});
 }
 return {comps,singles};
}
function factors(groups,f){
 const vgroup=Array(n).fill(-1);groups.forEach((g,i)=>g.vars.forEach(v=>{ok(vgroup[v]<0,"overlap group");vgroup[v]=i}));ok(vgroup.every(i=>i>=0),"partition");
 const params=groups.map(g=>groupParam(g,f)),marg=pvec(f);for(let i=0;i<groups.length;i++){const g=groups[i],a=params[i];if(g.refs)ok(g.refs.every(e=>eq(f[e],a)),"old group same actual option weights");g.vars.forEach((v,j)=>ok(eq(add(mul(a,q(g.l[j])),mul(sub(O,a),q(g.r[j]))),marg[v]),"actual group marginal"))}
 const F=rows.map(row=>{const map=new Map();for(const [v,b]of row){const i=vgroup[v];let a=map.get(i);if(!a){a=[1,1];map.set(i,a)}const [l,r]=pattern(groups[i],v);a[0]*=+(l!==b);a[1]*=+(r!==b)}return [...map].map(([i,[l,r]])=>({i,c:r,d:l-r}))});
 return {F,params,vgroup};
}
function at(F,params){return sum(F.map(fs=>prod(fs.map(a=>add(q(a.c),mul(q(a.d),params[a.i]))))))}
function risk(groups,f){const {F,params}=factors(groups,f);return at(F,params)}
function bestGroups(f){
 const p=pvec(f),ws=rows.map((_,r)=>weight(r,p)), all=sum(ws),{comps,singles}=phaseComps(f);let groups=[...singles],gains=Z;
 for(const c of comps){
 const gainCache=new Map();
 function score(vs){const key=vs.join(",");if(gainCache.has(key))return gainCache.get(key);const g=groupFor(c,vs),V=new Set(vs),a=groupParam(g,f);let val=Z;for(let r=0;r<m;r++){const inside=rows[r].filter(([v])=>V.has(v));if(inside.length<2)continue;
 const l=+inside.every(([v,b])=>c.bits[v][0]!==b), ri=+inside.every(([v,b])=>c.bits[v][1]!==b),pr=mul(add(q(ri),mul(q(l-ri),a)),prod(rows[r].filter(([v])=>!V.has(v)).map(([v,b])=>falseMarg(p,v,b))));val=add(val,sub(ws[r],pr));}
 gainCache.set(key,val);return val;
 }
 function path(order){let dp=[{val:Z,parts:[]}];for(let i=1;i<=order.length;i++){let best=null;for(let len=1;len<=Math.min(L,i);len++){const vs=order.slice(i-len,i),cand={val:add(dp[i-len].val,score(vs)),parts:[...dp[i-len].parts,vs]};if(best===null||cmp(cand.val,best.val)>0)best=cand}dp.push(best)}return dp[order.length]}
 let best;
 if(!c.cyc)best=path(c.order);else{
 best=c.order.length<=L?{val:score(c.order),parts:[c.order]}:null;
 for(let k=0;k<c.order.length;k++){const order=c.order.slice(k).concat(c.order.slice(0,k)),cand=path(order);if(best===null||cmp(cand.val,best.val)>0)best=cand}
 }
 gains=add(gains,best.val);groups.push(...best.parts.map(vs=>groupFor(c,vs)));
 }
 groups.sort((a,b)=>Math.min(...a.vars)-Math.min(...b.vars));const R=risk(groups,f);ok(eq(R,sub(all,gains)),"additive risk formula");ok(cmp(R,all)<=0,"singleton fallback");
 return {groups,R,all,gains,comps};
}
function sourceBad(x){return rows.flatMap((r,i)=>r.some(([v,b])=>x[v]===b)?[]:[i])}
function CE(groups,f,bit0tie=false){const {F,params}=factors(groups,f);let P=params.slice(),x=Array(n).fill(-1),choices=[],cur=at(F,P);
 for(let i=0;i<groups.length;i++){let a=P[i],cand=[];if(pos(a)){let pp=P.slice();pp[i]=O;cand.push({phase:0,val:at(F,pp)})}if(cmp(a,O)<0){let pp=P.slice();pp[i]=Z;cand.push({phase:1,val:at(F,pp)})}
 cand.sort((u,v)=>cmp(u.val,v.val)||(bit0tie?v.phase-u.phase:u.phase-v.phase));let chosen=cand[0];ok(cmp(chosen.val,cur)<=0,"CE monotone");P[i]=chosen.phase===0?O:Z;cur=chosen.val;choices.push(chosen.phase);const g=groups[i];g.vars.forEach((v,j)=>x[v]=chosen.phase===0?g.l[j]:g.r[j]);
 }
 ok(x.every(v=>v===0||v===1),"word complete");const bad=sourceBad(x);ok(eq(cur,q(bad.length)),"CE exact final actual rows");return {word:x,bad,choices};
}
function Hess(groups,f,cols){
 const {F,params}=factors(groups,f),h=cols.length,Q=Array.from({length:h},()=>Array(h).fill(Z));
 const gd=groups.map(g=>cols.map(z=>g.ref>=0?z[g.ref]:sv[g.vars[0]].filter(i=>edges[i].b===1).reduce((s,i)=>s+z[i],0)));
 for(const fs of F)for(let a=0;a<fs.length;a++)for(let b=0;b<fs.length;b++)if(a!==b){
 const A=fs[a],B=fs[b],rem=prod(fs.filter((_,j)=>j!==a&&j!==b).map(c=>add(q(c.c),mul(q(c.d),params[c.i]))));
 for(let i=0;i<h;i++)for(let j=0;j<h;j++)Q[i][j]=add(Q[i][j],mul(q(A.d*gd[A.i][i]*B.d*gd[B.i][j]),rem));
 }
 return Q;
}
function nonPD(Q){const h=Q.length;if(!h)return null;for(let i=0;i<h;i++)if(cmp(Q[i][i],Z)<=0)return Array.from({length:h},(_,j)=>q(+(i===j)));
 const p=Q[0][0],S=Q.slice(1).map((row,i)=>row.slice(1).map((a,j)=>sub(a,div(mul(Q[i+1][0],Q[0][j+1]),p))));const y=nonPD(S);return y===null?null:[neg(div(sum(y.map((a,j)=>mul(Q[0][j+1],a))),p)),...y];
}
function quad(Q,y){return sum(y.flatMap((a,i)=>y.map((b,j)=>mul(mul(a,b),Q[i][j]))))}
function roundInt(x){const s=x[0]<0n?-1n:1n,a=x[0]*s,b=x[1];return s*((2n*a+b)/(2n*b));}
const initB=basis(initial),h0=initB.h,lambda=q(1,16*Math.max(1,h0)),
K=BigInt(Math.max(1,24*m*h0*h0*16*Math.max(1,h0))),initialGroups=bestGroups(initial);
let f=initial.slice(),info=initialGroups,trace=[],stop="";
const potential=(R,h)=>add(R,mul(lambda,q(h)));
for(let iter=0; ;iter++){
 let B=basis(f), h=B.h;if(h===0){stop="integral support forest";break}
 const Q=Hess(info.groups,f,B.cols),y0=nonPD(Q);if(y0===null){stop="positive definite selected-policy Hessian";trace.push({type:"terminal",h,Q:Q.map(row=>row.map(str)),R:str(info.R),potential:str(potential(info.R,h))});break}
 ok(iter<Math.ceil(4*(m+Number(lambda[0])/Number(lambda[1])*h0)/(Number(lambda[0])/Number(lambda[1]))),"iteration cap proof");
 const norm=y0.map(abs).reduce((a,b)=>cmp(a,b)>0?a:b),y=y0.map(a=>div(a,norm)),yi=y.map(a=>roundInt(mul(a,q(K)))),yg=yi.map(a=>q(a,K));ok(cmp(quad(Q,y),Z)<=0,"actual nonPD witness");
 ok(cmp(quad(Q,yg),div(lambda,q(2)))<=0,"grid upper");const A=edges.map((_,i)=>yi.reduce((s,a,j)=>s+a*BigInt(B.cols[j][i]),0n));let t=null,lim=-1;
 for(let i=0;i<A.length;i++)if(A[i]){ok(pos(f[i]),"direction in support");const s=div(f[i],q(A[i]<0n?-A[i]:A[i],K));if(t===null||cmp(s,t)<0){t=s;lim=i}}
 ok(t!==null&&pos(t)&&cmp(t,O)<=0,"symmetric step");
 const ep=[1,-1].map(s=>{let ff=f.map((a,i)=>add(a,mul(q(BigInt(s)*A[i],K),t)));verify(ff);ok(ff.every((a,i)=>!pos(a)||pos(f[i])),"support monotone");const hh=basis(ff).h,RR=risk(info.groups,ff);return{sign:s,ff,h:hh,R:RR,P:potential(RR,hh)}});
 ok(Math.min(ep[0].h,ep[1].h)<h&&ep.every(e=>e.h<=h),"actual dim drop one endpoint");let e=cmp(ep[0].P,ep[1].P)<=0?ep[0]:ep[1],next=bestGroups(e.ff);
 const oldPot=potential(info.R,h),newPot=potential(next.R,e.h);
 ok(cmp(next.R,e.R)<=0,"old policy admissible reselect");ok(cmp(newPot,sub(oldPot,div(lambda,q(4))))<=0,"strict potential bound");
 trace.push({type:"step",h,oldR:str(info.R),oldIndependent:str(info.all),oldPotential:str(oldPot),Q:Q.map(row=>row.map(str)),normalizedY:y.map(str),roundedY:yg.map(str),quad:str(quad(Q,yg)),limitingEdge:lim,t:str(t),endpoints:ep.map(a=>({sign:a.sign,h:a.h,R:str(a.R),P:str(a.P)})),chosen:e.sign,newR:str(next.R),newIndependent:str(next.all),newPotential:str(newPot),newh:e.h,newSupport:basis(e.ff).active.length,newGroups:next.groups.map(g=>g.vars)});
 f=e.ff;info=next;
}
function verifyLocalLaw(groups,f){const {F,params}=factors(groups,f);let nontrivial=0,negative=0,positive=0,allRisk=Z;const pv=pvec(f);
 const vals=F.map((fs,r)=>{let p=Z;for(let mask=0;mask<(1<<fs.length);mask++){
 let pr=O,yes=true;for(let j=0;j<fs.length;j++){const a=fs[j],phase=(mask>>j)&1;const l=phase===0;pr=mul(pr,l?params[a.i]:sub(O,params[a.i]));if((a.c+(l?a.d:0))===0)yes=false}
 if(yes)p=add(p,pr);
 }if(fs.length<3){nontrivial++;let s=cmp(weight(r,pv),p);if(s>0)positive++;if(s<0)negative++}allRisk=add(allRisk,p);return str(p)});
 ok(eq(allRisk,risk(groups,f)),"exhaust local group law");return {nontrivial,positive,negative,allRisk:str(allRisk),vals};
}
const independent=CE(Array.from({length:n},(_,v)=>singleton(v)),initial,true),before=CE(initialGroups.groups,initial),after=CE(info.groups,f);
return {n,m,L,h0,lambda:str(lambda),K:String(K),initialSupport:initB.active.length,initialComponents:initialGroups.comps.map(c=>({order:c.order,cycle:c.cyc})),initialGroups:initialGroups.groups,initialIndependentRisk:str(initialGroups.all),initialRisk:str(initialGroups.R),initialLawCheck:verifyLocalLaw(initialGroups.groups,initial),initialIndependentCE:independent,initialCorrelatedCE:before,trace,stop,finalh:basis(f).h,finalActualEdgeWeights:edges.map((e,i)=>({v:e.v,r:e.r,b:e.b,f:str(f[i])})),finalGroups:info.groups,finalIndependentRisk:str(info.all),finalRisk:str(info.R),finalLawCheck:verifyLocalLaw(info.groups,f),finalCorrelatedCE:after,actualRowsChecked:m*3,scope:"same fixed GQ L=n; exact actual slack transport, no source girth assumption"};
}
console.log(JSON.stringify(run(raw,old),null,2));
