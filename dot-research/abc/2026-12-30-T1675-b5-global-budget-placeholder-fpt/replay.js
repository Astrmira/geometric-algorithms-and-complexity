
'use strict';
const assert=require('node:assert/strict');
let seed=0x31a0bd27;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}function sh(a){for(let i=a.length-1;i>0;i--){let j=rn(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const key=(a,b)=>a<b?a+','+b:b+','+a,eq=(a,b)=>a.size===b.size&&[...a].every(v=>b.has(v));
function perms(L,cb){let A=L.slice();function rec(i){if(i===A.length){return cb(A.slice());}for(let j=i;j<A.length;j++){[A[i],A[j]]=[A[j],A[i]];let stop=rec(i+1);[A[i],A[j]]=[A[j],A[i]];if(stop)return true;}return false;}return rec(0);}
const stats={stocks:0,rawComps:0,prunedComps:0,removedPairs:0,closureChecks:0,closedSets:0,slotClosure:0,selfStocks:0,diskPositive:0,wheelPositive:0,originalWheelPositive:0,rotationLeavesDisk:0,rotationLeavesWheel:0,rawOutsideOnly:0,hostBags:0,hostEdges:0,repeatedStocks:0,identityDarts:0,identityNoncrossChecks:0,slotDuplicateComparisons:0};
function projection(n,t,E,ids=null){let old=ids||Array.from({length:n},(_,i)=>i),oldN=Math.max(...old)+1,N=n+2*t,G=Array.from({length:N},()=>[]),mate=x=>n+((x-n)^1);for(let[a,b]of E){if(b>=n)G[a].push(mate(b));if(a>=n)G[b].push(mate(a));}
 let conflict=new Set,reach=[];
 for(let a=0;a<oldN;a++){let Q=old.map((v,i)=>v===a?i:-1).filter(i=>i>=0),S=new Set(Q);for(let u of Q)for(let v of G[u])if(!S.has(v)){S.add(v);Q.push(v);}reach.push(S);for(let[x,y]of E){if(S.has(x)&&y<n)conflict.add(key(a,old[y]));if(S.has(y)&&x<n)conflict.add(key(a,old[x]));}}
 return{conflict,reach,G,old,oldN,N};}
function closedControl(P){let{old,oldN,N,G,reach}=P;assert(N<=15);for(let a=0;a<oldN;a++){let src=0;for(let i=0;i<old.length;i++)if(old[i]===a)src|=1<<i;let ans=(1<<N)-1;for(let m=0;m<1<<N;m++)if((m&src)===src){let good=true;for(let i=0;i<N&&good;i++)if(m>>i&1)for(let j of G[i])if(!(m>>j&1)){good=false;break;}if(good){stats.closedSets++;ans&=m;}}assert.equal(ans,[...reach[a]].reduce((m,i)=>m|1<<i,0));stats.closureChecks++;}}
function prune(n,t,E,threshold){let N=n+2*t,adj=Array.from({length:N},()=>[]),seen=new Set,V=[];for(let a=n;a<N;a+=2){adj[a].push(a+1);adj[a+1].push(a);}for(let[a,b]of E)if(a>=n&&b>=n){adj[a].push(b);adj[b].push(a);}
 for(let a=n;a<N;a++)if(!seen.has(a)){let Q=[a],S=new Set(Q);seen.add(a);for(let u of Q)for(let w of adj[u])if(!seen.has(w)){seen.add(w);S.add(w);Q.push(w);}let L=new Set;for(let[x,y]of E){if(x<n&&S.has(y))L.add(x);if(y<n&&S.has(x))L.add(y);}if(L.size>=threshold)V.push(...Q);}
 V.sort((a,b)=>a-b);let map=new Map(Array.from({length:n},(_,i)=>[i,i]));V.forEach((v,j)=>map.set(v,n+j));return{t:V.length/2,E:E.filter(e=>e.every(v=>map.has(v))).map(e=>e.map(v=>map.get(v)))};}
function graph(n,t,comp,wheel){let N=n+2*t+n+(wheel?1:0),dummy=Array.from({length:n},(_,i)=>n+2*t+i),rim=[];for(let i=0;i<n;i++)rim.push(i,dummy[i]);let q=wheel?N-1:null,edges=new Set,adj=Array.from({length:N},()=>[]);function add(a,b){let k=key(a,b);assert(!edges.has(k));edges.add(k);adj[a].push(b);adj[b].push(a);}
 for(let i=0;i<rim.length;i++){add(rim[i],rim[(i+1)%rim.length]);if(wheel)add(q,rim[i]);}for(let j=0;j<t;j++)add(n+2*j,n+2*j+1);for(let[a,b]of comp)add(a,b);return{N,n,t,dummy,rim,q,edges,adj};}
function sphere(R,E){let darts=new Set,F=0,sum=0;for(let a=0;a<R.length;a++){assert(new Set(R[a]).size===R[a].length);sum+=R[a].length;for(let b of R[a])assert(E.has(key(a,b))&&R[b].includes(a));}assert.equal(sum,E.size*2);
 for(let a=0;a<R.length;a++)for(let b of R[a])if(!darts.has(a+','+b)){let u=a,v=b;F++;do{assert(!darts.has(u+','+v));darts.add(u+','+v);let L=R[v],i=L.indexOf(u);[u,v]=[v,L[(i+L.length-1)%L.length]];}while(u!==a||v!==b);}
 return R.length-E.size+F===2;}
function embed(n,t,E,wheel){let B=prune(n,t,E,1);t=B.t;E=B.E;let G=graph(n,t,E,wheel),R=G.adj.map(()=>[]),q=G.q;for(let i=0;i<n;i++){let d=G.dummy[i],next=(i+1)%n;R[d]=wheel?[next,i,q]:[next,i];}
 if(wheel)R[q]=G.rim.slice().reverse();let vars=Array.from({length:n+t*2},(_,i)=>i);
 // Exhaustively enumerate physical comparison rotations while fixing the rim/wheel orientation.
 function rec(k){if(k===vars.length){if(wheel)stats.rotationLeavesWheel++;else stats.rotationLeavesDisk++;return sphere(R,G.edges);}
  let a=vars[k];if(a<n){let next=G.dummy[a],prev=G.dummy[(a+n-1)%n],L=G.adj[a].filter(v=>v!==next&&v!==prev&&v!==q);return perms(L,P=>{if(!wheel){R[a]=[next,...P,prev];return rec(k+1);}for(let i=0;i<=P.length;i++)for(let j=i;j<=P.length;j++){R[a]=[next,...P.slice(0,i),prev,...P.slice(i,j),q,...P.slice(j)];if(rec(k+1))return true;}return false;});}
  let L=G.adj[a];assert(L.length>0);return perms(L.slice(1),P=>{R[a]=[L[0],...P];return rec(k+1);});
 }
 return rec(0);}
function hostWidth(n,t,H,K){let N=n+2*t+n+1,q=N-1,R=[];for(let i=0;i<n;i++)R.push(i,n+2*t+i);let B=new Set([...K,q,...Array.from({length:2*t},(_,i)=>n+i)]),bags=R.map((a,i)=>new Set([...B,R[0],a,R[(i+1)%R.length]]));let E=[];for(let i=0;i<R.length;i++){E.push([R[i],R[(i+1)%R.length]],[q,R[i]]);}for(let i=n;i<n+2*t;i++){for(let a=0;a<n;a++)E.push([a,i]);for(let j=i+1;j<n+2*t;j++)E.push([i,j]);}E.push(...H);assert(E.every(e=>bags.some(B=>e.every(a=>B.has(a)))));for(let a=0;a<N;a++){let L=bags.map((B,i)=>B.has(a)?i:-1).filter(i=>i>=0);assert(L.length&&L.at(-1)-L[0]+1===L.length);}assert(Math.max(...bags.map(B=>B.size))-1<=2*t+K.size+3);stats.hostBags+=bags.length;stats.hostEdges+=E.length;}

function diskOracle(n,t,comp){
 assert(t<=1);let rim=[];for(let i=0;i<n;i++)rim.push(i,n+2*t+i);let F=[rim],E=comp.slice();
 if(t){let j=E.findIndex(e=>e.some(a=>a>=n)&&e.some(a=>a<n));if(j>=0){let[a,p]=E.splice(j,1)[0];if(a>=n)[a,p]=[p,a];let k=rim.indexOf(a),q=n+((p-n)^1);F=[rim.slice(0,k+1).concat([p,q,p,a],rim.slice(k+1))];}else E=E.filter(e=>e.every(a=>a<n));}
 // Insert every remaining selected comparison into an actual current inner face at specified occurrences.
 E.sort((a,b)=>+(a.some(v=>v>=n))-+(b.some(v=>v>=n)));
 function rec(i,F){ctr.oracleFaceNodes++;if(i===E.length)return true;let[a,b]=E[i];for(let f=0;f<F.length;f++){let L=F[f],A=L.map((v,k)=>v===a?k:-1).filter(k=>k>=0),B=L.map((v,k)=>v===b?k:-1).filter(k=>k>=0);for(let x of A)for(let y of B){let p=Math.min(x,y),q=Math.max(x,y);let C=L.slice(p,q+1),D=L.slice(q).concat(L.slice(0,p+1)),G=F.slice();G.splice(f,1,C,D);if(rec(i+1,G))return true;}}return false;}
 return rec(0,F);
}

const ctr={oracleFaceNodes:0,stocks:0,feasible:0,infeasible:0,localCorePatterns:0,localCoreRotations:0,localCorePlane:0,localTypeSequences:0,uniqueAutConfigs:0,trieNodes:0,oracleLocalNetworks:0,oracleLocalOptions:0,oracleGlobalStates:0,globalBagRows:0,globalMerges:0,maxWidth:0,returnedLocalGraphs:0,returnedPaid:0,repeatedRoots:0,mixedPermission:0,placeholderSequences:0,placeholderScanStates:0,anchorsConsumed:0,anchorsSkipped:0,skipTransitions:0,consumeTransitions:0,budgetChecks:0,largeRepeatedCenterStocks:0,nontrivialBudgetInfeasible:0,plantedNegative:0,plantedBudgetTwo:0};
const cross=(a,b,c,d)=>{if(a>b)[a,b]=[b,a];if(c>d)[c,d]=[d,c];return a<c&&c<b&&b<d||c<a&&a<d&&d<b;};
function faces(R,E){let darts=new Set,F=[];for(let a=0;a<R.length;a++)for(let b of R[a])if(!darts.has(a+','+b)){let u=a,v=b,L=[];do{assert(!darts.has(u+','+v));darts.add(u+','+v);L.push(u);let Q=R[v],i=Q.indexOf(u);assert(i>=0);[u,v]=[v,Q[(i+Q.length-1)%Q.length]];}while(u!==a||v!==b);F.push(L);}return F;}

function makeLocal(C,K,H,D,globalK,KKbits,cap){
 assert.equal(D.size,0);let n=C.length,configs=new Map;
 function addWords(t,kk,words){if(!words.size)return;let id=t+':'+kk;if(!configs.has(id))configs.set(id,{t,kk,words:new Map});let W0=configs.get(id).words;for(let[k,W]of words)if(!W0.has(k))W0.set(k,W);}
 let zero=Array(n).fill(0);addWords(0,0,new Map([[zero.join(','),{out:zero,W:[],t:0,kk:0}]]));
 let actualK=C.filter(a=>K.has(a)),Kvals=[...new Set(actualK)];
 function subseq(A){let j=0;for(let u of actualK)if(j<A.length&&u===A[j])j++;return j===A.length;}
 for(let t=1;t<=cap;t++){
  let bound=Math.min(2*t*K.size,actualK.length),anchors=[];
  function seq(){if(anchors.length)core(anchors.slice());if(anchors.length===bound)return;for(let u of Kvals){anchors.push(u);if(subseq(anchors))seq();anchors.pop();}}
  seq();
  function core(labels){
   ctr.placeholderSequences++;let b=labels.length;assert(b<=2*t*K.size);
   let N0=b+2*t,N=N0,rim=[],gaps=[];let first=N++;rim.push(first);
   for(let i=0;i<b;i++){let prev=rim.at(-1);rim.push(i);gaps.push([prev,i]);rim.push(N++);}
   gaps.push([rim.at(-1),first]);
   let cand=[];for(let a=0;a<b;a++)for(let p=b;p<N0;p++)cand.push([a,p]);
   for(let a=b;a<N0;a++)for(let c=a+1;c<N0;c++)if(((a-b)>>1)!==((c-b)>>1))cand.push([a,c]);
   let reachAdj=[];function pattern(C0){let hid=C0.filter(v=>v>=b&&v<N0),A=new Set(hid.map(v=>b+((v-b)^1))),Q=[...A];for(let v of Q)for(let u of reachAdj[v])if(!A.has(u)){A.add(u);Q.push(u);}return{hid,reach:A};}const latent=(A,B)=>B.hid.some(v=>A.reach.has(v));
   for(let m=0;m<1<<cand.length;m++){let comp=cand.filter((_,i)=>m>>i&1);ctr.localCorePatterns++;reachAdj=Array.from({length:N0},()=>[]);let coreFan=Array.from({length:N},()=>[]);
    for(let[a,c]of comp){coreFan[a].push(c);coreFan[c].push(a);if(a>=b&&c>=b){reachAdj[a].push(b+((c-b)^1));reachAdj[c].push(b+((a-b)^1));}}
    if(labels.some((_,i)=>!coreFan[i].length))continue;
    let KP=labels.map((_,i)=>pattern(coreFan[i]));if(KP.some(A=>latent(A,A)))continue;let legal=true,kk=0;
    for(let a=0;a<b;a++)for(let c=a+1;c<b;c++)if(latent(KP[a],KP[c])){let x=labels[a],y=labels[c],e=key(x,y);if(x===y||!H.has(e))legal=false;else kk|=KKbits.get(e)||0;}if(!legal)continue;
    let adj=coreFan.map(L=>L.slice()),E=new Set(comp.map(e=>key(...e)));function add(a,c){assert(!E.has(key(a,c)));E.add(key(a,c));adj[a].push(c);adj[c].push(a);}for(let i=0;i<rim.length;i++)add(rim[i],rim[(i+1)%rim.length]);for(let j=0;j<t;j++)add(b+2*j,b+2*j+1);let seen=new Set([0]),Q=[0];for(let u of Q)for(let v of adj[u])if(!seen.has(v)){seen.add(v);Q.push(v);}if(seen.size!==N)continue;
    let R=adj.map(()=>[]),vars=Array.from({length:N},(_,i)=>i);
    function rotation(i){if(i<N){let a=vars[i],L=adj[a],j=rim.indexOf(a);if(j>=0){let next=rim[(j+1)%rim.length],prev=rim[(j+rim.length-1)%rim.length],fan=L.filter(v=>v!==next&&v!==prev);perms(fan,P=>{R[a]=[next,...P,prev];rotation(i+1);return false;});}else perms(L.slice(1),P=>{R[a]=[L[0],...P];rotation(i+1);return false;});return;}
     ctr.localCoreRotations++;let FF=faces(R,E);if(N-E.size+FF.length!==2)return;ctr.localCorePlane++;let GF=[];for(let [a,c]of gaps){let hit=[];for(let f=0;f<FF.length;f++)for(let u=0;u<FF[f].length;u++)if(FF[f][u]===a&&FF[f][(u+1)%FF[f].length]===c)hit.push([f,u]);assert.equal(hit.length,1);GF.push(hit[0]);}
     let types=[],perGap=Array.from({length:b+1},()=>[]);
     for(let g=0;g<=b;g++){let[f,u]=GF[g],L=FF[f],occ=Array.from({length:N0},(_,v)=>L.map((a,i)=>a===v?i:-1).filter(i=>i>=0)),C0=[],slots=[];
      function build(v){if(v===N0){let P=pattern(C0);if(latent(P,P))return;let type={g,f,u,P,slots:slots.slice(),neighbors:C0.slice(),id:types.length};types.push(type);perGap[g].push(type);return;}build(v+1);for(let s of occ[v]){C0.push(v);slots.push(s);build(v+1);C0.pop();slots.pop();}}
      build(b);}
     let chosen=[],from=[],used=[],outputs=Array(n).fill(0),words=new Map,cm=new Map;
     function compat(A,B){let key0=A.id+','+B.id;if(cm.has(key0))return cm.get(key0);let ok=true;if(latent(A.P,B.P)||latent(B.P,A.P))ok=false;else if(A.f===B.f){let p=3*A.u+1,q=3*B.u+(A.g===B.g?2:1);for(let a of A.slots)for(let c of B.slots)if(cross(p,3*a,q,3*c))ok=false;}cm.set(key0,ok);return ok;}
     let phys=v=>v<b?used[v]:n+v-b;
     function scan(j,g){
      ctr.placeholderScanStates++;
      if(j===n){if(g!==b)return;ctr.localTypeSequences++;ctr.anchorsConsumed+=b;ctr.anchorsSkipped+=actualK.length-b;let word=outputs.join(',');if(words.has(word))return;let W=comp.map(e=>e.map(phys));for(let i=0;i<from.length;i++)for(let v of chosen[i].neighbors)W.push([from[i],phys(v)]);
       words.set(word,{out:outputs.slice(),W,t,kk});return;}
      let u=C[j];if(K.has(u)){ctr.skipTransitions++;scan(j+1,g);if(g<b&&labels[g]===u){ctr.consumeTransitions++;used.push(j);scan(j+1,g+1);used.pop();}return;}
      for(let T of perGap[g]){let mask=0,ok=true;for(let i=0;i<b;i++){let v=labels[i],conf=latent(T.P,KP[i]);if(conf&&(u===v||!H.has(key(u,v)))){ok=false;break;}if(conf)mask|=1<<globalK.get(v);}if(!ok||chosen.some(A=>!compat(A,T)))continue;outputs[j]=mask;chosen.push(T);from.push(j);scan(j+1,g);chosen.pop();from.pop();outputs[j]=0;}
     }
     scan(0,0);addWords(t,kk,words);
    }
    rotation(0);
   }
  }
 }
 let Cfg=[...configs.values()];ctr.uniqueAutConfigs+=Cfg.length;
 // Finite explicit prefix trie is used for the native small control only, not the theoretical FPT state bound.
 let states=[],domains=Array.from({length:2*n},()=>[]),last=new Map;
 for(let [id,A]of Cfg.entries()){let root=states.length;states.push({id,depth:-1,parent:-1,out:0,next:new Map});for(let w of A.words.values()){let a=root;for(let i=0;i<2*n;i++){let m=i%2?0:w.out[i>>1],L=states[a].next;if(!L.has(m)){let x=states.length;states.push({id,depth:i,parent:a,out:m,next:new Map});L.set(m,x);domains[i].push(x);}a=L.get(m);}last.set(a,w);}}
 ctr.trieNodes+=states.length;return{C,Cfg,states,domains,last};
}
function oracle(F,n,H,D,cap=1){let hs=[...H],bits=new Map(hs.map((e,i)=>[e,1<<i])),full=(1<<hs.length)-1,T=new Map([[0,0]]);
 for(let C of F){let N=C.length,U=[];for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(C[a]!==C[b]&&D.has(key(C[a],C[b])))U.push([a,b]);let table=new Map;
  for(let t=0;t<=cap;t++)for(let code=0;code<(t?3**N:1);code++){let x=code,A=[];for(let a=0;a<N&&t;a++){let v=x%3;x=Math.floor(x/3);if(v)A.push([a,N+v-1]);}
   for(let m=0;m<1<<U.length;m++){let E=A.concat(U.filter((_,i)=>m>>i&1));ctr.oracleLocalNetworks++;let P=projection(N,t,E,C);let mask=0,ok=true;for(let e of P.conflict){if(!bits.has(e)){ok=false;break;}mask|=bits.get(e);}if(!ok)continue;if(!diskOracle(N,t,E))continue;let old=table.get(mask);if(old===undefined||t<old)table.set(mask,t);}
  }ctr.oracleLocalOptions+=table.size;let M=new Map;for(let[a,x]of T)for(let[b,y]of table){let m=a|b,z=x+y,old=M.get(m);if(old===undefined||z<old)M.set(m,z);}T=M;ctr.oracleGlobalStates+=T.size;
 }return T.has(full)?T.get(full):null;}
function globalDP(F,n,K,H,D,cap=1){
 let centers=[...K],globalK=new Map(centers.map((a,i)=>[a,i])),KK=[...H].filter(e=>e.split(',').map(Number).every(a=>K.has(a))),KKbits=new Map(KK.map((e,i)=>[e,1<<i])),full=(1<<KK.length)-1,want=Array(n).fill(0);for(let e of H){let[a,b]=e.split(',').map(Number);if(!K.has(a)){assert(K.has(b));want[a]|=1<<globalK.get(b);}if(!K.has(b)){assert(K.has(a));want[b]|=1<<globalK.get(a);}}
 let N=n,info=[],adj=Array.from({length:n},()=>new Set),nodes=Array.from({length:n},(_,i)=>({kind:'id',root:i})),factors=[];
 function vertex(x){let a=N++;adj.push(new Set);nodes.push(x);return a;}function edge(a,b){adj[a].add(b);adj[b].add(a);}
 for(let C of F){assert(C.some(a=>K.has(a)));let B=makeLocal(C,K,H,D,globalK,KKbits,cap);if(!B.Cfg.length)return null;let apex=vertex({kind:'apex',B}),rim=[];for(let i=0;i<2*C.length;i++)rim.push(vertex({kind:'rim',B,pos:i,apex}));for(let i=0;i<rim.length;i++){let a=rim[i],b=rim[(i+1)%rim.length];edge(a,b);edge(a,apex);factors.push({type:'cfg',L:[apex,a],test:([x,y])=>B.states[y].id===x&&(i>0||B.states[B.states[y].parent].depth===-1)});if(i)factors.push({type:'step',L:[rim[i-1],a],test:([x,y])=>B.states[y].parent===x});if(i%2===0){let u=C[i>>1];edge(a,u);if(!K.has(u))factors.push({type:'out',L:[a,u],out:y=>B.states[y].out});}}
  info.push({B,apex,rim});
 }
 let remain=new Set(Array.from({length:N},(_,i)=>i)),fill=adj.map(A=>new Set(A)),bags=[],order=[],pos=[],children=adj.map(()=>[]),roots=[];
 while(remain.size){let v=null,best=Infinity;for(let a of remain){let L=[...fill[a]],z=0;for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)if(!fill[L[i]].has(L[j]))z++;z=z*(N+1)+L.length;if(z<best){best=z;v=a;}}let L=[...fill[v]];bags[v]=[v,...L];ctr.maxWidth=Math.max(ctr.maxWidth,L.length);pos[v]=order.length;order.push(v);remain.delete(v);for(let a of L){fill[a].delete(v);for(let b of L)if(a!==b)fill[a].add(b);}}
 for(let v of order){let L=bags[v].slice(1).sort((a,b)=>pos[a]-pos[b]);if(L.length){children[L[0]].push(v);assert(L.every(a=>bags[L[0]].includes(a)));}else roots.push(v);}
 let local=adj.map(()=>[]);for(let f of factors){let v=f.L.reduce((a,b)=>pos[a]<pos[b]?a:b);assert(f.L.every(a=>bags[v].includes(a)));local[v].push(f);}
 let tables=[];const id=a=>nodes[a].kind==='id';
 for(let v of order){let B=bags[v],I=new Map(B.map((a,i)=>[a,i])),vars=B.filter(a=>!id(a)).sort((a,b)=>(nodes[a].kind==='apex'?0:1)-(nodes[b].kind==='apex'?0:1)),row=Array(B.length).fill(-1),T=new Map;
 function gen(j){if(j===vars.length){let a=row.slice();for(let u of B)if(id(u))a[I.get(u)]=0;for(let f of local[v])if(f.type==='out')a[I.get(f.L[1])]|=f.out(a[I.get(f.L[0])]);else if(!f.test(f.L.map(u=>a[I.get(u)])))return;
   let A=nodes[v],cost=A.kind==='apex'?A.B.Cfg[a[I.get(v)]].t:0,kk=A.kind==='apex'?A.B.Cfg[a[I.get(v)]].kk:0,k=a.join(',')+':'+kk;T.set(k,{a,cost,kk,picks:[]});return;}
  let u=vars[j],A=nodes[u],L=A.kind==='apex'?A.B.Cfg.map((_,i)=>i):A.B.domains[A.pos];for(let x of L){if(A.kind==='rim'&&I.has(A.apex)&&row[I.get(A.apex)]>=0&&A.B.states[x].id!==row[I.get(A.apex)])continue;row[I.get(u)]=x;let ok=local[v].every(f=>f.type==='out'||f.L.some(a=>row[I.get(a)]<0)||f.test(f.L.map(a=>row[I.get(a)])));if(ok)gen(j+1);row[I.get(u)]=-1;}}
 gen(0);
 for(let u of children[v]){let C=bags[u],J=new Map(C.map((a,i)=>[a,i])),common=C.filter(a=>I.has(a)),cv=common.filter(a=>!id(a)),ci=common.filter(id),gone=C.filter(a=>id(a)&&!I.has(a)),index=new Map;
  for(let q of tables[u].values()){if(gone.some(a=>q.a[J.get(a)]!==want[a]))continue;let k=cv.map(a=>q.a[J.get(a)]).join(',');if(!index.has(k))index.set(k,[]);index.get(k).push(q);}
  let U=new Map;for(let p of T.values()){let k=cv.map(a=>p.a[I.get(a)]).join(',');for(let q of index.get(k)||[]){ctr.globalMerges++;let a=p.a.slice();for(let v of ci)a[I.get(v)]|=q.a[J.get(v)];let kk=p.kk|q.kk,cost=p.cost+q.cost,key0=a.join(',')+':'+kk,old=U.get(key0);if(!old||cost<old.cost)U.set(key0,{a,kk,cost,picks:p.picks.concat([[u,q]])});}}T=U;}
 ctr.globalBagRows+=T.size;tables[v]=T;
 }
 let T=new Map([[0,{cost:0,L:[]}]]);for(let v of roots){let B=bags[v],U=new Map;for(let[a,p]of T)for(let q of tables[v].values()){if(B.some((u,i)=>id(u)&&q.a[i]!==want[u]))continue;let kk=a|q.kk,cost=p.cost+q.cost,old=U.get(kk);if(!old||cost<old.cost)U.set(kk,{cost,L:p.L.concat([[v,q]])});}T=U;}let best=T.get(full);if(!best)return null;
 let values=Array(N);function rec(v,row){for(let i=0;i<bags[v].length;i++){let a=bags[v][i];if(!id(a)){if(values[a]!==undefined)assert.equal(values[a],row.a[i]);values[a]=row.a[i];}}for(let[u,r]of row.picks)rec(u,r);}for(let[v,r]of best.L)rec(v,r);
 let actual=new Set,paid=0;for(let {B,apex,rim}of info){let w=B.last.get(values[rim.at(-1)]);assert(w);assert.equal(w.t,B.Cfg[values[apex]].t);assert(diskOracle(B.C.length,w.t,w.W));let P=projection(B.C.length,w.t,w.W,B.C);for(let e of P.conflict)actual.add(e);paid+=w.t;ctr.returnedLocalGraphs++;}
 assert(eq(actual,H),JSON.stringify({actual:[...actual],H:[...H]}));assert.equal(paid,best.cost);ctr.returnedPaid+=paid;return paid;
}
let cases=[
 [[0,1,2,3],[3,2,1,0]],
 [[0,1,2],[0,2,3],[0,3,2,1]],
 [[0,1,2],[0,3,4],[0,2,1,0,4,3]],
 [[0,1,2,3],[0,3,4,5],[0,5,4,3,2,1]]
];
for(let F0 of cases){let n=Math.max(...F0.flat())+1;for(let z=0;z<16;z++){let K=new Set(sh(Array.from({length:n},(_,i)=>i)).slice(0,1+rn(2))),F=F0.filter(f=>f.some(a=>K.has(a))),U=[];for(let a of K)for(let b=0;b<n;b++)if(a!==b&&(!K.has(b)||a<b)&&F.some(f=>f.includes(a)&&f.includes(b)))U.push([a,b]);sh(U);let H=new Set(U.slice(0,1+rn(Math.min(4,U.length))).map(e=>key(...e))),D=new Set;ctr.stocks++;ctr.mixedPermission+=+(D.size>0&&D.size<H.size);ctr.repeatedRoots+=new Set(F.flatMap(f=>f.filter(a=>f.filter(v=>v===a).length>1))).size;let x=globalDP(F,n,K,H,D,1),y=oracle(F,n,H,D,1);assert.equal(x,y,JSON.stringify({F,K:[...K],H:[...H],D:[...D],x,y}));if(x===null)ctr.infeasible++;else ctr.feasible++;for(let B=0;B<=1;B++){assert.equal(x!==null&&x<=B,y!==null&&y<=B);ctr.budgetChecks++;if(B===1&&(x===null||x>B))ctr.nontrivialBudgetInfeasible++;}}}

for(let m=4;m<=5;m++){
 let C=[];for(let j=1;j<=m;j++)C.push(0,j);
 let F=[C],n=m+1,K=new Set([0]),D=new Set;
 for(let z=0;z<5;z++){let H=new Set(Array.from({length:m},(_,i)=>i+1).filter(i=>(z===0||rn(2))).map(i=>key(0,i)));if(!H.size)H.add(key(0,1));ctr.stocks++;ctr.largeRepeatedCenterStocks++;ctr.repeatedRoots++;
  let x=globalDP(F,n,K,H,D,1),y=oracle(F,n,H,D,1);assert.equal(x,y);for(let B=0;B<=1;B++){assert.equal(x!==null&&x<=B,y!==null&&y<=B);ctr.budgetChecks++;}if(x===null)ctr.infeasible++;else ctr.feasible++;
 }
}

for(let [F,n,K,H,expected] of [
 [[[0,1,2]],3,new Set([0,1]),new Set(['0,1','0,2','1,2']),null],
 [[[0,1,0,2]],3,new Set([0,1]),new Set(['0,1','0,2','1,2']),null],
 [[[0,1,2,3]],4,new Set([0,2]),new Set(['0,1','0,3','1,2','2,3']),null],
 [[[0,1,2],[0,2,3]],4,new Set([0,2]),new Set(['0,1','2,3']),2]
]){
 let D=new Set,x=globalDP(F,n,K,H,D,1),y=oracle(F,n,H,D,1);assert.equal(x,expected);assert.equal(y,expected);
 ctr.stocks++;if(x===null){ctr.infeasible++;ctr.plantedNegative++;}else{ctr.feasible++;ctr.plantedBudgetTwo++;}
 for(let B=0;B<=1;B++){assert.equal(x!==null&&x<=B,y!==null&&y<=B);ctr.budgetChecks++;if(B===1&&(x===null||x>B))ctr.nontrivialBudgetInfeasible++;}
}
assert(ctr.plantedNegative===3&&ctr.plantedBudgetTwo===1);
assert(ctr.anchorsSkipped>0&&ctr.consumeTransitions>0&&ctr.largeRepeatedCenterStocks===10);

console.log(JSON.stringify(ctr));
