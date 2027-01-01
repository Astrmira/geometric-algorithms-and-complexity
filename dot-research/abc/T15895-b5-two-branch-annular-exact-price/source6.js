ess');if(!R.b){S.branch0++;return}S.branch1++;b1QuotientAudit(n,H,R,S,B)}
function bruteC(n,H){for(let m=0;m<1<<(n-1);m++){let c=Array.from({length:n},(_,i)=>i?m>>(i-1)&1:0),R=liftClosure(n,H,c,0);if(R.ok)return{c,R}}return null}
function allBranchOne(mode,S){let out={graphs:0,connected:0,branch0:0,branch1:0,accepted0:0,accepted1:0,rejected0:0,rejected1:0,excluded:0,bruteCases:0,quotients:0,examples:{}};function add(n,H){out.graphs++;if(new Set(ncComponents(n,H)).size!==1)return;out.connected++;let R=b1Decide(n,H);if(!R.scope){out.excluded++;return}let b=R.b;out[b?'branch1':'branch0']++;let Q=bruteC(n,H);out.bruteCases++;ck(R.ok===!!Q,'computed skeleton gauge agrees exhaustive all boundary copy assignments');if(R.ok){out[b?'accepted1':'accepted0']++;if(b){let prev=S.quotients;b1QuotientAudit(n,H,R,S);out.quotients+=S.quotients-prev}}else{out[b?'rejected1':'rejected0']++;if(!out.examples['b'+b+'_'+R.why])out.examples['b'+b+'_'+R.why]={n,H,R}}}
 let max=mode==='small'?4:mode==='large'?6:5;for(let n=2;n<=max;n++){let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let z=1;z<1<<E.length;z++)add(n,E.filter((_,i)=>z>>i&1))}rng=0x20df3b41;for(let z=0;z<(mode==='small'?200:1000);z++){let n=6+rnd(4),H=[],p=15+rnd(71);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(101)<p)H.push([i,j]);add(n,H)}return out}
function onePacket(mode='small'){let S=newB1Stats();B5_ONE_ACTIVE=S;let R=macroPacket(mode);B5_ONE_ACTIVE=null;let A=allBranchOne(mode,S);return{stats:S,all:A}}

function exactSix(){let n=6,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let st={graphs:0,connected:0,outScope:0,zero:0,one:0,yes0:0,yes1:0,no0:0,no1:0,assignments:0},examples={};for(let z=0;z<1<<E.length;z++){let H=E.filter((_,i)=>z>>i&1);st.graphs++;if(new Set(ncComponents(n,H)).size!==1)continue;st.connected++;let R=b1Decide(n,H);if(!R.scope){st.outScope++;continue}st[R.b?'one':'zero']++;let ok=false;for(let m=0;m<1<<(n-1);m++){let c=Array.from({length:n},(_,i)=>i?m>>(i-1)&1:0);st.assignments++;if(liftClosure(n,H,c,0).ok)ok=true}ck(ok===R.ok,'all exact source bits vs single computed cut for n6');st[(ok?'yes':'no')+R.b]++;if(!examples[(ok?'yes':'no')+R.b])examples[(ok?'yes':'no')+R.b]={H,R}}return{st,examples}}

function baseDissect(n,F){let E=F.map(e=>({a:e[0],b:e[1],ring:false,l:1})),R=Array.from({length:2*n},()=>[]);function add(a,b){let e=E.length;E.push({a,b,ring:true,l:0});return e}function end(d){return d&1?E[d>>1].b:E[d>>1].a}
 for(let i=0;i<F.length;i++){let[a,b]=F[i];R[a].push(2*i);R[b].push(2*i+1)}for(let i=0;i<n;i++)R[i].sort((d,e)=>(end(d^1)-i+n)%n-(end(e^1)-i+n)%n);let ring=[];for(let i=0;i<n;i++){let a=add(i,n+i),b=add(n+i,(i+1)%n);R[n+i]=[2*a+1,2*b];ring.push([a,b])}for(let i=0;i<n;i++)R[i]=[2*ring[(i+n-1)%n][1]+1,2*ring[i][0],...R[i]];
 let M=new Map,faces=[];for(let A of R)for(let d of A){if(M.has(d))continue;let Q=[],x=d;do{M.set(x,faces.length);Q.push(x);let v=end(x^1),A=R[v],j=A.indexOf(x^1);ck(j>=0);x=A[(j+1)%A.length]}while(x!==d);faces.push(Q)}let outer=faces.findIndex(Q=>Q.length===2*n&&Q.every(d=>E[d>>1].ring));ck(outer>=0);let odd=[],D=faces.map(()=>[]);for(let i=0;i<faces.length;i++){if(i===outer)continue;let Q=faces[i],a=Q.reduce((s,d)=>s^E[d>>1].l,0),r=Q.find(d=>E[d>>1].ring);if(r!==undefined){if(a)E[r>>1].l^=1;ck(!Q.reduce((s,d)=>s^E[d>>1].l,0))}else if(a)odd.push(i);for(let d of Q)if(!E[d>>1].ring)D[i].push({v:M.get(d^1),d})}
 let corners=new Map,incident=Array.from({length:n},()=>[]),refs=[];for(let i=0;i<faces.length;i++)if(i!==outer)for(let d of faces[i])if(end(d)<n){let u=end(d),k=i+','+u;ck(!corners.has(k));corners.set(k,d);incident[u].push(i)}
 for(let i=0;i<n;i++){ck(R[i].length>=3);let d=R[i][2],f=M.get(d);ck(f!==outer);refs.push({d,f})}
 // Check base cell dual is a tree.
 let Q=[refs[0].f],S=new Set(Q);for(let a of Q)for(let {v}of D[a])if(!S.has(v)){S.add(v);Q.push(v)}ck(Q.length===faces.length-1&&F.length===Q.length-1);return{n,F,E,R,M,faces,outer,odd,D,end,corners,incident,refs}}
