"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);},pop=x=>{let n=0;while(x){x&=x-1;n++;}return n};
function adj(n,E){let A=Array.from({length:n},()=>[]);for(let[a,b]of E){A[a].push(b);A[b].push(a);}return A;}
let rooted=[[],["()"]];for(let n=2;n<=12;n++){
 let pool=[];for(let k=1;k<n;k++)for(let r of rooted[k])pool.push([r,k]);pool.sort((a,b)=>a[0].localeCompare(b[0]));
 let O=[];function rec(rem,min,V){if(rem===0){O.push("("+V.join("")+")");return;}if(V.length>=4)return;for(let i=min;i<pool.length;i++)if(pool[i][1]<=rem){V.push(pool[i][0]);rec(rem-pool[i][1],i,V);V.pop();}}
 rec(n-1,0,[]);rooted[n]=[...new Set(O)];
}
function decode(s){let E=[],stack=[],n=0;for(let c of s)if(c==="("){let v=n++;if(stack.length)E.push([stack[stack.length-1],v]);stack.push(v);}else stack.pop();return {n,E};}
function treeKey(G){let A=adj(G.n,G.E);if(A.some(x=>x.length>4))return null;function enc(v,p){return "("+A[v].filter(x=>x!==p).map(x=>enc(x,v)).sort().join("")+")";}return A.map((_,i)=>enc(i,-1)).sort()[0];}
let T=[];for(let n=2;n<=12;n++){let seen=new Set(),G=[];for(let s of rooted[n]){let g=decode(s),k=treeKey(g);if(k&&!seen.has(k)){seen.add(k);G.push(g);}}T[n]=G;}
function canonical(n,E){
 let A=adj(n,E),N=A.map(a=>new Set(a));
 function ref(C){while(true){let K=C.map((x,i)=>x+"|"+A[i].map(j=>C[j]).sort((a,b)=>a-b).join(",")),U=[...new Set(K)].sort(),D=K.map(k=>U.indexOf(k));if(new Set(D).size===new Set(C).size)return D;C=D;}}
 function rec(C){C=ref(C);let G=new Map();for(let i=0;i<n;i++){if(!G.has(C[i]))G.set(C[i],[]);G.get(C[i]).push(i);}if(G.size===n){let P=[...Array(n).keys()].sort((a,b)=>C[a]-C[b]),s="";for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)s+=N[P[i]].has(P[j])?"1":"0";return s;}
  let L=[...G.entries()].filter(([k,a])=>a.length>1).sort((a,b)=>a[1].length-b[1].length||a[0]-b[0])[0][1],best=null;for(let v of L){let D=C.slice();D[v]=n;let s=rec(D);if(best===null||s<best)best=s;}return best;
 }return rec(A.map(a=>a.length));
}
function valid(n,E){
 let A=adj(n,E),N=A.map(a=>new Set(a));if(A.some(a=>a.length>4))return false;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(A[a].filter(x=>N[b].has(x)).length>=3)return false;
 let C4=new Map(),bad=false;
 for(let s=0;s<n&&!bad;s++){
  let path=[s],seen=new Set(path);
  function rec(u){for(let v of A[u])if(v===s&&path.length>=3){if(path.length===3||path.length===5||path.length===7){bad=true;return;}if(path.length===4){let V=path.slice().sort((a,b)=>a-b).join(",");C4.set(V,path.slice());}}
   else if(v>s&&!seen.has(v)&&path.length<7){path.push(v);seen.add(v);rec(v);seen.delete(v);path.pop();if(bad)return;}
  }rec(s);
 }if(bad)return false;
 let used=new Set();for(let P of C4.values())for(let v of P){if(used.has(v))return false;used.add(v);}
 for(let P of C4.values()){
  let C=new Set(P),left=new Set([...Array(n).keys()].filter(x=>!C.has(x)));
  while(left.size){let Q=[left.values().next().value];left.delete(Q[0]);let B=new Set();for(let j=0;j<Q.length;j++)for(let v of A[Q[j]]){if(C.has(v))B.add(P.indexOf(v)%2);else if(left.delete(v))Q.push(v);}if(B.size>1)return false;}
  for(let k of [0,1]){let a=P[k],b=P[k+2];for(let e of A[a])if(!C.has(e))for(let f of A[b])if(!C.has(f)&&N[e].has(f))return false;}
 }return true;
}
let all=[];
for(let n=2;n<=12;n++){
 let G=T[n].map(g=>({...g,e:g.E.length})),by={};by[n-1]=G;
 for(let e=n;e<=11;e++){let prev=by[e-1]??[],seen=new Set(),O=[];for(let g of prev){let A=adj(n,g.E),N=A.map(a=>new Set(a));for(let a=0;a<n;a++)if(A[a].length<4)for(let b=a+1;b<n;b++)if(A[b].length<4&&!N[a].has(b)){let E=g.E.concat([[a,b]]);if(!valid(n,E))continue;let k=canonical(n,E);if(!seen.has(k)){seen.add(k);O.push({n,E,e});}}}by[e]=O;}
 all.push(...Object.values(by).flat());
}
function match(A){let memo=new Map([[0,0]]);function f(mask){if(memo.has(mask))return memo.get(mask);let p=31-Math.clz32(mask&-mask),M=mask^(1<<p),best=f(M);for(let q of A[p])if(M>>q&1)best=Math.max(best,1+f(M^(1<<q)));memo.set(mask,best);return best;}return f((1<<A.length)-1);}
for(let g of all)g.mu=match(adj(g.n,g.E));
let banks=[];function rec(target,rem,start,L,v,mu){if(!rem){banks.push({m:target,v,mu,L});return;}for(let i=start;i<all.length;i++){let g=all[i];if(g.e<=rem&&v+g.n<=16&&mu+g.mu<=6)rec(target,rem-g.e,i,L.concat(i),v+g.n,mu+g.mu);}}
for(let m=10;m<=10;m++)rec(m,m,0,[],0,0);
function packingBound(B){let E=[],v=0;for(let i of B.L){let G=all[i];E.push(...G.E.map(a=>a.map(x=>x+v)));v+=G.n;}let A=adj(v,E),F=A.map((a,i)=>{let N=new Set(a);for(let j of a)for(let k of A[j])if(k!==i)N.add(k);return [...N].reduce((m,x)=>m|(1<<x),0);});
 let c=0,p=Math.max(0,v-8),f=Math.max(0,8-v);function gen(i,Y,N){if(i===v){if(pop(Y)>=p)c++;return;}gen(i+1,Y,N);if(!(N>>i&1))gen(i+1,Y|1<<i,N|F[i]);}gen(0,0,0);return c*2**f;
}

