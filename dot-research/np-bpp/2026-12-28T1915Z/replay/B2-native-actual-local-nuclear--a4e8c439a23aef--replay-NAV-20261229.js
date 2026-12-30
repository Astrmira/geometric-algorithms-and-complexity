function complete(C,t){
 const keep=t.length;
 function stats(){let d=Array.from({length:3},()=>new Int32Array(C)),p=new Map();for(let e of t)for(let a=0;a<3;a++){d[a][e[a]]++;for(let b=a+1;b<3;b++){let k=a+','+b+':'+e[a]+','+e[b];p.set(k,(p.get(k)||0)+1);}}return{d,p};}
 let st=stats();if(st.d.some(a=>Array.from(a).some(x=>x>3))||[...st.p.values()].some(x=>x!==1))throw Error('partial');
 const slots=st.d.map(a=>Array.from(a).flatMap((x,i)=>Array(3-x).fill(i))),M=slots[0].length;
 if(M<=36||slots.some(a=>a.length!==M))throw Error('slots');
 for(let i=0;i<M;i++)t.push(slots.map(a=>a[i]));
 const pair=(a,b,x,y)=>a<b?a+','+b+':'+x+','+y:b+','+a+':'+y+','+x;
 let swaps=0;
 for(;;){
  st=stats();let clash=null;
  outer:for(let i=keep;i<t.length;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)if(st.p.get(pair(a,b,t[i][a],t[i][b]))>1){clash=[i,b];break outer;}
  if(!clash)break;const [i,b]=clash,e=t[i];let donor=-1;
  outer:for(let j=keep;j<t.length;j++){if(i===j)continue;let f=t[j];for(let a=0;a<3;a++)if(a!==b&&(st.p.has(pair(a,b,e[a],f[b]))||st.p.has(pair(a,b,f[a],e[b]))))continue outer;donor=j;break;}
  if(donor<0)throw Error('no donor');[t[i][b],t[donor][b]]=[t[donor][b],t[i][b]];if(++swaps>10*M)throw Error('cap');
 }
 const N=3*C;st=stats();if(t.length!==N||st.d.some(a=>Array.from(a).some(x=>x!==3))||[...st.p.values()].some(x=>x!==1))throw Error('completion');
 return{C,N,keep,triples:t,swaps};
}
function nativeCheck(raw){
 const {C,N,triples:t}=raw;
 let d=Array.from({length:3},()=>new Int32Array(C)),pairs=new Set(),adj=Array.from({length:2*N},()=>[]);
 t.forEach((e,id)=>{for(let a=0;a<3;a++){
  d[a][e[a]]++;adj[a*C+e[a]].push(N+id);adj[N+id].push(a*C+e[a]);for(let b=a+1;b<3;b++){let k=a+','+b+':'+e[a]+','+e[b];if(pairs.has(k))throw Error('improper');pairs.add(k);}
 }});
 if(t.length!==N||d.some(a=>Array.from(a).some(x=>x!==3)))throw Error('degree');
 let seen=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(let v of adj[q[i]])if(!seen.has(v)){seen.add(v);q.push(v);}if(q.length!==2*N)throw Error('disconn');
}
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},
rat=(a,b=1n)=>{if(!b)throw Error('div');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>!a[0],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],R=a=>rat(BigInt(a));

const dot=(a,b)=>a.reduce((z,x,i)=>add(z,mul(x,b[i])),R(0)),vadd=(a,b)=>a.map((x,i)=>add(x,b[i])),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>A.map(a=>B[0].map((_,j)=>a.reduce((z,x,i)=>add(z,mul(x,B[i][j])),R(0)))),det2=A=>sub(mul(A[0][0],A[1][1]),mul(A[0][1],A[1][0])),inv2=A=>{let d=det2(A);if(zero(d))throw Error('singular');return [[div(A[1][1],d),div(neg(A[0][1]),d)],[div(neg(A[1][0]),d),div(A[0][0],d)]];};
function floorR(a){let[x,y]=a;return x>=0n?x/y:-((-x+y-1n)/y);}function floorSqrt(x){let lo=0n,hi=1n;while(hi*hi<=x)hi*=2n;while(lo+1n<hi){let m=(lo+hi)/2n;if(m*m<=x)lo=m;else hi=m;}return lo;}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0;}