function buildLiftSpine(G){let C=[],cellMap=new Map,occ=new Map,cellBase=[],K=[],rot=[],dual=new Map,tau=[],term=Array(2*G.n).fill(-1),leaf=Array(2*G.n).fill(-1),termOf=new Map;
 function addNode(){let v=rot.length;rot.push([]);return v}function addEdge(a,b){let e=K.length;K.push([a,b]);return 2*e}let key=(d,s)=>d+','+s;for(let f=0;f<G.faces.length;f++){if(f===G.outer)continue;let Q=G.faces[f],p=Q.reduce((a,d)=>a^G.E[d>>1].l,0),ids=[];for(let s0=0;s0<(p?1:2);s0++){let v=addNode(),A=[],s=s0;for(let j=0;j<Q.length*(p?2:1);j++){let d=Q[j%Q.length],k=key(d,s);ck(!occ.has(k));occ.set(k,v);A.push({d,s});s^=G.E[d>>1].l}ck(s===s0);C[v]=A;cellBase[v]=f;ids.push(v)}cellMap.set(f,ids)}
 for(let e=0;e<G.F.length;e++)for(let s=0;s<2;s++){let a=occ.get(key(2*e,s)),b=occ.get(key(2*e+1,s^1));ck(a!==undefined&&b!==undefined&&a!==b);let d=addEdge(a,b);dual.set(key(2*e,s),d);dual.set(key(2*e+1,s^1),d^1)}
 for(let i=0;i<G.n;i++)for(let s=0;s<2;s++){let a=occ.get(key(G.refs[i].d,s)),v=addNode(),u=2*i+s,d=addEdge(a,v);term[u]=v;termOf.set(v,u);leaf[u]=d;rot[v]=[d^1]}
 for(let v=0;v<C.length;v++)if(C[v]){let A=[];for(let {d,s}of C[v]){let a=G.end(d);if(a<G.n&&G.refs[a].d===d)A.push(leaf[2*a+s]);if(!G.E[d>>1].ring)A.push(dual.get(key(d,s)))}rot[v]=A.reverse()}
 for(let e=0;e<G.F.length;e++)for(let s=0;s<2;s++){let d=dual.get(key(2*e,s)),q=dual.get(key(2*e,s^1));tau[d]=q;tau[d^1]=q^1}for(let u=0;u<term.length;u++){tau[leaf[u]]=leaf[u^1];tau[leaf[u]^1]=leaf[u^1]^1}ck(tau.every((d,i)=>tau[d]===i));let end=d=>K[d>>1][d&1],vlist=(start,W)=>{let A=[start];for(let d of W){ck(end(d)===A.at(-1),'word actual spine incidence');A.push(end(d^1))}return A};for(let i=0;i<K.length;i++){ck(rot[K[i][0]].includes(2*i)&&rot[K[i][1]].includes(2*i+1))}
 let seen=new Set,boundaries=0;for(let d0 of rot.flat()){if(seen.has(d0))continue;boundaries++;let d=d0;do{ck(!seen.has(d));seen.add(d);let v=end(d^1),A=rot[v],j=A.indexOf(d^1);d=A[(j+1)%A.length]}while(d!==d0)}let components=0,Vs=new Set;for(let i=0;i<rot.length;i++)if(!Vs.has(i)){components++;let Q=[i];Vs.add(i);for(let v of Q)for(let d of rot[v])if(!Vs.has(end(d^1))){Vs.add(end(d^1));Q.push(end(d^1))}}ck(components===(G.odd.length===0?2:1)&&boundaries===2-G.odd.length%2&&rot.length-K.length===2-G.odd.length,'exact branched ribbon spine Euler and boundary'); // connected for b>=1 rank b-1; separate two trees for b=0
 function liftCell(f,u,s){return occ.get(key(G.corners.get(f+','+u),s))}
 function pathFace(a,b,allow=null){let Q=[a],P=new Map([[a,null]]);for(let v of Q)for(let {v:w,d}of G.D[v])if((!allow||allow.has(w))&&!P.has(w)){P.set(w,{v,d});Q.push(w)}if(!P.has(b))return null;let V=[b],D=[];while(V.at(-1)!==a){let z=P.get(V.at(-1));D.push(z.d);V.push(z.v)}return{V:V.reverse(),D:D.reverse()}}
 function fan(u,s,f){let P=pathFace(G.refs[u].f,f,new Set(G.incident[u]));ck(P);let W=[leaf[2*u+s]^1],v=liftCell(G.refs[u].f,u,s);for(let d of P.D){let e=d>>1,a=G.E[e].a,b=G.E[e].b;ck(a===u||b===u);let x=a===u?2*e:2*e+1,q=dual.get(key(x,s));if(end(q)!==v)q^=1;ck(end(q)===v);W.push(q);v=end(q^1)}ck(v===liftCell(f,u,s));return{W,v}}
 function reduce(W){let R=[];for(let d of W){if(R.length&&R.at(-1)===(d^1))R.pop();else R.push(d)}return R}
 function reverse(W){return W.slice().reverse().map(d=>d^1)}
 function cand(a,b){let P=null;for(let x of G.incident[a])for(let y of G.incident[b]){let Q=pathFace(x,y);if(!P||Q.D.length<P.D.length)P=Q}ck(P);let X=fan(a,0,P.V[0]),Y=fan(b,1,P.V.at(-1)),A=[X],D=P.D;for(let i=0;i<D.length;i++){let d=D[i],F=[];for(let z of A)for(let s=0;s<2;s++){let e=dual.get(key(d,s));if(end(e)===z.v)F.push({v:end(e^1),W:z.W.concat(e)})}A=F}let M=new Map;for(let z of A)if(z.v===Y.v){let W=reduce(z.W.concat(reverse(Y.W))),V=vlist(term[2*a],W);ck(V.at(-1)===term[2*b+1]);M.set(W.join(','),W)}let out=[...M.values()];ck(out.length<=2**G.odd.length);return out}
 return{C,cellBase,K,rot,dual,tau,term,termOf,leaf,end,vlist,reduce,reverse,cand}}