let targets=[{"n":8,"E":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[0,3],[1,6],[4,7]]},{"n":10,"E":[[0,1],[1,2],[2,3],[3,4],[0,3],[5,6],[6,7],[7,8],[8,9],[5,8]]},{"n":10,"E":[[0,1],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[2,5],[6,9]]}];
function bankKey(v,E){let A=adj(v,E),L=new Set([...Array(v).keys()]),keys=[];while(L.size){let Q=[L.values().next().value];L.delete(Q[0]);for(let i=0;i<Q.length;i++)for(let x of A[Q[i]])if(L.delete(x))Q.push(x);let idx=new Map(Q.map((x,i)=>[x,i])),D=E.filter(([u,w])=>idx.has(u)&&idx.has(w)).map(([u,w])=>[idx.get(u),idx.get(w)]);keys.push(Q.length+":"+canonical(Q.length,D));}return keys.sort().join("/");}
let targetKeys=new Set(targets.map(a=>bankKey(a.n,a.E)));banks=banks.filter(B=>{let v=0,E=[];for(let i of B.L){let G=all[i];E.push(...G.E.map(a=>a.map(x=>x+v)));v+=G.n;}return targetKeys.has(bankKey(v,E));});
ck(banks.length===3,"surviving bank count");
let packs=[],packingExcluded={};for(let B of banks){B.up=packingBound(B);if(B.up>=17-B.m)packs.push(B);else packingExcluded[B.m]=(packingExcluded[B.m]||0)+1;}

function solve(B,all,limitPairs=20000,limitClauses=20000){
 const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n},bp=x=>{let n=0;while(x){x&=x-1n;n++;}return n};
 let E=[],v=0;for(let i of B.L){let G=all[i];E.push(...G.E.map(a=>a.map(x=>x+v)));v+=G.n;}let A=Array.from({length:v},()=>[]);for(let [a,b]of E){A[a].push(b);A[b].push(a);}let dist=A.map((_,i)=>{let d=Array(v).fill(99),Q=[i];d[i]=0;for(let j=0;j<Q.length;j++)for(let x of A[Q[j]])if(d[x]===99){d[x]=d[Q[j]]+1;Q.push(x);}return d;});
 // Every outside component of an S square lies on the side opposite
