(function run(){
const E=[[0,3],[1,2],[2,5],[3,4],[4,0],[5,1],[0,0],[1,4],[2,3],[3,1],[4,2],[5,5],[0,4],[1,1],[2,0],[3,3],[4,5],[5,2]],C=[5,4,1,0,4,4,1,2,0,2,2,0,3,5,3,3,5,1],w0=[2,2,2,1,1,1],w1=[2,2,1,2,1,1];
function ok(v,m){if(!v)throw Error(m)}
function rowbasis(A,p=5){let H=new Map;for(let a0 of A){let a=a0.map(v=>(v%p+p)%p);for(let j=0;j<a.length;j++)if(a[j]){let b=H.get(j);if(b){let z=a[j];a=a.map((x,k)=>(x-z*b[k]+p*p)%p)}else{let inv=1;while(a[j]*inv%p!==1)inv++;H.set(j,a.map(x=>x*inv%p));break}}}return [...H.values()]}
const rank=A=>rowbasis(A).length;
function gen(m){let e=[],c=[];for(let t=0;t<m;t++)for(let i=0;i<E.length;i++){e.push([6*t+E[i][0],6*((i===0?t+1:t)%m)+E[i][1]]);c.push(6*t+C[i])}return {e,c,n:6*m}}
function pm(G){let a=Array.from({length:G.n},()=>[]),out=[];G.e.forEach(([l,r],i)=>a[l].push([r,i]));function go(j,U,M){if(j===G.n){out.push(M);return}for(let[r,i]of a[j])if(!(U&(1n<<BigInt(r))))go(j+1,U|1n<<BigInt(r),M|1n<<BigInt(i))}go(0,0n,0n);return out}
let stats={ordinaryTests:0,rankChecks:0,patternTests:0,patternProfileChecks:0,pairTests:0,classMinWitnesses:0,footprintChecks:0,factorTuples:0,fullFactorCombos:0,exactObjectives:0};
function witness(G,ones,zeros,active=null){
 stats.ordinaryTests++;if(ones&zeros)return null;let L=new Set,R=new Set,a=Array.from({length:G.n},()=>[]);
 for(let i=0;i<G.e.length;i++)if(ones>>BigInt(i)&1n){let[l,r]=G.e[i];if(L.has(l)||R.has(r))return null;L.add(l);R.add(r)}
 let useL=Array.from({length:G.n},(_,i)=>i).filter(i=>(!active||active.has(i))&&!L.has(i)),useR=new Set(Array.from({length:G.n},(_,i)=>i).filter(i=>(!active||active.has(G.n+i))&&!R.has(i)));if(useL.length!==useR.size)return null;
 let U=new Set(useL);for(let i=0;i<G.e.length;i++)if(!((zeros|ones)>>BigInt(i)&1n)){let[l,r]=G.e[i];if(U.has(l)&&useR.has(r))a[l].push([r,i])}
 let M=Array(G.n).fill(null);function dfs(l,S){for(let[r,i]of a[l])if(!S.has(r)){S.add(r);if(M[r]===null||dfs(G.e[M[r]][0],S)){M[r]=i;return true}}return false}
 for(let l of useL)if(!dfs(l,new Set))return null;return M.reduce((z,i)=>i===null?z:z|1n<<BigInt(i),ones)
}
function pc(x){let n=0;for(;x;x&=x-1n)n++;return n}
function control(G,Ms,pins,requested,w,name){
 let ones=0n,zeros=0n;for(let[e,b]of pins)if(b)ones|=1n<<BigInt(e);else zeros|=1n<<BigInt(e);
 let F=Ms.filter(M=>(M&ones)===ones&&!(M&zeros)),Fset=new Set(F);ok(F.length,'face empty');let Q=Array(G.n).fill(0n);G.c.forEach((c,i)=>Q[c]|=1n<<BigInt(i));let X=F.map(M=>Q.map(c=>pc(M&c))),Xbasis=rowbasis(X.map(x=>x.map((v,i)=>v-X[0][i]))),allowed=[];
 for(let i=0;i<G.e.length;i++)if(witness(G,ones|1n<<BigInt(i),zeros)!==null)allowed.push(i);
 let R=Array.from({length:2*G.n},(_,v)=>allowed.map(i=>+(G.e[i][0]===v||G.e[i][1]+G.n===v))),D=Array.from({length:G.n},(_,c)=>allowed.map(i=>+(G.c[i]===c))),rr=rank(R),memo=new Map;
 const rk=I=>{let key=I.slice().sort((a,b)=>a-b).join(',');if(memo.has(key))return memo.get(key);let a=rank(R.concat(I.map(i=>D[i])))-rr,b=rank(Xbasis.map(x=>I.map(i=>x[i])));stats.rankChecks++;ok(a===b,'affine rank');memo.set(key,a);return a};
 let groups=requested;
 if(!groups){let V=Q.map((_,i)=>i).filter(i=>rk([i])>0),B=[];for(let i of V)if(rk(B.concat(i))>B.length)B.push(i);let par=Q.map((_,i)=>i);function f(i){while(par[i]!==i)i=par[i];return i}for(let i of V)for(let j of B)if(rk(B.filter(k=>k!==j).concat(i))===B.length)par[f(i)]=f(j);let H=new Map;for(let i of V){let j=f(i);if(!H.has(j))H.set(j,[]);H.get(j).push(i)}groups=[...H.values()].sort((a,b)=>a[0]-b[0]);for(let i=0;i<G.n;i++)if(!V.includes(i))groups.push([i])}
 let monitors=groups.map(g=>{let B=[];for(let i of g)if(rk(B.concat(i))>B.length)B.push(i);return B}),masks=monitors.map(g=>g.reduce((z,i)=>z|Q[i],0n)),menus=[];
 for(let g=0;g<groups.length;g++){
  let A=[],map=new Map;for(let i=0;i<F.length;i++){let key=F[i]&masks[g];if(!map.has(key))map.set(key,[]);map.get(key).push(i)}
  for(let t=masks[g];;t=(t-1n)&masks[g]){stats.patternTests++;let M=witness(G,ones|t,zeros|(masks[g]^t));if(M!==null){let profile=groups[g].map(i=>pc(M&Q[i])),cost=profile.reduce((s,v,j)=>s+(v===0?w[groups[g][j]]:0),0);ok(map.has(t),'false menu');for(let i of map.get(t)){stats.patternProfileChecks++;ok(groups[g].every((j,k)=>X[i][j]===profile[k]),'profile not determined')}A.push({t,profile,cost})}if(t===0n)break}
  ok(A.length===map.size,'menu completeness');menus.push(A)
 }
 let modes=menus.flatMap((A,g)=>A.map((m,i)=>({g,i,...m}))),par=modes.map((_,i)=>i),pair=new Set;function ff(i){while(par[i]!==i)i=par[i];return i}
 for(let i=0;i<modes.length;i++)for(let j=i+1;j<modes.length;j++)if(modes[i].g!==modes[j].g){stats.pairTests++;let a=modes[i],b=modes[j],mask=masks[a.g]|masks[b.g],t=a.t|b.t;if(witness(G,ones|t,zeros|(mask^t))!==null){par[ff(i)]=ff(j);pair.add(i+','+j)}}
 let classes=new Map;for(let i=0;i<modes.length;i++){let j=ff(i);if(!classes.has(j))classes.set(j,[]);classes.get(j).push(i)}
 let classRec=[],Mmask=masks.reduce((a,b)=>a|b,0n);
 for(let A of classes.values()){
  let K=groups.map((_,g)=>A.filter(i=>modes[i].g===g));ok(K.every(a=>a.length),'class misses group');
  let chosen=K.map(a=>a.reduce((j,i)=>modes[i].cost<modes[j].cost?i:j,a[0])),low=chosen.reduce((s,i)=>s+modes[i].cost,0),t=chosen.reduce((s,i)=>s|modes[i].t,0n),M=witness(G,ones|t,zeros|(Mmask^t));
  if(M!==null){stats.classMinWitnesses++;ok(Q.reduce((s,q,i)=>s+((M&q)?0:w[i]),0)===low,'class witness exact cost')}
  let complete=true;for(let i of A)for(let j of A)if(i<j&&modes[i].g!==modes[j].g&&!pair.has(i+','+j))complete=false;classRec.push({counts:K.map(x=>x.length),low,valid:M!==null,complete})
 }
 let trueOpt=Math.min(...F.map(M=>Q.reduce((s,q,i)=>s+((M&q)?0:w[i]),0))),lower=Math.min(...classRec.map(x=>x.low));ok(lower<=trueOpt,'class lower');let classExact=classRec.some(x=>x.low===lower&&x.valid);if(classExact)ok(lower===trueOpt,'class exact');
 function fp(t){let A=new Set;for(let e=0;e<G.e.length;e++)if(t>>BigInt(e)&1n){let[l,r]=G.e[e];ok(!A.has(l)&&!A.has(G.n+r),'mode forced conflict');A.add(l);A.add(G.n+r)}return [...A].sort((a,b)=>a-b)}
 let compact=menus.map(A=>{let H=new Map;for(let m of A){let key=fp(m.t).join(',');if(!H.has(key)||H.get(key).cost>m.cost)H.set(key,{...m,fp:fp(m.t)})}return [...H.values()]});
 for(let g=0;g<menus.length;g++){let H=new Map(compact[g].map(m=>[m.fp.join(','),m])),replace=new Map(menus[g].map(a=>[a.t,H.get(fp(a.t).join(','))]));for(let M of F){let a=M&masks[g],b=replace.get(a);stats.footprintChecks++;ok(Fset.has((M&~masks[g])|b.t),'footprint interchangeability')}}
 let free=G.e.map((_,i)=>i).filter(i=>!((Mmask|ones|zeros)>>BigInt(i)&1n)),ad=Array.from({length:2*G.n},()=>[]),Fmask=free.reduce((z,i)=>z|1n<<BigInt(i),0n),base=ones&~Mmask;for(let i of free){let[l,r]=G.e[i];ad[l].push(G.n+r);ad[G.n+r].push(l)}
 let seen=new Set,fac=[];
 for(let v=0;v<ad.length;v++)if(!seen.has(v)){let U=[v];seen.add(v);for(let z of U)for(let t of ad[z])if(!seen.has(t)){seen.add(t);U.push(t)}let set=new Set(U),scope=groups.map((_,g)=>G.e.some(([l,r],i)=>((masks[g]>>BigInt(i))&1n)&&(set.has(l)||set.has(G.n+r)))?g:-1).filter(g=>g>=0);fac.push({U,scope,ok:new Set})}
 function factorFeasible(f,A){let U=new Set(f.U),occ=new Set,forced=base;for(let g of f.scope)forced|=A[g].t;for(let i=0;i<G.e.length;i++)if(forced>>BigInt(i)&1n){let[l,r]=G.e[i];for(let v of[l,G.n+r])if(U.has(v)){if(occ.has(v))return false;occ.add(v)}}let active=new Set(f.U.filter(v=>!occ.has(v)));return witness(G,0n,((1n<<BigInt(G.e.length))-1n)^Fmask,active)!==null}
 for(let f of fac){let A=Array(groups.length);function rec(j,key){if(j===f.scope.length){stats.factorTuples++;if(factorFeasible(f,A))f.ok.add(key.join(','));return}let g=f.scope[j];for(let i=0;i<compact[g].length;i++){A[g]=compact[g][i];rec(j+1,key.concat(i))}}rec(0,[])}
 let product=compact.reduce((z,A)=>z*A.length,1),min=Infinity,feasible=0;
 function rec(g,A){if(g===groups.length){stats.fullFactorCombos++;let valid=fac.every(f=>f.ok.has(f.scope.map(j=>A[j]).join(','))),t=A.reduce((z,i,j)=>z|compact[j][i].t,0n),M=witness(G,ones|t,zeros|(Mmask^t));ok(valid===(M!==null),'exact free factors');if(valid){feasible++;let c=A.reduce((s,i,j)=>s+compact[j][i].cost,0);ok(c===Q.reduce((s,q,i)=>s+((M&q)?0:w[i]),0),'factor exact cost');min=Math.min(min,c)}return}for(let i=0;i<compact[g].length;i++)rec(g+1,A.concat(i))}
 rec(0,[]);ok(min===trueOpt,'factor optimum');stats.exactObjectives++;
 // specific higher-order tuple before compacting: pairwise feasible and rejected by actual component factor.
 let higher=null;if(name.includes('higher')){let bad=[8n,131076n,0n,16n,1n],A=menus.map((g,i)=>g.find(m=>m.t===bad[i]));ok(A.every(Boolean),'bad mode exists');for(let i=0;i<bad.length;i++)for(let j=i+1;j<bad.length;j++){let t=bad[i]|bad[j],mask=masks[i]|masks[j];ok(witness(G,ones|t,zeros|(mask^t))!==null,'bad pair infeasible')}let t=bad.reduce((z,x)=>z|x,0n);ok(witness(G,ones|t,zeros|(Mmask^t))===null,'bad tuple unexpectedly feasible');let fail=fac.filter(f=>!factorFeasible(f,A));ok(fail.length>0,'bad factor not found');higher=fail.map(f=>({vertices:f.U,scope:f.scope}))}
 return {name,groups,monitors,menus:menus.map(A=>A.length),classRec,lower,classExact,compact:compact.map(A=>A.length),factorCount:fac.length,maxArity:Math.max(...fac.map(f=>f.scope.length)),product,feasible,trueOpt,freeEdges:free.length,higher}
}
let out=[];for(let m=1;m<=4;m++){let G=gen(m),M=pm(G),w=Array.from({length:G.n},(_,i)=>(Math.floor(i/6)%2?w1:w0)[i%6]);out.push(control(G,M,[],null,w,'NO6×'+m))}
let G=gen(1),M=pm(G);out.push(control(G,M,[[0,1],[2,1]],[[0,2],[1],[3],[4],[5]],Array(6).fill(1),'NO6 partial higher face'));
return {stats,out}})();