function altWords(T,start,W){let roots=W.map(A=>A.join(','));if(new Set(roots).size!==4)return false;let N=[{v:start,child:new Map,parent:null,marks:[]}];for(let i=0;i<W.length;i++){let u=0;for(let d of W[i]){ck(T.end(d)===N[u].v);if(!N[u].child.has(d)){let id=N.length;N[u].child.set(d,id);N.push({v:T.end(d^1),child:new Map,parent:d^1,marks:[]})}u=N[u].child.get(d)}N[u].marks.push(i)}let O=[];function dfs(u){let z=N[u],R=T.rot[z.v],k=z.parent===null?-1:R.indexOf(z.parent);ck(z.parent===null||k>=0);if(z.marks.length){ck(!z.child.size&&z.marks.length===1);O.push(z.marks[0])}for(let i=1;i<=R.length;i++){let d=R[(k+i)%R.length];if(z.child.has(d))dfs(z.child.get(d))}}dfs(0);ck(O.length===4);return cross(O.indexOf(0),O.indexOf(1),O.indexOf(2),O.indexOf(3))}
function spineCSP(n,H,{maxB=20,maxSearch=100000}={}){let P=oddDP(n,H);if(P.b>maxB||new Set(ncComponents(n,H)).size!==1)return{scope:false,b:P.b};let F=maximalNC(n,H,P.H||[]);if(new Set(ncComponents(n,F)).size!==1)return{scope:true,b:P.b,ok:false,F,why:'disconnected skeleton'};let G=baseDissect(n,F);ck(G.odd.length===P.b);let T=buildLiftSpine(G),m=H.length,I=new Map(H.map((e,i)=>[e.join(','),i])),D=H.map(([a,b],i)=>T.cand(a,b).map(W=>{let R=T.reverse(W).map(d=>T.tau[d]);return{w:W,r:R,u:a,v:b,V:T.vlist(T.term[2*a],W),Q:T.vlist(T.term[2*b],R)}})),Stats={b:P.b,domains:D.map(v=>v.length),options:D.reduce((s,a)=>s+a.length,0),tests:0,align:0,alternates:0,clauses:0,conflicts:0,search:0};if(D.some(A=>!A.length))return{scope:true,b:P.b,ok:false,F,Stats,why:'empty voltage-compatible class domain'};let cache=new Map;
 function need(a,b,W,force){if(a===b)return false;let e=I.get(Math.min(a,b)+','+Math.max(a,b));if(e===undefined)return false;let k=D[e].findIndex(z=>(a<b?z.w:z.r).join(',')===W.join(','));if(k<0)return false;if(force.has(e)&&force.get(e)!==k)return false;force.set(e,k);return true}
 function effect(i,x,j,y){let key=i+','+x+','+j+','+y;if(cache.has(key))return cache.get(key);let A=D[i][x],B=D[j][y],force=new Map([[i,x],[j,y]]);Stats.tests++;let ok=true;for(let ta of [0,1])for(let tb of [0,1]){let a=ta?A.v:A.u,b=ta?A.u:A.v,c=tb?B.v:B.u,d=tb?B.u:B.v,X=ta?A.r:A.w,Y=tb?B.r:B.w,V=ta?A.Q:A.V,U=tb?B.Q:B.V;for(let p=0;p<V.length&&ok;p++)for(let q=0;q<U.length&&ok;q++)if(V[p]===U[q]){Stats.align++;let W=[T.reverse(X.slice(0,p)),X.slice(p),T.reverse(Y.slice(0,q)),Y.slice(q)];if(!altWords(T,V[p],W))continue;Stats.alternates++;let g=T.reduce(T.reverse(W[0]).concat(W[3])),h=T.reduce(T.reverse(W[2]).concat(W[1]));if(!need(a,d,g,force)||!need(c,b,h,force))ok=false}}if(!ok){Stats.conflicts++;cache.set(key,null);return null}let A0=[...force];Stats.clauses+=A0.length-((i===j)?1:2);cache.set(key,A0);return A0}
 function prop(A,e,k){let Q=[[e,k]],old=new Set;for(let [i,x]of Q){if(A[i]>=0){if(A[i]!==x)return false;continue}A[i]=x;for(let j=0;j<m;j++)if(A[j]>=0){let z=effect(Math.min(i,j),i<=j?x:A[j],Math.max(i,j),i<=j?A[j]:x);if(!z)return false;for(let [v,w]of z){if(A[v]>=0&&A[v]!==w)return false;if(A[v]<0)Q.push([v,w])}}}return true}
 function rec(A){Stats.search++;if(Stats.search>maxSearch)return undefined;let e=-1;for(let i=0;i<m;i++)if(A[i]<0&&(e<0||D[i].length<D[e].length))e=i;if(e<0)return A;for(let k=0;k<D[e].length;k++){let B=A.slice();if(prop(B,e,k)){let x=rec(B);if(x!==null)return x}}return null}
 let X=rec(Array(m).fill(-1));return{scope:true,b:P.b,ok:X===undefined?null:!!X,F,Stats,solution:X&&X.map((v,i)=>({edge:H[i],option:v,word:D[i][v].w})),spine:{edges:T.K.length,vertices:T.rot.length,rank:T.K.length-T.rot.length+(P.b?1:2)},D,effect,T}
}

