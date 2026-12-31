
"use strict";
let stats={asserts:0,banks:0,reads:0,lowerQueries:0,upperQueries:0,emitted:0,forcedPrefixChecks:0,scoredReadyChecks:0,bruteCompletions:0,treeUpdates:0,globalBaselineOnlyChanges:0,earlyIDs:0,earlyScored:0};
function ass(b,m){stats.asserts++;if(!b)throw Error(m)}
let z=0x2947bf13;function rand(n){z=(Math.imul(z,1664525)+1013904223)>>>0;return z%n}
const cmp=(a,b)=>a[0]-b[0]||a[1]-b[1],ids=n=>Array.from({length:n},(_,i)=>i),combine=(...a)=>a.flat().sort((a,b)=>a-b).slice(0,3);
class AVL{
 constructor(){this.root=null}
 H(t){return t?t.h:0}
 update(t){t.h=1+Math.max(this.H(t.l),this.H(t.r));t.best=combine(t.l?.best||[],[t.key[1]],t.r?.best||[]);return t}
 left(t){let q=t.r;t.r=q.l;q.l=this.update(t);return this.update(q)}
 right(t){let q=t.l;t.l=q.r;q.r=this.update(t);return this.update(q)}
 bal(t){if(!t)return t;this.update(t);let d=this.H(t.l)-this.H(t.r);if(d>1){if(this.H(t.l.l)<this.H(t.l.r))t.l=this.left(t.l);return this.right(t)}if(d<-1){if(this.H(t.r.r)<this.H(t.r.l))t.r=this.right(t.r);return this.left(t)}return t}
 insert(t,k){if(!t)return {key:k,l:null,r:null,h:1,best:[k[1]]};let c=cmp(k,t.key);ass(c!==0,"unique tree key");if(c<0)t.l=this.insert(t.l,k);else t.r=this.insert(t.r,k);return this.bal(t)}
 put(k){this.root=this.insert(this.root,k);stats.treeUpdates++}
 delete(t,k){ass(t!==null,"erase existing");let c=cmp(k,t.key);if(c<0)t.l=this.delete(t.l,k);else if(c>0)t.r=this.delete(t.r,k);else{if(!t.l)return t.r;if(!t.r)return t.l;let q=t.r;while(q.l)q=q.l;t.key=q.key;t.r=this.delete(t.r,q.key)}return this.bal(t)}
 erase(k){this.root=this.delete(this.root,k);stats.treeUpdates++}
 lowerBound(k,strict=false){let t=this.root,b=null;while(t){let c=cmp(t.key,k);if(c>0||(!strict&&c===0)){b=t.key;t=t.l}else t=t.r}return b}
 minimum(ex=[]){let a=this.lowerBound([-Infinity,-Infinity]);while(a&&ex.includes(a[1]))a=this.lowerBound(a,true);return a}
 maximum(ex=[]){let bound=[Infinity,Infinity],a=null;do{let t=this.root;a=null;while(t){if(cmp(t.key,bound)<0){a=t.key;t=t.r}else t=t.l}if(a&&ex.includes(a[1]))bound=a;else return a}while(true)}
 prefix(v){let t=this.root,b=[];while(t){if(t.key[0]<=v){b=combine(b,t.l?.best||[],[t.key[1]]);t=t.r}else t=t.l}return b}
 verify(){let f=t=>{if(!t)return {h:0,keys:[]};let a=f(t.l),b=f(t.r),h=1+Math.max(a.h,b.h);ass(h===t.h&&Math.abs(a.h-b.h)<=1,"AVL balance");let k=a.keys.concat([t.key],b.keys);ass(k.every((x,i)=>!i||cmp(k[i-1],x)<0),"tree sorted");ass(JSON.stringify(t.best)===JSON.stringify(k.map(x=>x[1]).sort((a,b)=>a-b).slice(0,3)),"aug minID");return {h,keys:k}};f(this.root)}
}
function fw(U){let D=U.map(r=>[...r]),n=D.length;for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);return D}
function en(D,M,l,u){let v=[],C=[];function dfs(i){if(i===D.length){C.push([...v]);return}for(let x=l[i];x<=u[i];x++)if(v.every((y,j)=>Math.abs(x-y)<=D[i][j]&&x+y>=M[i][j])){v.push(x);dfs(i+1);v.pop()}}dfs(0);return C}
function firstMin(a){return a.reduce((a,b)=>!a||cmp(b,a)<0?b:a,null)}
function rank(F,f){return [...F].sort((a,b)=>f[a]-f[b]||a-b)}
function bank(n,D,A,a0,l,u,f,F,k,brute){
 let all=ids(n),M=all.map(i=>all.map(j=>Math.max(0,...all.flatMap(a=>all.map(b=>A[a][b]-D[i][a]-D[j][b])))));
 let C=brute?en(D,M,l,u):null;if(C)stats.bruteCompletions+=C.length;let trueOrder=rank(F,f),eligible=new Set(F),pending=new Set(),emitted=[],order=[...all];for(let j=n-1;j;j--){let i=rand(j+1);[order[i],order[j]]=[order[j],order[i]]}
 let UT=new AVL(),LT=new AVL(),PT=new AVL(),allU=new AVL(),U=null,L=null;
 const special=A.map((r,i)=>all.filter(j=>r[j]>a0)),initial=()=>{let W=all.map(i=>Math.min(...all.map(j=>u[j]+D[i][j]))),h=l.map((x,i)=>Math.max(x,0,...special[i].map(j=>A[i][j]-W[j]))),S=all.map(i=>Math.max(0,...all.map(j=>h[j]-D[i][j])));return [W,S]};
 function update(){let [V,S]=initial();if(U===null){for(let i of all){allU.put([V[i],i]);if(eligible.has(i)){UT.put([V[i],i]);LT.put([S[i],i])}}}else{for(let i of all){if(U[i]!==V[i]){allU.erase([U[i],i]);allU.put([V[i],i]);if(eligible.has(i)){UT.erase([U[i],i]);UT.put([V[i],i])}}
 if(L[i]!==S[i]&&eligible.has(i)){LT.erase([L[i],i]);LT.put([S[i],i])}
 if(pending.has(i)&&(U[i]!==V[i]||L[i]!==S[i])){if(L[i]<U[i])PT.erase([U[i],i]);if(S[i]<V[i])PT.put([V[i],i])}
 }}
 let oldU=U,oldL=L;U=V;L=S;if(oldU){let oldMin=Math.min(...oldU),newMin=Math.min(...U);if(oldMin!==newMin&&L.every((x,i)=>x===oldL[i]))stats.globalBaselineOnlyChanges++}
 }
 function bas(){let [m,a]=allU.minimum(),b=allU.minimum([a])?.[0]??Infinity;return {a,b0:Math.max(0,a0-m),b1:Math.max(0,a0-b)}}
 function lo(i,B=bas()){return Math.max(L[i],i===B.a?B.b1:B.b0)}
 function lowMin(ex){stats.lowerQueries++;let B=bas(),exclude=ex.concat(B.a),p=LT.prefix(B.b0).filter(i=>!exclude.includes(i));let q=p.length?[B.b0,p[0]]:LT.minimum(exclude);if(q)ass(q[0]===lo(q[1],B),"normal lower key");
 if(eligible.has(B.a)&&!ex.includes(B.a)){let e=[lo(B.a,B),B.a];if(!q||cmp(e,q)<0)q=e}
 let direct=firstMin([...eligible].filter(i=>!ex.includes(i)).map(i=>[lo(i,B),i]));ass(JSON.stringify(q)===JSON.stringify(direct),"lazy lower min exact");return q}
 function checkScored(){let B=bas(),q=PT.maximum([B.a]);let ok=(!q||q[0]===B.b0)&&(!pending.has(B.a)||U[B.a]===lo(B.a,B));let brute=[...pending].every(i=>U[i]===lo(i,B));ass(ok===brute,"lazy pending readiness");if(C)ass(ok===C.every(s=>[...pending].every(i=>s[i]===f[i])),"score completion readiness");stats.scoredReadyChecks++;return ok}
 stats.banks++;update();
 for(let t=0;t<=order.length;t++){
   let B=bas();for(let i of all){let L0=Math.max(0,...all.map(j=>l[j]-D[i][j]),...all.map(j=>M[i][j]-U[j]));ass(lo(i,B)===L0,"exact lower");}
   while(emitted.length<k){let a=UT.minimum();stats.upperQueries++;ass(a!==null,"eligible first");let b=lowMin([a[1]]),can=!b||cmp(a,b)<0;
   if(C){let q=rank(eligible,C[0])[0],fixed=C.every(s=>rank(eligible,s)[0]===q);ass(can===fixed&&(!can||a[1]===q),"forced first iff");stats.forcedPrefixChecks++}
   if(!can)break;let i=a[1];ass(i===trueOrder[emitted.length],"correct forced prefix");emitted.push(i);stats.emitted++;if(t<order.length)stats.earlyIDs++;eligible.delete(i);UT.erase([U[i],i]);LT.erase([L[i],i]);pending.add(i);if(L[i]<U[i])PT.put([U[i],i]);
   }
   let ready=checkScored();if(emitted.length===k&&ready&&t<order.length)stats.earlyScored++;
   if(t===order.length)break;let a=order[t];l[a]=u[a]=f[a];if(C)C=C.filter(s=>s[a]===f[a]);update();stats.reads++;
   if(t%4===0){UT.verify();LT.verify();PT.verify();allU.verify()}
 }
 ass(emitted.length===k&&checkScored(),"all results certified");
}
for(let t=0;t<130;t++){let n=2+rand(4),X=ids(n+1).map(i=>ids(n+1).map(j=>i===j?0:Infinity));for(let i=0;i<=n;i++)for(let j=0;j<i;j++)X[i][j]=X[j][i]=1+rand(7);X=fw(X);let D=ids(n).map(i=>ids(n).map(j=>i===j?0:X[i][j]+rand(3)));for(let i=0;i<n;i++)for(let j=0;j<i;j++)D[i][j]=D[j][i];D=fw(D);let a0=1,A=ids(n).map(i=>ids(n).map(j=>i===j?0:1));for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(rand(2))A[i][j]=A[j][i]=X[i][j];let f=X[n].slice(0,n),l=f.map(x=>Math.max(0,x-rand(5))),u=f.map(x=>x+rand(5)),F=ids(n).filter(()=>rand(3)!==0);if(!F.length)F=[rand(n)];bank(n,D,A,a0,l,u,f,F,1+rand(F.length),true)}
for(let t=0;t<16;t++){let n=16+rand(20),x=ids(n).map(i=>i*10),D=x.map(a=>x.map(b=>Math.abs(a-b))),a0=2,A=ids(n).map(i=>ids(n).map(j=>i===j?0:Math.abs(i-j)===1?10:a0));let q=rand(10*n),f=x.map(a=>Math.abs(a-q)),l=f.map(y=>Math.max(0,y-rand(20))),u=f.map(y=>y+rand(20));bank(n,D,A,a0,l,u,f,ids(n),1+rand(n),false)}
console.log(JSON.stringify({stats},null,2));
