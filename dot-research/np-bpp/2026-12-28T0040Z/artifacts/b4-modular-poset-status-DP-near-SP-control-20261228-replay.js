function run(){
 const bit=(x,i)=>(x>>i)&1,pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
 const ids=n=>Array.from({length:n},(_,i)=>i), all=n=>Array.from({length:1<<n},(_,i)=>i), vertices=(mask,n)=>ids(n).filter(i=>bit(mask,i));
 const pairs=V=>{let p=[];for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)p.push([V[i],V[j]]);return p;};
 function comps(V,adj){let rem=new Set(V),C=[];while(rem.size){let r=rem.values().next().value,L=[],st=[r];rem.delete(r);while(st.length){let u=st.pop();L.push(u);for(let v of [...rem])if(adj(u,v)){rem.delete(v);st.push(v);}}C.push(L);}return C;}
 function degen(M,V){if(V.length<=1)return {type:"empty"};let C=comps(V,(u,v)=>M[u][v]||M[v][u]);if(C.length>1)return {type:"par",C};C=comps(V,(u,v)=>!M[u][v]&&!M[v][u]);if(C.length>1){C.sort((a,b)=>M[a[0]][b[0]]?-1:1);return {type:"ord",C};}return null;}
 function sp(M,V){if(V.length<=1)return true;let d=degen(M,V);return !!d&&d.C.every(B=>sp(M,B));}
 function isModule(M,V,S){let K=new Set(S),rel=(u,v)=>M[u][v]?1:M[v][u]?-1:0;return V.filter(x=>!K.has(x)).every(x=>S.every(y=>rel(x,y)===rel(x,S[0])));}
 function closure(M,V,u,v){let S=new Set([u,v]),rel=(u,v)=>M[u][v]?1:M[v][u]?-1:0;while(true){let L=[...S],w=V.find(x=>!S.has(x)&&L.some(y=>rel(x,y)!==rel(x,L[0])));if(w===undefined)return L;S.add(w);}}
 function subst(T,v,R){if(T.type==="leaf")return T.v===v?R:T;return {...T,children:T.children.map(c=>subst(c,v,R))};}
 function acquire(M,V){
   if(!V.length)return {type:"empty",children:[]};if(V.length===1)return {type:"leaf",v:V[0]};
   const d=degen(M,V);if(d)return {type:d.type,children:d.C.map(C=>acquire(M,C))};
   for(const [u,v] of pairs(V)){let S=closure(M,V,u,v);if(S.length<V.length){const set=new Set(S),Q=V.filter(x=>x===u||!set.has(x));return subst(acquire(M,Q),u,acquire(M,S));}}
   return {type:"prime",children:V.map(v=>({type:"leaf",v})),Q:V.map(u=>V.map(v=>u!==v&&M[u][v]))};
 }
 function verify(M,T){
   if(T.type==="leaf")return {V:[T.v],w:0,ok:true};if(T.type==="empty")return {V:[],w:0,ok:true};
   const ch=T.children.map(c=>verify(M,c)),V=ch.flatMap(c=>c.V);let ok=ch.every(c=>c.ok)&&new Set(V).size===V.length;
   for(let i=0;i<ch.length;i++)for(let j=0;j<ch.length;j++)if(i!==j){
     const b=T.type==="ord"?i<j:T.type==="par"?false:T.Q[i][j];
     if(!ch[i].V.every(u=>ch[j].V.every(v=>M[u][v]===b)))ok=false;
   }
   return {V,w:Math.max(T.type==="prime"?ch.length:0,...ch.map(c=>c.w)),ok};
 }
 function partition(mask,n){
   if(!mask)return [[]];let i=vertices(mask,n)[0],rest=mask^(1<<i),out=[];
   for(const P of partition(rest,n)){out.push([1<<i,...P]);for(let j=0;j<P.length;j++)out.push(P.map((b,k)=>k===j?b|(1<<i):b));}return out;
 }
 function bruteWidth(M,n,parts){let dp=Array(1<<n).fill(0);for(let mask=1;mask<1<<n;mask++){let V=vertices(mask,n);if(V.length<=1)continue;let best=V.length;for(const P of parts[mask])if(P.length>1&&P.every(p=>isModule(M,V,vertices(p,n)))){const R=P.map(p=>vertices(p,n)[0]),comp=pairs(R).filter(([u,v])=>M[u][v]||M[v][u]).length,root=comp===0||comp===R.length*(R.length-1)/2?0:R.length;best=Math.min(best,Math.max(root,...P.map(p=>dp[p])));}dp[mask]=best;}return dp[(1<<n)-1];}
 function hasP4(V,adj){for(let a=0;a<V.length;a++)for(let b=a+1;b<V.length;b++)for(let c=b+1;c<V.length;c++)for(let d=c+1;d<V.length;d++){const L=[V[a],V[b],V[c],V[d]],D=L.map(u=>L.filter(v=>v!==u&&adj(u,v)).length).sort((x,y)=>x-y);if(D.join(",")==="1,1,2,2")return L;}return null;}
 function deletion(M,V,t){let C=hasP4(V,(u,v)=>M[u][v]||M[v][u]);if(!C)return [];if(!t)return null;for(let v of C){let r=deletion(M,V.filter(u=>u!==v),t-1);if(r!==null)return [v,...r];}return null;}
 function minDelete(M,n){for(let t=0;t<=n;t++){let X=deletion(M,ids(n),t);if(X!==null)return X;}throw Error("deletion");}
 const graphStats=[],bad=[];
 for(let n=1;n<=5;n++){const P=pairs(ids(n));let graphs=0,connectedP4Free=0;for(let g=0;g<1<<P.length;g++){let E=Array.from({length:n},()=>Array(n).fill(false));P.forEach(([u,v],i)=>{if(bit(g,i))E[u][v]=E[v][u]=true;});graphs++;if(n>1&&!hasP4(ids(n),(u,v)=>E[u][v])&&comps(ids(n),(u,v)=>E[u][v]).length===1){connectedP4Free++;if(comps(ids(n),(u,v)=>!E[u][v]).length===1)bad.push({kind:"cograph lemma",n,g});}}graphStats.push({n,graphs,connectedP4Free});}
 function label(n,t){let A=[];for(let i=0;i<n;i++){A.push(t%4);t=Math.floor(t/4);}return A;}
 function syn(x,A){return ids(A.length).reduce((s,i)=>s^(bit(x,i)?A[i]:0),0);}
 function xorSets(a,b){let s=0;for(let i=0;i<4;i++)if(bit(a,i))for(let j=0;j<4;j++)if(bit(b,j))s|=1<<(i^j);return s;}
 function shift(a,b){let s=0;for(let i=0;i<4;i++)if(bit(a,i))s|=1<<(i^b);return s;}
 function dp(T,A){
   if(T.type==="empty")return {S:[1,0,1],t:0};
   if(T.type==="leaf")return {S:[1,0,1<<A[T.v]],t:A[T.v]};
   const ch=T.children.map(c=>dp(c,A)),t=ch.reduce((s,c)=>s^c.t,0);
   if(T.type==="ord"){
     let P=0,suf=0;for(let i=ch.length-1;i>=0;i--){P|=shift(ch[i].S[1],suf);suf^=ch[i].t;if(i>0)P|=1<<suf;}
     return {S:[1,P,1<<t],t};
   }
   if(T.type==="par"){
     let S=ch[0].S;
     for(const c of ch.slice(1)){let Q=[0,0,0];for(let a=0;a<3;a++)for(let b=0;b<3;b++){const u=a===0&&b===0?0:a===2&&b===2?2:1;Q[u]|=xorSets(S[a],c.S[b]);}S=Q;}
     return {S,t};
   }
   let S=[0,0,0];for(let m=0;m<3**ch.length;m++){let x=m,U=[];for(let j=0;j<ch.length;j++){U.push(x%3);x=Math.floor(x/3);}if(U.some((a,i)=>T.Q[i].some((q,j)=>q&&a>0&&U[j]<2)))continue;
     let z=1;for(let i=0;i<ch.length;i++)z=xorSets(z,ch[i].S[U[i]]);let q=U.every(a=>a===0)?0:U.every(a=>a===2)?2:1;S[q]|=z;
   }return {S,t};
 }
 function restrict(T,F){
   if(T.type==="empty")return T;if(T.type==="leaf")return bit(F,T.v)?T:{type:"empty",children:[]};
   let C=T.children.map(c=>restrict(c,F)),K=ids(C.length).filter(i=>C[i].type!=="empty");if(!K.length)return {type:"empty",children:[]};if(K.length===1)return C[K[0]];
   let R={type:T.type,children:K.map(i=>C[i])};if(T.Q)R.Q=K.map(i=>K.map(j=>T.Q[i][j]));return R;
 }
 function status(D,F,A){if(!F)return [1,0,1];let S=[0,0,0];for(let x of D){let j=x===0?0:x===F?2:1;S[j]|=1<<syn(x,A);}return S;}
 function assumptions(n){let L=[[]];for(let i=0;i<n;i++)for(let b=0;b<2;b++)L.push([[i,b]]);for(let [i,j] of pairs(ids(n)))for(let a=0;a<2;a++)for(let b=0;b<2;b++)L.push([[i,a],[j,b]]);return L;}
 function pinInfo(M,n,L){let I=0,O=0;for(let [v,b] of L)for(let u=0;u<n;u++){if(b&&M[v][u])I|=1<<u;if(!b&&M[u][v])O|=1<<u;}return {ok:!(I&O),I,F:((1<<n)-1)&~(I|O)};}
 const posetStats=[];
 for(let n=1;n<=5;n++){
   let ps=0,spCount=0,widthTests=0,deleTests=0,syndromeTests=0,overlap=0,pinTests=0,nearTests=0;
   const P=pairs(ids(n)),parts=all(n).map(m=>partition(m,n)),pins=assumptions(n);
   for(let q=0;q<3**P.length;q++){
     let t=q,M=ids(n).map(i=>ids(n).map(j=>i===j));
     for(let [i,j] of P){let c=t%3;t=Math.floor(t/3);if(c===1)M[i][j]=true;if(c===2)M[j][i]=true;}
     if(!ids(n).every(i=>ids(n).every(j=>ids(n).every(k=>!(M[i][j]&&M[j][k])||M[i][k]))))continue;
     ps++;const T=acquire(M,ids(n)),V=verify(M,T),w=bruteWidth(M,n,parts);widthTests++;
     if(!V.ok||V.V.length!==n||V.w!==w)bad.push({kind:"width",n,M,V,w,T});
     let sp0=sp(M,ids(n)),p4=!hasP4(ids(n),(u,v)=>M[u][v]||M[v][u]);if(sp0)spCount++;if(sp0!==p4)bad.push({kind:"SP",n,M});
     const X=minDelete(M,n);let min=n;for(let x of all(n))if(pop(x)<min&&sp(M,ids(n).filter(i=>!bit(x,i))))min=pop(x);deleTests++;if(X.length!==min)bad.push({kind:"deletion",n,M,X,min});
     if(n>4)continue;
     const D=all(n).filter(x=>ids(n).every(i=>ids(n).every(j=>!M[i][j]||!bit(x,i)||bit(x,j))));
     const pinData=pins.map(L=>{const p=pinInfo(M,n,L),D1=D.filter(x=>L.every(([i,b])=>bit(x,i)===b));if(p.ok!==(D1.length>0))bad.push({kind:"pin hard",n,M,L});return {p,D1:D1.map(x=>x& p.F),T:restrict(T,p.F)};});
     const Xmask=X.reduce((m,i)=>m|1<<i,0),rest=ids(n).filter(i=>!bit(Xmask,i)),ST=acquire(M,rest),near=all(X.length).map(a=>{let L=X.map((v,i)=>[v,bit(a,i)]),p=pinInfo(M,n,L);return {p,T:restrict(ST,p.F)};});
     for(let t=0;t<4**n;t++){
       const A=label(n,t),pred=dp(T,A).S,act=status(D,(1<<n)-1,A);syndromeTests++;
       if((act[0]&act[1])||(act[0]&act[2])||(act[1]&act[2]))overlap++;
       if(pred.join()!==act.join())bad.push({kind:"status",n,M,A,pred,act});
       for(const {p,D1,T:RT} of pinData)if(p.ok){const a=status(D1,p.F,A),b=dp(RT,A).S;pinTests++;if(a.join()!==b.join())bad.push({kind:"pin status",n,M,A,p,a,b});}
       let nearS=0;for(const {p,T:RT} of near)if(p.ok){let r=dp(RT,A).S.reduce((a,b)=>a|b,0);nearS|=shift(r,syn(p.I,A));}nearTests++;if(nearS!==act.reduce((a,b)=>a|b,0))bad.push({kind:"near SP",n,M,A,X,nearS,act});
     }
   }
   posetStats.push({n,posets:ps,spCount,widthTests,deleTests,syndromeTests,statusOverlapCases:overlap,pinTests,nearTests});
 }
 function makeNBlocks(m){let n=4*m,M=ids(n).map(i=>ids(n).map(j=>i===j||Math.floor(i/4)<Math.floor(j/4)));for(let k=0;k<m;k++){let z=4*k;M[z][z+1]=M[z+2][z+1]=M[z+2][z+3]=true;}return M;}
 function makePath(n){let M=ids(n).map(i=>ids(n).map(j=>i===j));for(let i=0;i<n-1;i++)if(i%2===0)M[i][i+1]=true;else M[i+1][i]=true;return M;}
 const examples=[];for(let m=1;m<=3;m++){let M=makeNBlocks(m),V=verify(M,acquire(M,ids(M.length))),X=minDelete(M,M.length);examples.push({type:"ordinal N blocks",m,n:M.length,w:V.w,deletion:X.length});if(V.w!==4||X.length!==m||!V.ok)bad.push({kind:"N blocks",m,V,X});}
 for(let n=4;n<=8;n++){let M=makePath(n),V=verify(M,acquire(M,ids(n))),X=minDelete(M,n);examples.push({type:"alternating path",n,w:V.w,deletion:X.length});if(V.w!==n||X.length!==Math.floor(n/4)||!V.ok)bad.push({kind:"path",n,V,X});}
 return {graphStats,posetStats,examples,bad:bad.slice(0,10),badCount:bad.length};
}
console.log(JSON.stringify(run(),null,2));