function exactSmallSpine(){rng=0x5d021d11;let st={graphs:0,connected:0,scope:0,yes:0,no:0,straightSigns:0,spineOptions:0,spineTests:0,spineSearch:0,byB:{},maxDomain:0},bad=null,examples={};for(let n=2;n<=5;n++){let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let z=0;z<1<<E.length;z++){let H=E.filter((_,i)=>z>>i&1);st.graphs++;if(new Set(ncComponents(n,H)).size!==1)continue;st.connected++;let A=spineCSP(n,H),X=layoutGeneric(n,H),ok=false,ex=null;for(let s=0;s<1<<X.C.length;s++){let sign=X.C.map((_,i)=>s>>i&1),Q={...X,sign},r=directedCounterRotation(n,Q,false,true);st.straightSigns++;if(!r.self.length&&r.learned.join()===H.join()){ok=true;ex=Q;break}}if(A.ok!==ok){bad={n,H,A,ok,X,ex};return{st,bad}}ck(A.scope&&A.ok!==null);st.scope++;st.yes+=+ok;st.no+=+!ok;let k=A.b+'_'+(+ok);st.byB[k]=(st.byB[k]||0)+1;if(A.Stats){st.spineOptions+=A.Stats.options;st.spineTests+=A.Stats.tests;st.spineSearch+=A.Stats.search;st.maxDomain=Math.max(st.maxDomain,...A.Stats.domains)}if(!examples[k])examples[k]={n,H,A,ex}}}return{st,bad,examples}}
function newSpineStats(){return{stocks:0,positives:0,disconnected:0,skip:0,timeout:0,maxB:0,maxN:0,options:0,tests:0,align:0,alternates:0,obligations:0,conflicts:0,search:0,maxDomain:0,examples:{}}}
let SP_ACTIVE=null;
function spineHook(rots,edges,labels,oldSet,B){let S=SP_ACTIVE;if(!S)return;let G=cInit(rots,edges,labels,oldSet),U=cBuild(G),n=G.old.length;if(new Set(ncComponents(n,U.H)).size!==1){S.disconnected++;return}if(n>14||U.odd.length>8){S.skip++;return}S.stocks++;S.maxN=Math.max(S.maxN,n);S.maxB=Math.max(S.maxB,U.odd.length);let A=spineCSP(n,U.H,{maxB:8,maxSearch:100000});ck(A.scope&&A.b===U.odd.length&&A.ok!==false,'all actual witness topology classes have a solution');if(A.ok===null){S.timeout++;return}S.positives++;if(A.Stats){S.options+=A.Stats.options;S.tests+=A.Stats.tests;S.align+=A.Stats.align;S.alternates+=A.Stats.alternates;S.obligations+=A.Stats.clauses;S.conflicts+=A.Stats.conflicts;S.search+=A.Stats.search;S.maxDomain=Math.max(S.maxDomain,...A.Stats.domains)}if(!S.examples.max||A.b>S.examples.max.b)S.examples.max={B,n,H:U.H,b:A.b,A};if((A.Stats?.conflicts||0)>0&&!S.examples.backtrack)S.examples.backtrack={B,n,H:U.H,b:A.b,A}}
function spinePacket(mode='small'){let S=newSpineStats();SP_ACTIVE=S;let R=macroPacket(mode);for(let n of [4,5,6,7,8,9])macroAudit(cliqueChain(n),R.st,{});SP_ACTIVE=null;let small=exactSmallSpine();ck(!small.bad);return{stats:S,exact:small}}