// the matching darts of the parity to which it attaches.
let forbid=A.map((_,a)=>dist[a].map(x=>x<4));
let squares=new Map();for(let a=0;a<v;a++)for(let b of A[a])if(b>a)for(let c of A[b])if(c>a&&c!==a)for(let d of A[c])if(d>a&&d!==b&&A[d].includes(a)){let P=[a,b,c,d],key=P.slice().sort((x,y)=>x-y).join(",");squares.set(key,P);}
for(let P of squares.values()){
 let C=new Set(P),L=new Set([...Array(v).keys()].filter(x=>!C.has(x)));
 while(L.size){let Q=[L.values().next().value];L.delete(Q[0]);let T=new Set();for(let i=0;i<Q.length;i++)for(let z of A[Q[i]]){if(C.has(z))T.add(P.indexOf(z)%2);else if(L.delete(z))Q.push(z);}
  for(let parity of T)for(let a of [P[parity],P[parity+2]])for(let b of Q)forbid[a][b]=forbid[b][a]=true;
 }
}
let F2=[];for(let a=0;a<v;a++)for(let b=a+1;b<v;b++)if(dist[a][b]===2)F2.push((1<<a)|(1<<b));
 let conflict=dist.map(d=>d.reduce((m,x,j)=>m|(x===1||x===2?1<<j:0),0)),packs=[];function genP(i,mask,forbid){if(i===v){packs.push(mask);return;}genP(i+1,mask,forbid);if(!(forbid>>i&1))genP(i+1,mask|1<<i,forbid|conflict[i]);}genP(0,0,0);
 let Se=new Set(E.map(([a,b])=>(1<<a)|(1<<b))),groups=[];
 let r=17-B.m,PN=0,PL=0,CN=0,limited=false;
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let A=E[i],B0=E[j];if(A.some(a=>B0.some(b=>a!==b&&dist[a][b]===2)))continue;let opt=[];for(let a of A)for(let b of B0)if(a!==b&&dist[a][b]!==1)opt.push((1<<a)|(1<<b));opt=[...new Set(opt)];if(!opt.length)return {kind:"excluded",pairNodes:PN,pairLeaves:PL,clauseNodes:CN};groups.push(opt);}
 function test(P,singles,needed,free){
  PL++;
  let pairMask=P.map(([a,b])=>(1<<a)|(1<<b)),bits=singles.map(a=>[0,1<<a]).concat(P.map(([a,b])=>[1<<a,1<<b]));let full=[];
  function gen(i,Y){if(i===bits.length){if(F2.some(z=>(Y&z)===z))return;full.push(Y);return;}for(let z of bits[i])gen(i+1,Y|z);}gen(0,0);
  if(!full.length)return null;
  let proj=full.slice(),extra=[];full=[];for(let y of proj)for(let k=0;k<2**free;k++){full.push(y);extra.push(k);}needed=17-B.m;
  let WM=[...Se].map(z=>{let M=0n;for(let i=0;i<full.length;i++)if((full[i]&z)===z)M|=1n<<BigInt(i);return M;});if(WM.some(x=>!x))return null;
  let R=(1n<<BigInt(full.length))-1n;for(let x of WM)R&=~x;
  if(bp(R)<needed)return null;
  
 let M=Array(v).fill(-1),coord=Array(v).fill(-1),V=v,t=0;
 for(let[a,b]of P){M[a]=b;M[b]=a;coord[a]=coord[b]=t++;}
 for(let a of singles){M[a]=V;M[V]=a;coord[a]=coord[V]=t++;V++;}
 let untouched=[];while(t<8){let a=V++,b=V++;M[a]=b;M[b]=a;coord[a]=coord[b]=t++;untouched.push([a,b]);}
 if(t!==8||V!==16||untouched.length!==free)throw Error("pair completion invariant");
 let physicalMasks=[],ALL=(1n<<BigInt(full.length))-1n;
 for(let a=0;a<v;a++){let L=0n;for(let i=0;i<full.length;i++)if(full[i]>>a&1)L|=1n<<BigInt(i);physicalMasks[a]=L;physicalMasks[M[a]]=ALL^L;}
 for(let h=0;h<untouched.length;h++){let[a,b]=untouched[h],L=0n;for(let i=0;i<full.length;i++)if(extra[i]>>h&1)L|=1n<<BigInt(i);physicalMasks[a]=L;physicalMasks[b]=ALL^L;}
 let CE=E.map(([a,b])=>[coord[a],coord[b]]),sd=A.map(a=>a.length),ME=Array(8);
 for(let a=0;a<16;a++)if(a<M[a])ME[coord[a]]=[a,M[a]];
 let HE=E.concat(ME),H=Array.from({length:16},()=>[]);
 for(let i=0;i<HE.length;i++){let[a,b]=HE[i];H[a].push([b,i]);H[b].push([a,i]);}
 const key=(a,b)=>a<b?a*16+b:b*16+a,dec=k=>[k>>4,k&15];
 let reqCache=new Map();for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)reqCache.set(key(a,b),physicalMasks[a]&physicalMasks[b]&R);
 let longCycles=[];
 for(let n of [5,6]){
  let seen=new Set();for(let a=0;a<16;a++){
   let L=[a],Q=[];
   function rec(u,mc){
    if(L.length===n){
     for(let[b,e]of H[u])if(b===a&&mc+(e>=10?1:0)===2&&!Q.includes(e)){
      let E=Q.concat(e),K=E.map(x=>x<10?"S":"M").join("");if((K+K).includes("SSS"))continue;
      let k=E.slice().sort((x,y)=>x-y).join(",");if(seen.has(k))continue;seen.add(k);longCycles.push({n,edges:E});
     }return;
    }
    for(let[b,e]of H[u])if(b>a&&!L.includes(b)&&mc+(e>=10?1:0)<=2){L.push(b);Q.push(e);rec(b,mc+(e>=10?1:0));Q.pop();L.pop();}
   }
   rec(a,0);
  }
 }
 if(!longCycles.length)return null;
 const pathMemo=new Map();
 function paths(seq){
   if(pathMemo.has(seq))return pathMemo.get(seq);let O=[];for(let a=0;a<16;a++){
    let Q=[],P=[a];function rec(u,i){if(i===seq.length){O.push({a,b:u,E:Q.slice()});return;}
     for(let[v,e]of H[u])if((e>=10?"M":"S")===seq[i]&&e!==Q.at(-1)&&Q.filter(x=>x===e).length<2){Q.push(e);P.push(v);rec(v,i+1);P.pop();Q.pop();}
    }rec(a,0);
   }pathMemo.set(seq,O);return O;
 }
 let CBank=[],CBSeen=new Set();
 function synth(Cycle,D){
   let side=Array(18).fill(2),known=D.corners;
   for(let e of Cycle.edges.concat(D.edges))if(--side[e]<0)return;
   let demand=side.slice(10),C=[];
   function add(e){if(e===10){if(demand.some(x=>x))return;
    let K=C.slice().sort((a,b)=>a-b),Z=K.concat(known),ID=K.map(()=>-1).concat([0,0]),s=K.join(",")+"|"+known.join(",");
    if(Z.length!==15)throw Error("known corner count");if(CBSeen.has(s))return;CBSeen.add(s);
    let mask=Z.map(k=>reqCache.get(k));if(mask.some(x=>!x))return;
    for(let i=0;i<15;i++){let n=Z.filter(x=>x===Z[i]).length;if(bp(mask[i])<n)return;}
    CBank.push({X:Z,ID,mask});return;}
   let[a,b]=E[e],[u,w]=CE[e],cap=side[e],k0=key(b,M[a]),k1=key(a,M[b]);
   for(let q=0;q<=cap;q++){let r=cap-q;if(q>demand[u]||r>demand[w]||q===2&&sd[a]!==1||r===2&&sd[b]!==1)continue;if(q&&!reqCache.get(k0)||r&&!reqCache.get(k1))continue;
    demand[u]-=q;demand[w]-=r;for(let i=0;i<q;i++)C.push(k0);for(let i=0;i<r;i++)C.push(k1);add(e+1);for(let i=0;i<cap;i++)C.pop();demand[u]+=q;demand[w]+=r;
   }
  }add(0);
 }
 for(let Cycle of longCycles){
  let sc=Cycle.n===6?3:4,seen=new Set();
  for(let i=0;i<=2;i++)for(let j=0;j<=2;j++)for(let k=0;k<=2;k++)if(i+j+k===sc){
   for(let P of paths("S".repeat(i)+"M"+"S".repeat(j)))for(let Q of paths("S".repeat(k))){
    let a=P.a,b=P.b,c=Q.a,d=Q.b;if(a===d||b===c||M[a]===d||M[b]===c)continue;
    let K=[key(a,d),key(b,c)].sort((x,y)=>x-y);if(K.some(k=>!reqCache.get(k)))continue;
    let E=P.E.concat(Q.E).sort((a,b)=>a-b),kk=E.join(",")+"|"+K.join(",");if(seen.has(kk))continue;seen.add(kk);
    synth(Cycle,{edges:E,corners:K});
   }
  }
 }
 if(!CBank.length)return null;
 function quick(C,Q){let L=C.mask.map(z=>z&Q);if(L.some(z=>!z))return false;for(let i=0;i<L.length;i++){let n=C.X.filter(k=>k===C.X[i]).length;if(bp(L[i])<n)return false;}return true;}
 function possibleCorners(Q){return CBank.some(C=>quick(C,Q));}
 function possibleBlocks(W){
   let Q=W&R;
   for(let C of CBank){
    if(!quick(C,Q))continue;
    let D=new Map();for(let i=0;i<15;i++){let k=C.X[i];if(!D.has(k))D.set(k,[]);D.get(k).push(i);}
    let words=new Map(),single=[];
    function diffID(i,j){return C.ID[i]===-1||C.ID[i]!==C.ID[j];}
    for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)if(M[a]!==b)for(let c=b+1;c<16;c++)if(M[a]!==c&&M[b]!==c){
     let V=[a,b,c],B0=physicalMasks[a]&physicalMasks[b]&physicalMasks[c]&R;if(!(B0&Q))continue;let id=(1<<a)|(1<<b)|(1<<c),pp=[key(a,b),key(b,c),key(a,c)],third=[c,a,b];
     let Ls=pp.map(p=>D.get(p)??[]);
     for(let i of Ls[0])for(let j of Ls[1])if(diffID(i,j))for(let k of Ls[2])if(diffID(i,k)&&diffID(j,k))single.push({id,B:B0,used:(1<<i)|(1<<j)|(1<<k)});
     for(let k=0;k<3;k++){let p=pp[k],L1=Ls[(k+1)%3],L2=Ls[(k+2)%3];if(!L1.length||!L2.length)continue;if(!words.has(p))words.set(p,[]);let L=words.get(p);
       for(let i of L1)for(let j of L2)if(diffID(i,j))L.push({id,B:B0,third:third[k],used:(1<<i)|(1<<j)});
     }
    }
    let blocks=[],has=Array.from({length:15},()=>[]);
    function push(z){let i=blocks.length;blocks.push(z);for(let j=0;j<15;j++)if(z.used>>j&1)has[j].push(i);}
    for(let a of single)push({used:a.used,words:[a],ban:ALL,isSingle:1});
    if(!single.length)continue;
    for(let L of words.values())for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
     let a=L[i],b=L[j];if(a.id===b.id||a.used&b.used)continue;
     let ban=~(physicalMasks[a.third]&physicalMasks[b.third]),U=W&ban;if(!(U&R&a.B&~b.B)||!(U&R&b.B&~a.B))continue;if(bp(U&R)<7||WM.some(z=>!(U&z)))continue;
     push({used:a.used|b.used,words:[a,b],ban,isSingle:0});
    }
    if(has.some(a=>!a.length))continue;
    function priv(L,U){for(let i=0;i<L.length;i++){let z=U&R&L[i].B;for(let j=0;j<L.length;j++)if(i!==j)z&=~L[j].B;if(!z)return false;}return true;}
    let nodes=0;
    function rec(used,L,U,k,ns){
     if(++nodes>1000000){limited=true;return false;}
     if(k>4||ns>1||bp(U&R)<7||!priv(L,U)||WM.some(z=>!(U&z))||!noFour(U,U&R))return false;
     if(used===32767)return k===4&&ns===1;
     let best=null;
     for(let i=0;i<15;i++)if(!(used>>i&1)){let X=has[i].filter(j=>{let b=blocks[j];return !(used&b.used)&&!(ns&&b.isSingle)&&!b.words.some(q=>L.some(x=>x.id===q.id));});if(!X.length)return false;if(!best||X.length<best.length){best=X;if(X.length===1)break;}}
     for(let j of best){let b=blocks[j];if(rec(used|b.used,L.concat(b.words),U&b.ban,k+1,ns+b.isSingle))return true;if(limited)return false;}return false;
    }
    if(rec(0,[],W,0,0))return true;if(limited)return false;
   }return false;
 }

 let GG=[];for(let O of groups){if(O.some(z=>pairMask.includes(z)))continue;
   let M=[];for(let z of O){let b=0n;for(let i=0;i<full.length;i++)if((full[i]&z)!==z)b|=1n<<BigInt(i);if(!M.includes(b))M.push(b);}GG.push(M);
  }
  let seen=new Set(),W=(1n<<BigInt(full.length))-1n;
  const lits=[];for(let a=0;a<16;a++)lits.push(physicalMasks[a]);
  function noFour(U,Q){
   let masks=lits.map(L=>L&U),N=masks.length,F=Array(N).fill(0);
   if(masks.some(M=>!M))return false;
   let lower=[];for(let i=0;i<N;i++){let Z=masks[M[i]],k=0;for(let a=0;a<16;a++)if(a<M[a]&&(!(Z&masks[a])||!(Z&masks[M[a]])))k++;lower[i]=Math.min(16,2*k+1);if(WM.filter(z=>z&masks[i]).length+bp(Q&masks[i])<lower[i])return false;}
   for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(!(masks[i]&masks[j])){F[i]|=1<<j;F[j]|=1<<i;}
   function clique(mask,k,w){if(k>=5||w>17)return true;while(mask){let a=31-Math.clz32(mask&-mask);mask^=1<<a;if(clique(mask&F[a],k+1,w+lower[a]))return true;}return false;}if(clique((1<<N)-1,0,0))return false;
   return true;
  }
  function clauses(W){
   if(++CN>limitClauses){limited=true;return null;}
   let Q=W&R;if(bp(Q)<needed||WM.some(x=>!(W&x))||!noFour(W,Q)||!possibleCorners(Q))return null;
   let key=W.toString();if(seen.has(key))return null;seen.add(key);
   let best=null,score=Infinity;
   for(let O of GG){if(O.some(b=>(W&b)===W))continue;let A=[...new Set(O.map(b=>W&b))].filter(X=>bp(X&R)>=needed&&WM.every(z=>X&z));
    if(!A.length)return null;A=A.filter((x,i)=>!A.some((y,j)=>j!==i&&(x&y)===x));let sc=A.reduce((a,x)=>a+bp(x&R),0);
    if(!best||A.length<best.length||A.length===best.length&&sc<score){best=A;score=sc;}
   }
   if(!best)return possibleBlocks(W)?W:null;
   for(let M of best.sort((a,b)=>bp(b&R)-bp(a&R))){let z=clauses(M);if(z!==null)return z;if(limited)return null;}return null;
  }
  let W2=clauses(W);if(W2!==null){let allowed=full.filter((_,i)=>W2>>BigInt(i)&1n),res=full.filter((_,i)=>(W2&R)>>BigInt(i)&1n);return {P,singles,allowed,res};}return null;
 }
 function canon(P,singles){
  let G=A.map(z=>z.map(x=>[x,1]));for(let [a,b]of P){G[a].push([b,2]);G[b].push([a,2]);}
  let color=Array(v).fill(0);for(let a of singles)color[a]=1;for(let [a,b]of P){color[a]=color[b]=2;}
  let left=new Set([...Array(v).keys()]),keys=[];
  while(left.size){let U=[left.values().next().value];left.delete(U[0]);for(let i=0;i<U.length;i++)for(let [x]of G[U[i]])if(left.delete(x))U.push(x);
   let n=U.length,idx=new Map(U.map((x,i)=>[x,i])),N=U.map(x=>G[x].map(([y,e])=>[idx.get(y),e])),C0=U.map(x=>color[x]),M=N.map(a=>new Map(a));
   function ref(C){while(true){let sig=C.map((x,i)=>x+"|"+N[i].map(([j,e])=>e+":"+C[j]).sort().join(",")),K=[...new Set(sig)].sort(),D=sig.map(x=>K.indexOf(x));if(new Set(D).size===new Set(C).size)return D;C=D;}}
   function rec(C){C=ref(C);let B=new Map();for(let i=0;i<n;i++){if(!B.has(C[i]))B.set(C[i],[]);B.get(C[i]).push(i);}if(B.size===n){let W=[...Array(n).keys()].sort((a,b)=>C[a]-C[b]),s=W.map(i=>C0[i]).join("")+"|";for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)s+=M[W[i]].get(W[j])??0;return s;}
    let L=[...B.entries()].filter(([k,a])=>a.length>1).sort((a,b)=>a[1].length-b[1].length||a[0]-b[0])[0][1],best=null;for(let x of L){let D=C.slice();D[x]=n;let s=rec(D);if(best===null||s<best)best=s;}return best;}
   keys.push(rec(C0));
  }return keys.sort().join("/");
 }
 let matchMemo=new Map([[0,0]]);
 function maxMatch(rem){if(matchMemo.has(rem))return matchMemo.get(rem);let a=31-Math.clz32(rem&-rem),M=rem^(1<<a),ans=maxMatch(M);for(let b=0;b<v;b++)if(M>>b&1&&!forbid[a][b])ans=Math.max(ans,1+maxMatch(M^(1<<b)));matchMemo.set(rem,ans);return ans;}
 for(let pairs=Math.max(0,v-8);pairs<=Math.floor(v/2);pairs++){
  let t0=v-pairs,free=8-t0,needed=Math.ceil(r/2**free);if(packs.length<needed)continue;
  let P=[],singles=[],memo=new Set();
  function rec(rem,p,K){
   if(++PN>limitPairs){limited=true;return null;}
   if(K.length<needed||pop(rem)<2*p||maxMatch(rem)<p)return null;let key=canon(P,singles);if(memo.has(key))return null;memo.add(key);
   if(!p){let L=singles.concat([...Array(v).keys()].filter(i=>rem>>i&1));return test(P.slice(),L,needed,8-(v-pairs));}
   let avail=[...Array(v).keys()].filter(i=>rem>>i&1),a=avail[0],A=avail.filter(j=>!forbid[a][j]),rem2=rem^(1<<a);
   let choices=[];for(let b of A){let z=(1<<a)|(1<<b),L=K.filter(Y=>{let x=Y&z;return x===1<<a||x===1<<b;});if(L.length>=needed)choices.push({b,L});}
   choices.sort((a,b)=>b.L.length-a.L.length);
   for(let {b,L}of choices){P.push([a,b]);let q=rec(rem2^(1<<b),p-1,L);P.pop();if(q)return q;if(limited)return null;}
   if(pop(rem2)>=2*p){singles.push(a);let q=rec(rem2,p,K);singles.pop();if(q)return q;}return null;
  }
  let z=rec((1<<v)-1,pairs,packs);if(z){z.free=free;return {kind:"surv",pairNodes:PN,pairLeaves:PL,clauseNodes:CN,witness:z};}if(limited)return {kind:"inconclusive",pairNodes:PN,pairLeaves:PL,clauseNodes:CN};
 }
 return {kind:"excluded",pairNodes:PN,pairLeaves:PL,clauseNodes:CN};
}

let count={components:all.length,initialBanks:banks.length,packingExcluded,packingSurvivors:packs.length,byM:{},pairNodes:0,pairLeaves:0,clauseNodes:0},survivors=[],inconclusive=[];
for(let B of packs.sort((a,b)=>a.v-b.v||a.m-b.m||a.up-b.up)){
 let q=solve(B,all,1000000,1000000);let Z=count.byM[B.m]??{surv:0,excluded:0,inconclusive:0};Z[q.kind]++;count.byM[B.m]=Z;for(let k of ["pairNodes","pairLeaves","clauseNodes"])count[k]+=q[k];
 if(q.kind==="surv"){let E=[],v=0;for(let i of B.L){let G=all[i];E.push(...G.E.map(a=>a.map(x=>x+v)));v+=G.n;}survivors.push({m:B.m,v:B.v,mu:B.mu,components:B.L.map(i=>[all[i].n,all[i].e]),E,witness:q.witness});}
 if(q.kind==="inconclusive")inconclusive.push(B);
}
ck(!inconclusive.length,"bounded exact proof incomplete");
ck(!survivors.length,"m10 K17 profile survivor");

console.log(JSON.stringify({count,survivors,inconclusive},null,2));