function make(k,n){
 let t=[],C=k*(2*n-1),arc=[],offset=0;
 for(let i=0;i<k;i++){let a=i*(2*n-1),A=[];for(let j=0;j<n;j++)t.push([a+j,a+j,a+j]);
  for(let j=0;j<n-1;j++){let c=a+n+j,x=[a+j,a+j+1,c],y=[a+j+1,a+j,c];t.push(x,y,[c,c,c]);A.push([x,y]);}arc.push(A);
 }
 // Exchange one actual arc color across adjacent path components. Every component has distinct designated edges for its two possible neighbors.
 for(let i=0;i<k-1;i++){let x=arc[i][n-5][0],y=arc[i+1][2][0];[x[2],y[2]]=[y[2],x[2]];}
 let raw=complete(C,t);nativeCheck(raw);let seed=(0xc031af29^k^n)>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
 function sh(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 let p=Array.from({length:3},()=>sh(Array.from({length:C},(_,i)=>i))),order=[...sh(Array.from({length:raw.keep},(_,i)=>i)),...sh(Array.from({length:raw.N-raw.keep},(_,i)=>raw.keep+i))];raw.triples=order.map(e=>raw.triples[e].map((v,j)=>p[j][v]));nativeCheck(raw);return raw;
}
function parse(raw){
 const {C,keep,triples:t}=raw,Ladj=Array.from({length:C},()=>[]),Radj=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++){Ladj[t[e][0]].push(e);Radj[t[e][1]].push(e);}
 let mR=new Int32Array(C).fill(-1),mL=new Int32Array(C).fill(-1);
 function aug(u,S){for(let e of Ladj[u]){let v=t[e][1];if(S[v])continue;S[v]=1;let old=mR[v];if(old<0||aug(t[old][0],S)){mR[v]=e;mL[u]=e;return true;}}return false;}
 for(let i=0;i<C;i++)if(!aug(i,new Uint8Array(C)))throw Error('PM');
 let r=new Int32Array(C);for(let u=0;u<C;u++)r[t[mL[u]][1]]=u;
 let arrows=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)if(e!==mL[t[e][0]])arrows[t[e][0]].push(r[t[e][1]]);
 let reach=Array.from({length:C},(_,i)=>{let S=new Set([i]),Q=[i];for(let j=0;j<Q.length;j++)for(let v of arrows[Q[j]])if(!S.has(v)){S.add(v);Q.push(v);}return S;});
 let seen=new Set(),groups=[],fixed=[],gvars=[],varG=[],varJ=[],marker=[],edgeExpr=new Map(),edgeG=new Map();
 for(let i=0;i<C;i++)if(!seen.has(i)){
  let L=Array.from(reach[i]).filter(v=>reach[v].has(i));L.forEach(v=>seen.add(v));let R0=L.map(u=>t[mL[u]][1]),Rs=new Set(R0),Ls=new Set(L),es=L.flatMap(u=>Ladj[u].filter(e=>Rs.has(t[e][1]))),n=L.length;
  if(n===1){if(es.length!==1)throw Error('not fixed');fixed.push(es[0]);edgeExpr.set(es[0],{c:1,a:[]});continue;}
  let la=new Map(L.map(u=>[u,Ladj[u].filter(e=>Rs.has(t[e][1]))])),ra=new Map(R0.map(v=>[v,Radj[v].filter(e=>Ls.has(t[e][0]))]));
  let u=L.find(v=>la.get(v).length===2),v0=t[la.get(u).find(e=>ra.get(t[e][1]).length===2)][1],U=[u],V=[v0],diag=[],a=[],b=[];
  for(let j=0;j<n-1;j++){let eu=la.get(U[j]).find(e=>!V.includes(t[e][1])),ev=ra.get(V[j]).find(e=>!U.includes(t[e][0]));if(eu===undefined||ev===undefined)throw Error('path order');V.push(t[eu][1]);U.push(t[ev][0]);a.push(eu);b.push(ev);}
  for(let j=0;j<n;j++){let e=la.get(U[j]).find(e=>t[e][1]===V[j]);if(e===undefined)throw Error('diag');diag.push(e);}if(new Set([...diag,...a,...b]).size!==es.length||es.length!==3*n-2)throw Error('path complete');
  let g=groups.length,vs=[];for(let j=0;j<n-1;j++){let h=varG.length;varG.push(g);varJ.push(j);marker.push(a[j]);vs.push(h);edgeExpr.set(a[j],{c:0,a:[[h,1]]});edgeExpr.set(b[j],{c:0,a:[[h,1]]});}
  for(let j=0;j<n;j++)edgeExpr.set(diag[j],{c:1,a:[...(j>0?[[vs[j-1],-1]]:[]),...(j<n-1?[[vs[j],-1]]:[])]});
  es.forEach(e=>edgeG.set(e,g));groups.push({n,U,V,diag,a,b,es,vs});
 }
 if(edgeExpr.size!==keep)throw Error('face edge missed');return{groups,fixed,varG,varJ,marker,edgeExpr,edgeG};
}
function run(k,n){
 let raw=make(k,n),{C,N,keep,triples:t}=raw,A=parse(raw),{groups:G,fixed,varG,varJ,marker,edgeExpr,edgeG}=A,m=varG.length;
 if(G.length!==k||G.some(g=>g.n!==n)||fixed.length!==k*(n-1))throw Error('component counts');
 let y0=new Uint8Array(m);for(let g of G)y0[g.vs[Math.floor((n-1)/2)]]=1;
 const key=a=>[...new Set(a)].sort((a,b)=>a-b).join(','),ids=k=>k===''?[]:k.split(',').map(Number);
 function addTerm(P,S,c){if(!c)return;let a=[...new Set(S)].sort((x,y)=>x-y);for(let i=1;i<a.length;i++)if(varG[a[i]]===varG[a[i-1]]&&varJ[a[i]]===varJ[a[i-1]]+1)return;let k=a.join(','),v=(P.get(k)||0)+c;if(v)P.set(k,v);else P.delete(k);}
 function prod(P,Q){let A=new Map();for(let[k,p]of P)for(let[l,q]of Q)addTerm(A,[...ids(k),...ids(l)],p*q);return A;}
 let colors=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)colors[t[e][2]].push(e);
 for(let g of G)for(let e of g.diag)if(colors[t[e][2]].length!==1||colors[t[e][2]][0]!==e)throw Error('actual diagonal parity injection');
 let factors=new Map();for(let c=0;c<C;c++){
  let E=colors[c],scope=[...new Set(E.map(e=>edgeG.get(e)).filter(x=>x!==undefined))].sort((a,b)=>a-b),K=scope.join(','),f=factors.get(K);if(!f){f={scope,w:0,P:new Map()};factors.set(K,f);}f.w++;
  let P=new Map([['',1]]);for(let e of E){let x=edgeExpr.get(e),Q=new Map([['',1-2*x.c]]);for(let[j,v]of x.a)addTerm(Q,[j],-2*v);P=prod(P,Q);}addTerm(f.P,[],.5);for(let[S,p]of P)addTerm(f.P,ids(S),-.5*p);
 }
 let fbank=[...factors.values()],W=Array(k).fill(0),H=Array(m).fill(0),critical=Array.from({length:k},()=>new Set()),constant=0,cross=[];
 for(let f of fbank){f.scope.forEach(i=>W[i]+=f.w);
  // Reanchor the exact Boolean-reduced score polynomial. Every retained matching is a path independent set; this reduction is literal.
  let q=new Map();for(let[S,c]of f.P){let P=new Map([['',c]]);for(let i of ids(S)){let Z=new Map();if(y0[i])Z.set('',y0[i]);Z.set(String(i),1);P=prod(P,Z);}for(let[K,u]of P)addTerm(q,ids(K),u);}
  f.q0=q.get('')||0;constant+=f.q0;for(let[S,c]of q){let B=ids(S);if(B.length===1)H[B[0]]+=c;else if(B.length===2){if(varG[B[0]]===varG[B[1]]||f.scope.length!==2)throw Error('unexpected local nonlinear');critical[varG[B[0]]].add(B[0]);critical[varG[B[1]]].add(B[1]);cross.push({f,vars:B,h:c});}else if(B.length>2)throw Error('unexpected cubic');}
 }
 let refM=[...fixed];for(let g of G){let on=j=>j>=0&&j<g.vs.length&&Boolean(y0[g.vs[j]]);for(let j=0;j<n;j++)if(!on(j-1)&&!on(j))refM.push(g.diag[j]);for(let j=0;j<n-1;j++)if(on(j))refM.push(g.a[j],g.b[j]);}let rc=new Uint8Array(C);for(let e of refM)rc[t[e][2]]^=1;if(refM.length!==C||rc.reduce((a,b)=>a+b,0)!==constant)throw Error('literal non-target ref score');
 if(fbank.some(f=>[...f.P.values()].some(a=>!Number.isInteger(a))))throw Error('noninteger owner polynomial');
 if(cross.length!==k-1||cross.some(a=>Math.abs(a.h)!==4||a.f.w!==2)||fbank.reduce((a,f)=>a+f.w,0)!==C)throw Error('literal cross scope');
 let dscale=new Map(),K=Array.from({length:k},()=>R(0)),gGamma=[];
 for(let i=0;i<k;i++){let crit=new Set([...critical[i]].map(v=>marker[v])),z=rat(1n,2n*BigInt(Math.max(1,crit.size))),o=rat(1n,2n*BigInt(G[i].es.length));for(let e of G[i].es)dscale.set(e,crit.has(e)?z:o);
  let sum=G[i].es.reduce((s,e)=>add(s,mul(dscale.get(e),dscale.get(e))),R(0));if(cmp(sum,R(1))>0)throw Error('norm cert');}
 for(let a of cross){let[u,v]=a.vars,i=varG[u],j=varG[v],ata=div(R(1),dscale.get(marker[u])),atb=div(R(1),dscale.get(marker[v]));
  for(let [g,h]of[[i,j],[j,i]]){let omega=rat(BigInt(a.f.w),BigInt(W[g])),gamma=R(1);while(cmp(mul(div(gamma,R(2)),div(gamma,R(2))),omega)>=0)gamma=div(gamma,R(2));if(cmp(mul(gamma,gamma),omega)<0)throw Error('gamma');
   let c=mul(gamma,rat(BigInt(Math.abs(a.h)),2n*BigInt(a.f.w)));K[g]=add(K[g],mul(c,mul(ata,atb)));gGamma.push(gamma.join('/'));}}
 K=K.map(a=>cmp(a,R(1))<0?R(1):a);let menus=[],eps=rat(1n,4n),count=1n,totalMenu=0,dpPeak=0,primes=[];
 const round=x=>floorR(add(x,rat(1n,2n))),mod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p)),prime=p=>{if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;};
 for(let i=0;i<k;i++){let g=G[i],crit=[...critical[i]].sort((a,b)=>a-b),s=crit.length,aa=div(eps,mul(mul(add(K[i],R(1)),R(4096*(n+1))),R(Math.ceil(Math.sqrt(Math.max(1,s)))))),al=div(eps,R(256*(n+1))),Bz=-floorR(neg(div(R(2),aa))),Bl=-floorR(neg(div(add(R(2),mul(R(2),K[i])),al))),B0=Bz>Bl?Bz:Bl,rad=2n*B0+1n;
  let zOff=[],zWeight=[];for(let v of crit){let a=dscale.get(marker[v]);zOff.push(round(div(mul(R(-y0[v]),a),aa)));zWeight.push(round(div(a,aa)));}
  let lc=g.vs.map(v=>rat(BigInt(H[v]),BigInt(W[i]))),lconst=lc.reduce((z,a,j)=>sub(z,mul(a,R(y0[g.vs[j]]))),R(0)),lOff=round(div(lconst,al)),lWeight=lc.map(a=>round(div(a,al)));
  let constantCode=Array.from({length:s+1},(_,j)=>B0*rad**BigInt(j)).reduce((a,b)=>a+b,0n);for(let j=0;j<s;j++)constantCode+=zOff[j]*rad**BigInt(j);constantCode+=lOff*rad**BigInt(s);
  let weights=g.vs.map((v,j)=>lWeight[j]*rad**BigInt(s)+(crit.includes(v)?zWeight[crit.indexOf(v)]*rad**BigInt(crit.indexOf(v)):0n));
  function DP(p){const init=p===null?constantCode:mod(constantCode,p);let Z=[new Map([[init,0n]]),new Map()];for(let j=0;j<g.vs.length;j++){let U=[new Map(),new Map()];for(let b=0;b<2;b++)for(let[z,mask]of Z[b]){if(!U[0].has(z))U[0].set(z,mask);if(!b){let v=p===null?z+weights[j]:(z+mod(weights[j],p))%p;if(!U[1].has(v))U[1].set(v,mask|(1n<<BigInt(j)));}}Z=U;dpPeak=Math.max(dpPeak,Z[0].size+Z[1].size);}let D=new Map([...Z[0],...Z[1]]);return D;}
  let exact=DP(null),p=2;while(!prime(p)||new Set([...exact.keys()].map(v=>mod(v,p))).size!==exact.size)p++;let residue=DP(p);if(residue.size!==exact.size)throw Error('residue support');let menu=[];
  for(let code of exact.keys()){let mask=residue.get(mod(code,p));if(mask===undefined)throw Error('residue miss');let selected=j=>Number((mask>>BigInt(j))&1n),got=constantCode+weights.reduce((a,b,j)=>a+BigInt(selected(j))*b,0n);if(got!==code)throw Error('actual cost');for(let j=1;j<g.vs.length;j++)if(selected(j)&&selected(j-1))throw Error('not path matching');
   let zs=new Map();for(let j=0;j<s;j++){let v=crit[j],z=zOff[j]+BigInt(selected(varJ[v]))*zWeight[j];if(abs(z)>Bz)throw Error('box');zs.set(v,div(mul(R(z),aa),dscale.get(marker[v])));}
   let li=lOff+lWeight.reduce((z,a,j)=>z+a*BigInt(selected(j)),0n);if(abs(li)>Bl)throw Error('scalar box');menu.push({mask,zs,linear:mul(R(W[i]),mul(R(li),al)),code});}
  menus.push(menu);totalMenu+=menu.length;primes.push(p);let f0=1n,f1=1n;for(let j=0;j<g.vs.length;j++){let a=f0+f1;f0=f1;f1=a;} // independent sets on n-1 vertices = F_(n+1)
  count*=f1;
 }
 // Acquire actual interaction chain from original color scopes.
 let adj=Array.from({length:k},()=>[]);for(let a of cross){let[u,v]=a.vars,i=varG[u],j=varG[v];adj[i].push({j,a});adj[j].push({j:i,a});}
 let order=[adj.findIndex(a=>a.length===1)],conn=[];while(order.length<k){let i=order[order.length-1],x=adj[i].find(a=>!order.includes(a.j));if(!x)throw Error('chain');order.push(x.j);conn.push(x.a);}if(adj.some(a=>a.length>2))throw Error('width');
 function pairval(a,i,x,j,y){let[u,v]=a.vars;if(varG[u]!==i)[u,v]=[v,u];if(varG[u]!==i||varG[v]!==j)throw Error('owner');return mul(R(a.h),mul(x.zs.get(u),y.zs.get(v)));}
 let dp=menus[order[0]].map(a=>a.linear),back=[];
 for(let l=1;l<k;l++){let i=order[l-1],j=order[l],a=conn[l-1],nd=[],bk=[];for(let y of menus[j]){let best=null,b=-1;for(let h=0;h<menus[i].length;h++){let z=add(dp[h],pairval(a,i,menus[i][h],j,y));if(best===null||cmp(z,best)>0){best=z;b=h;}}nd.push(add(best,y.linear));bk.push(b);}dp=nd;back.push(bk);}
 let ix=0;for(let j=1;j<dp.length;j++)if(cmp(dp[j],dp[ix])>0)ix=j;let appr=add(R(constant),dp[ix]),chosen=Array(k);chosen[order[k-1]]=menus[order[k-1]][ix];for(let l=k-2;l>=0;l--){ix=back[l][ix];chosen[order[l]]=menus[order[l]][ix];}
 let M=[...fixed];for(let i=0;i<k;i++){let g=G[i],mask=chosen[i].mask,on=j=>j>=0&&j<g.vs.length&&Boolean((mask>>BigInt(j))&1n);for(let j=0;j<n;j++)if(!on(j-1)&&!on(j))M.push(g.diag[j]);for(let j=0;j<n-1;j++)if(on(j))M.push(g.a[j],g.b[j]);}
 let ct=new Uint8Array(N);for(let e of M)for(let j=0;j<3;j++)ct[j*C+t[e][j]]++;if(M.length!==C||ct.some(x=>x!==1))throw Error('physical target');
 let refQ=constant,err=sub(appr,R(C));if(err[0]<0n)err=neg(err);if(cmp(err,div(mul(eps,R(C)),R(8)))>0)throw Error('rounded physical');
 // Actual mixed-pair lower witness for disjoint SCC pairs in uniform global normalization.
 let pairTests=0;for(let l=0;l+1<k;l+=2){let u=conn[l].vars[0],v=conn[l].vars[1];if(y0[u]||y0[v]||Math.abs(varJ[u]-Math.floor((n-1)/2))<=1||Math.abs(varJ[v]-Math.floor((n-1)/2))<=1)throw Error('small switches');pairTests++;}
 text({k,n,N,C,keep,repairs:raw.swaps,forced:fixed.length,SCCs:G.length,localPMs:(()=>{let a=1n,b=1n;for(let j=0;j<n-1;j++){let c=a+b;a=b;b=c;}return b.toString();})(),PMs:count.toString(),parity:count.toString(),factors:fbank.length,cross:cross.length,Q0:refQ,Wsum:W.reduce((a,b)=>a+b,0),maxK:K.reduce((a,b)=>cmp(a,b)>0?a:b,R(0)).join('/'),maxLocalRank:Math.max(...critical.map(a=>a.size)),menuSizes:menus.map(m=>m.length),totalMenu,dpPeak,primes,actualInteractionWidth:1,globalNuclearLowerPairTests:pairTests,approxError:err.join('/'),Q:C,D:0});
}
run(6,24);run(8,36);