function exactSixSpine(){rng=0x95ab0113;let n=6,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let st={graphs:0,connected:0,scope:0,yes:0,no:0,localRejected:0,layouts:0,straightSigns:0,spineOptions:0,spineTests:0,spineSearch:0,byB:{},maxDomain:0},bad=null,examples={};for(let z=0;z<1<<E.length;z++){let H=E.filter((_,i)=>z>>i&1);st.graphs++;if(new Set(ncComponents(n,H)).size!==1)continue;st.connected++;let A=spineCSP(n,H),X=layoutGeneric(n,H),S=new Set(H.map(e=>e.join(','))),has=(a,b)=>a!==b&&S.has(Math.min(a,b)+','+Math.max(a,b)),allowed=X.C.map(([i,j])=>{let[a,b]=H[i],[c,d]=H[j],Q=[];if(has(a,d)&&has(c,b))Q.push(0);if(has(a,c)&&has(b,d))Q.push(1);return Q}),ok=false,ex=null;if(allowed.some(Q=>!Q.length))st.localRejected++;else{let layouts=[X.L],tri=[[0,3],[1,4],[2,5]].map(e=>H.findIndex(f=>f.join()===e.join()));if(tri.every(i=>i>=0)){let K=tri.map(i=>X.C.map((e,k)=>e.includes(i)&&e.every(x=>tri.includes(x))?k:-1).filter(k=>k>=0));let L=X.L.map(A=>A.slice());for(let j=0;j<3;j++){let i=tri[j],[a,b]=K[j].map(k=>L[i].indexOf(k));ck(Math.abs(a-b)===1,'six-root only triple empty adjacent');[L[i][a],L[i][b]]=[L[i][b],L[i][a]]}layouts.push(L)}
 for(let L of layouts){st.layouts++;let sign=[];function rec(k){if(ok)return;if(k===allowed.length){st.straightSigns++;let Q={...X,L,sign:sign.slice()},r=directedCounterRotation(n,Q,false,true);if(!r.self.length&&r.learned.join()===H.join()){ok=true;ex=Q}return}for(let s of allowed[k]){sign.push(s);rec(k+1);sign.pop()}}rec(0);if(ok)break}}
 if(A.ok!==ok){bad={n,H,A,ok,X,ex,allowed};return{st,bad}}ck(A.scope&&A.ok!==null);st.scope++;st.yes+=+ok;st.no+=+!ok;let k=A.b+'_'+(+ok);st.byB[k]=(st.byB[k]||0)+1;if(A.Stats){st.spineOptions+=A.Stats.options;st.spineTests+=A.Stats.tests;st.spineSearch+=A.Stats.search;st.maxDomain=Math.max(st.maxDomain,...A.Stats.domains)}if(!examples[k])examples[k]={n,H,A,ex}}return{st,bad,examples}}

return {spineCSP};
})();

const chk=(x,m)=>{if(!x)throw Error(m)};
const tok=(t,k)=>t+","+k,unt=s=>s.split(",").map(Number),shift=(s,k)=>{let[t,h]=unt(s);return tok(t,h+k)},sk=(s)=>unt(s)[1],st=(s)=>unt(s)[0];
const tcmp=(a,b)=>st(a)-st(b)||sk(a)-sk(b),sort=A=>[...new Set(A)].sort(tcmp);
function annular(n,H,A,chosen){
 let T=A.T,V=T.rot.length,root=T.term[0],Q=[root],P=new Map([[root,null]]),tree=new Set;
 for(let v of Q)for(let d of T.rot[v]){let w=T.end(d^1);if(!P.has(w)){P.set(w,{v,d});tree.add(d>>1);Q.push(w)}}
 chk(Q.length===V&&T.K.length-tree.size===1,"annulus rank one");
 let extra=T.K.findIndex((_,i)=>!tree.has(i)),wt=d=>(d>>1)!==extra?0:d%2?-1:1,wind=W=>W.reduce((a,d)=>a+wt(d),0);
 let tauShift=Array(2*n);
 for(let t=0;t<2*n;t++){let v=T.term[t],W=[];while(v!==root){let z=P.get(v);W.push(z.d);v=z.v}tauShift[t]=wind(W.reverse().map(d=>T.tau[d]))}
 chk(tauShift.every((z,t)=>z===tauShift[t^1]),"tau square");
 let tau=s=>{let[t,k]=unt(s);return tok(t^1,tauShift[t]-k)};
 // Boundary ribbon cycles; each terminal occurs once across cycles.
 let seen=new Set,cycles=[];
 for(let d0 of T.rot.flat()){
  if(seen.has(d0))continue;
  let d=d0,h=0,seq=[];
  do{seen.add(d);let v=T.end(d);if(T.termOf.has(v))seq.push([T.termOf.get(v),h]);h+=wt(d);let u=T.end(d^1),R=T.rot[u];d=R[(R.indexOf(d^1)+1)%R.length]}while(d!==d0);
  chk(Math.abs(h)===1&&seq.length===n,"boundary primitive cycle");cycles.push({seq,w:h})
 }
 chk(cycles.length===2,"annulus boundaries");
 let pos=Array(2*n),rim=[];
 for(let {seq,w}of cycles){
  for(let j=0;j<seq.length;j++){
   let[t,h]=seq[j];pos[t]={y:w===1?0:1,x:w*j-n*h};
   let[u,k]=seq[(j+1)%seq.length];rim.push({a:t,b:u,k:k-h+(j===seq.length-1?w:0)})
  }
 }
 chk(pos.every(Boolean),"all terminals");
 const order=s=>{let[t,k]=unt(s);return [pos[t].y,pos[t].x+n*k]},cyc=(a,b)=>{let A=order(a),B=order(b);return A[0]-B[0]||(A[0]?B[1]-A[1]:A[1]-B[1])};
 let out=Array.from({length:2*n},()=>[]),inc=out.map(()=>[]),dirs=[];
 for(let i=0;i<H.length;i++){
  let[a,b]=H[i],z=A.D[i][chosen[i]];
  for(let [u,v,W]of [[2*a,2*b+1,z.w],[2*b,2*a+1,z.r]]){
   let k=wind(W);out[u].push(tok(v,k));inc[v].push(tok(u,-k));dirs.push([tok(u,0),tok(v,k)])
  }
 }
 for(let[t,u]of dirs){let T=tau(u),U=tau(t),k=sk(T);chk(out[st(T)].includes(shift(U,-k)),"tau demand")}
 const outputs=s=>out[st(s)].map(x=>shift(x,sk(s))),inputs=s=>inc[st(s)].map(x=>shift(x,sk(s)));
 return{n,H,pos,rim,tau,tauShift,cyc,outputs,inputs,dirs}
}
function rectKey(R){return R.X.join(";")+"|"+R.Y.join(";")}
function norm(X,Y){X=sort(X);Y=sort(Y);let k=Math.min(...X.concat(Y).map(sk));return {R:{X:X.map(x=>shift(x,-k)),Y:Y.map(x=>shift(x,-k))},k}}
function sub(a,b){let B=new Set(b);return a.every(x=>B.has(x))}
function inter(A,B){let S=new Set(B);return A.filter(x=>S.has(x))}
function intersect(L){return L.reduce((a,b)=>inter(a,b))}
function shifted(R,k){return{X:R.X.map(x=>shift(x,k)),Y:R.Y.map(x=>shift(x,k))}}
function offsets(A,B){ // possible translations of B matching some label in A
 let S=new Set;for(let a of A)for(let b of B)if(st(a)===st(b))S.add(sk(a)-sk(b));return [...S]
}
function contained(A,B,strict=false){if(strict&&A.X.length===B.X.length&&A.Y.length===B.Y.length)return false;
 return offsets(A.X,B.X).some(k=>sub(A.X,shifted(B,k).X)&&sub(A.Y,shifted(B,k).Y))
}
function runs(M,R){let X=new Set(R.X),W=R.X.concat(R.Y).sort(M.cyc),i=W.findIndex((x,k)=>X.has(x)!==X.has(W[(k+W.length-1)%W.length]));chk(i>=0);W=W.slice(i).concat(W.slice(0,i));let A=[];
 for(let x of W){let s=X.has(x)?0:1;if(!A.length||A.at(-1).s!==s)A.push({s,L:[]});A.at(-1).L.push(x)}return A
}
function priceData(M){
 let max=new Map;
 for(let t=0;t<2*M.n;t+=2){let Y=M.outputs(tok(t,0));for(let z=0;z<1<<Y.length;z++){
   let A=Y.filter((_,i)=>z>>i&1);if(A.length<2)continue;let X=intersect(A.map(M.inputs));if(X.length<2)continue;let B=intersect(X.map(M.outputs));let R=norm(X,B).R;max.set(rectKey(R),R)
  }}
 let maxima=[...max.values()];for(let R of maxima)R.r=runs(M,R).length/2;
 const dual=R=>norm(R.Y.map(M.tau),R.X.map(M.tau)).R,ix=new Map(maxima.map((R,i)=>[rectKey(R),i]));
 let orbits=[],seen=new Set;
 for(let i=0;i<maxima.length;i++){let j=ix.get(rectKey(dual(maxima[i])));chk(j!==undefined&&j!==i&&maxima[j].r===maxima[i].r,"free tau max");if(!seen.has(i)){seen.add(i);seen.add(j);if(maxima[i].r===2)orbits.push([i,j])}}
 return{maxima,orbits,dual}
}
function optPrice(M,Q,verify=null){
 const {maxima,orbits,dual}=Q;let best=99,bestData=null,controls=0,stats={flags:0,rects:0,coverMasks:0};
 for(let z=0;z<1<<orbits.length;z++){
  stats.flags++;
  let split=new Set;for(let i=0;i<orbits.length;i++)if(z>>i&1)for(let j of orbits[i])split.add(j);
  let prim=new Map;
  for(let i=0;i<maxima.length;i++){
   let R=maxima[i];if(!split.has(i)){prim.set(rectKey(R),R);continue}
   for(let {s,L}of runs(M,R))if(L.length>=2){let P=norm(s?R.X:L,s?L:R.Y).R;prim.set(rectKey(P),P)}
  }
  let A=[...prim.values()],S=A.filter(R=>!A.some(T=>R!==T&&contained(R,T,true)));stats.rects+=S.length;
  for(let R of S)R.r=runs(M,R).length/2;
  let check=new Map(S.map(R=>[rectKey(R),R]));for(let R of S)chk(check.has(rectKey(dual(R))),"dual primitives");
  let ns=S.reduce((a,R)=>a+R.r,0)/2;chk(Number.isInteger(ns),"even ns cost");
  let residual=M.H.filter(([a,b])=>{let e=M.outputs(tok(2*a,0)).find(t=>st(t)===2*b+1);chk(e);return !S.some(R=>contained({X:[tok(2*a,0)],Y:[e]},R))});
  let c=99,Z=null;
  for(let q=0;q<1<<M.n;q++){stats.coverMasks++;if(residual.every(([a,b])=>(q>>a&1)||(q>>b&1))){let k=0;for(let i=0;i<M.n;i++)k+=q>>i&1;if(k<c){c=k;Z=q}}}
  let record={split:[...split],S,ns,residual,c,Z,z};if(verify)verify(record);if(ns+c<best){best=ns+c;bestData=record}
 }return {price:best,best:bestData,stats}
}
function exactAll(A,cap=20000){
 let {D,effect}=A,m=D.length,sol=[],visits=0,timeout=false;
 function prop(X,i,x){
  let Q=[[i,x]];for(let[j,y]of Q){
   if(X[j]>=0){if(X[j]!==y)return false;continue}X[j]=y;
   for(let k=0;k<m;k++)if(X[k]>=0){let P=effect(Math.min(j,k),j<=k?y:X[k],Math.max(j,k),j<=k?X[k]:y);if(!P)return false;for(let[v,z]of P){if(X[v]>=0&&X[v]!==z)return false;if(X[v]<0)Q.push([v,z])}}
  }return true
 }
 function rec(X){if(++visits>cap||sol.length>=cap){timeout=true;return}
  let i=-1;for(let j=0;j<m;j++)if(X[j]<0&&(i<0||D[j].length<D[i].length))i=j;
  if(i<0){sol.push(X);return}
  for(let x=0;x<D[i].length&&!timeout;x++){let Y=X.slice();if(prop(Y,i,x))rec(Y)}
 }rec(Array(m).fill(-1));return{sol,visits,timeout}
}

function runPrice5(priceTable){
 let st={stocks:0,assignments:0,flags:0,rects:0,covers:0,byPrice:{},bad:0},examples=[];
 for(let n=4;n<=5;n++){
  let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
  for(let z=0;z<1<<E.length;z++){
   let H=E.filter((_,i)=>z>>i&1),A=spineCSP(n,H,{maxB:2});if(A.b!==2||!A.ok||!A.D)continue;
   st.stocks++;let Q=exactAll(A);chk(!Q.timeout);let best=99,ex=null;
   for(let X of Q.sol){st.assignments++;let M=annular(n,H,A,X),P=priceData(M),Z=optPrice(M,P);
    st.flags+=Z.stats.flags;st.rects+=Z.stats.rects;st.covers+=Z.stats.coverMasks;
    if(Z.price<best){best=Z.price;ex={X,price:best,best:Z.best}}
   }
   let actual=n===4?null:priceTable[z].price;
   if(n===5&&best!==actual){st.bad++;return{st,H,F:A.F,n,z,best,actual,ex}}
   st.byPrice[n+"_"+best]=(st.byPrice[n+"_"+best]||0)+1;
   if(examples.length<4||best===4&&!examples.some(x=>x.best===4))examples.push({n,z,H,best,actual,ex});
  }
 }return{st,examples}
}



function periodicCore(M,Z){
 const S=Z.S,n=M.n,N=2*n,V=N+S.length,E=[],rot=Array.from({length:V},()=>[]),meta=new Map(),index=new Map(S.map((R,i)=>[rectKey(R),i+N]));
 const kR=(R)=>rectKey(R),add=(a,b,k,kind)=>{let e=E.length;E.push({a,b,k,kind});rot[a].push(2*e);rot[b].push(2*e+1);return e};
 const end=d=>d&1?E[d>>1].b:E[d>>1].a,delta=d=>d&1?-E[d>>1].k:E[d>>1].k;
 const lt=(A,B)=>sub(A.X,B.X)&&sub(B.Y,A.Y)&&(A.X.length!==B.X.length||A.Y.length!==B.Y.length);
 const lifts=(q,s)=>s.flatMap((R,i)=>offsets(q,R.X).map(k=>({i:i+N,k,R:shifted(R,k)})));
 for(let j=0;j<S.length;j++){
  let A=S[j],L=lifts(A.X,S).filter(B=>lt(A,B.R));
  for(let B of L)if(!L.some(C=>lt(C.R,B.R)))add(j+N,B.i,B.k,"comp")
 }
 for(let t=0;t<N;t++){
  let x=tok(t,0),isSource=t%2===0,L=S.flatMap((R,i)=>offsets([x],isSource?R.X:R.Y).map(k=>({i:i+N,k,R:shifted(R,k)}))).filter(B=>(isSource?B.R.X:B.R.Y).includes(x));
  for(let B of L)if(!L.some(C=>isSource?lt(C.R,B.R):lt(B.R,C.R))){
   if(isSource)add(t,B.i,B.k,"comp");else add(B.i,t,-B.k,"comp")
  }
 }
 for(let [a,b]of M.dirs)if(!S.some(R=>contained({X:[a],Y:[b]},R)))add(st(a),st(b),sk(b),"res");
 for(let e of M.rim)add(e.a,e.b,e.k,"rim");
 const lbl=d=>{let v=end(d^1),k=delta(d);return v<N?[tok(v,k)]:shifted(S[v-N],k)[d&1?"X":"Y"]};
 const keyD=d=>E[d>>1].kind;
 for(let v=0;v<V;v++){
  let R=rot[v],A=R.filter(d=>keyD(d)!=="rim");
  if(v<N){
   let W=R.filter(d=>keyD(d)==="rim");chk(W.length===2,"rim terminal two");
   let old=tok(v,0),order=(a,b)=>{let A=M.cyc(a,old)>0?0:1,B=M.cyc(b,old)>0?0:1;return A-B||M.cyc(a,b)};
   let left=d=>lbl(d).sort(order)[0];
   A.sort((a,b)=>order(left(a),left(b)));
   chk(A.every((d,i)=>!i||order(left(A[i-1]),left(d))<0),"terminal distinct left");
   rot[v]=[W.find(d=>d&1),W.find(d=>!(