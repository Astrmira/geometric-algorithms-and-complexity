function run(){
 const bit=(x,i)=>(x>>i)&1,pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
 const all=n=>Array.from({length:1<<n},(_,x)=>x),ids=n=>Array.from({length:n},(_,x)=>x);
 const pairs=n=>{let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a;};
 const menu=(D,i,j)=>D.reduce((m,x)=>m|(1<<(2*bit(x,i)+bit(x,j))),0),unary=(D,i)=>D.reduce((m,x)=>m|(1<<bit(x,i)),0);
 function exact2(D,n){return all(n).filter(x=>ids(n).every(i=>(unary(D,i)>>bit(x,i))&1)&&pairs(n).every(([i,j])=>(menu(D,i,j)>>(2*bit(x,i)+bit(x,j)))&1)).length===D.length;}
 function rank2(A){let b=Array(2).fill(0),r=0;for(let x of A)for(let i=1;i>=0;i--)if(bit(x,i)){if(b[i])x^=b[i];else{b[i]=x;r++;break;}}return r;}
 function syn(x,A){let b=0;for(let i=0;i<A.length;i++)if(bit(x,i))b^=A[i];return b;}
 const syndromes=(D,A)=>D.reduce((M,x)=>M|(1<<syn(x,A)),0);
 function assumptions(n){const L=[[]];for(let i=0;i<n;i++)for(let b=0;b<2;b++)L.push([[i,b]]);for(const [i,j] of pairs(n))for(let a=0;a<2;a++)for(let b=0;b<2;b++)L.push([[i,a],[j,b]]);return L;}
 function labels(n,t){let A=[];for(let i=0;i<n;i++){A.push(t%4);t=Math.floor(t/4);}return A;}
 function components(V,adj){let R=new Set(V),C=[];while(R.size){let u=R.values().next().value,stack=[u],L=[];R.delete(u);while(stack.length){let x=stack.pop();L.push(x);for(let y of [...R])if(adj(x,y)){R.delete(y);stack.push(y);}}C.push(L);}return C;}
 function sp(M,V){
   if(!V.length)return {type:"empty"};if(V.length===1)return {type:"leaf",v:V[0]};
   let C=components(V,(a,b)=>M[a][b]||M[b][a]),type="par";
   if(C.length===1){C=components(V,(a,b)=>!M[a][b]&&!M[b][a]);type="ord";if(C.length===1)return null;C.sort((a,b)=>M[a[0]][b[0]]?-1:1);}
   const children=C.map(V=>sp(M,V));return children.some(x=>!x)?null:{type,children};
 }
 function restrict(T,F){if(T.type==="empty")return T;if(T.type==="leaf")return bit(F,T.v)?T:{type:"empty"};return {type:T.type,children:T.children.map(t=>restrict(t,F)).filter(t=>t.type!=="empty")};}
 function dp(T,A){
   if(T.type==="empty")return {S:1,total:0};if(T.type==="leaf")return {S:1|(1<<A[T.v]),total:A[T.v]};
   let S=1,total=0;
   for(const child of T.children){const q=dp(child,A);
     if(T.type==="par"){let k=0;for(let i=0;i<4;i++)if(bit(S,i))for(let j=0;j<4;j++)if(bit(q.S,j))k|=1<<(i^j);S=k;}
     else{let k=q.S;for(let i=0;i<4;i++)if(bit(S,i))k|=1<<(i^q.total);S=k;}
     total^=q.total;
   }return {S,total};
 }
 function pinInfo(M,n,L){let I=0,O=0;for(const [v,b] of L)for(let u=0;u<n;u++){if(b&&M[v][u])I|=1<<u;if(!b&&M[u][v])O|=1<<u;}return {ok:!(I&O),I,O,F:((1<<n)-1)&~(I|O)};}
 const posetStats=[],bad=[];
 for(let n=1;n<=4;n++){
   let posets=0,structured=0,genericTests=0,spTests=0,pinTests=0,nonstructuredTests=0;
   const P=pairs(n),pins=assumptions(n);
   for(let t=0;t<3**P.length;t++){
     let a=t,M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j));
     for(const [i,j] of P){let d=a%3;a=Math.floor(a/3);if(d===1)M[i][j]=true;if(d===2)M[j][i]=true;}
     if(!ids(n).every(i=>ids(n).every(j=>ids(n).every(k=>!(M[i][j]&&M[j][k])||M[i][k]))))continue;
     posets++;const D=all(n).filter(x=>ids(n).every(i=>ids(n).every(j=>!M[i][j]||!bit(x,i)||bit(x,j))));
     const T=sp(M,ids(n));if(T)structured++;
     const closures=all(n).map(x=>ids(n).reduce((m,j)=>m|(ids(n).some(i=>bit(x,i)&&M[i][j])?1<<j:0),0));
     const pinData=T?pins.map(L=>{const p=pinInfo(M,n,L),F=D.filter(x=>L.every(([i,b])=>bit(x,i)===b));if(p.ok!==(F.length>0))bad.push({kind:"pin feasibility",n,M,L});return {p,F,T:restrict(T,p.F)};}):[];
     for(let q=0;q<4**n;q++){
       const A=labels(n,q),r=rank2(A),actual=syndromes(D,A),gen=syndromes(closures.filter((_,i)=>pop(i)<=r),A);
       genericTests++;if(gen!==actual)bad.push({kind:"generic poset",n,M,A,gen,actual});
       if(T){
         spTests++;if(dp(T,A).S!==actual)bad.push({kind:"sp",n,M,A});
         for(const {p,F,T:RT} of pinData){let pred=0;if(p.ok){let Q=dp(RT,A).S,z=syn(p.I,A);for(let i=0;i<4;i++)if(bit(Q,i))pred|=1<<(i^z);}pinTests++;let act=syndromes(F,A);if(pred!==act)bad.push({kind:"sp pin",n,M,A,p,pred,act});}
       }else nonstructuredTests++;
     }
   }
   posetStats.push({n,posets,structured,genericTests,spTests,pinTests,nonstructuredTests});
 }
 function hardData(D,n){
   if(!D.length)return {empty:true};
   const ref=D[0],Y=D.map(x=>x^ref),Imp=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j)),conf=[],no=ids(n).filter(i=>unary(Y,i)===1);
   for(const [i,j] of pairs(n)){let M=menu(Y,i,j);if(!bit(M,2))Imp[i][j]=true;if(!bit(M,1))Imp[j][i]=true;if(!bit(M,3))conf.push([i,j]);if(!bit(M,0))throw Error("ref missing");}
   for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(Imp[i][k]&&Imp[k][j])Imp[i][j]=true;
   const comps=[],cls=Array(n).fill(-1);for(let i=0;i<n;i++)if(cls[i]<0){let C=ids(n).filter(j=>Imp[i][j]&&Imp[j][i]);C.forEach(j=>cls[j]=comps.length);comps.push(C);}
   const m=comps.length;
   const G=Array.from({length:m},(_,i)=>ids(n).reduce((s,j)=>s|(Imp[comps[i][0]][j]?1<<j:0),0));
   const choices=[[],[],[]];
   for(let S of all(m)){let y=ids(m).reduce((x,i)=>x|(bit(S,i)?G[i]:0),0);if(no.some(i=>bit(y,i))||conf.some(([i,j])=>bit(y,i)&&bit(y,j)))continue;for(let r=pop(S);r<=2;r++)choices[r].push(y^ref);}
   return {ref,comps,choices};
 }
 function hardSyn(data,A){if(data.empty)return 0;const L=data.comps.map(C=>C.reduce((x,i)=>x^A[i],0));return syndromes(data.choices[rank2(L)],A);}
 function parityOptions(D,n,S){
   if(!D.length)return 0;const reps=[],cls=Array(n).fill(-1),off=Array(n).fill(0),fix=Array(n).fill(-1);
   for(let i=0;i<n;i++){let u=unary(D,i);if(u!==3){fix[i]=u===1?0:1;continue;}for(let k=0;k<reps.length;k++){const r=reps[k],o=bit(D[0],i)^bit(D[0],r);if(D.every(x=>(bit(x,i)^bit(x,r))===o)){cls[i]=k;off[i]=o;break;}}if(cls[i]<0){cls[i]=reps.length;reps.push(i);}}
   let c=0,Q=0;for(let i=0;i<n;i++)if(bit(S,i)){if(fix[i]>=0)c^=fix[i];else{c^=off[i];Q^=1<<cls[i];}}return Q?3:1<<c;
 }
 const hardStats=[];
 for(let n=1;n<=3;n++){
   const pins=assumptions(n);let domains=0,labelsCount=0,menuTests=0,fibers=0,nonempty=0,bijunctive=0;
   for(let mask=1;mask<1<<(1<<n);mask++){
     const D=all(n).filter(x=>bit(mask,x));if(!exact2(D,n))continue;domains++;
     const pd=pins.map(L=>{let F=D.filter(x=>L.every(([i,b])=>bit(x,i)===b));return {F,data:hardData(F,n)};});
     for(let t=0;t<4**n;t++){
       const A=labels(n,t),opts=pd.map(({F,data})=>{const p=hardSyn(data,A),act=syndromes(F,A);menuTests++;if(p!==act)bad.push({kind:"hard syn",n,D,A,F,p,act});return p;});labelsCount++;
       const row=[0,1].map(j=>ids(n).reduce((m,i)=>m|(bit(A[i],j)<<i),0));
       for(let b=0;b<4;b++){
         fibers++;const F=D.filter(x=>syn(x,A)===b);if(!(opts[0]&(1<<b))){if(F.length)bad.push({kind:"hard empty",n,D,A,b});continue;}nonempty++;
         const H=all(n).filter(x=>pins.every((L,j)=>!L.every(([i,v])=>bit(x,i)===v)||bit(opts[j],b)));
         const pred=row.every((S,j)=>parityOptions(H,n,S)===(1<<bit(b,j))),act=exact2(F,n);if(pred)bijunctive++;
         if(pred!==act||H.some(x=>!D.includes(x))||F.some(x=>!H.includes(x)))bad.push({kind:"multi fiber",n,D,A,b,F,H,pred,act});
       }
     }
   }
   hardStats.push({n,domains,labelsCount,menuTests,fibers,nonempty,bijunctive});
 }
 // All cross-edge graphs on three colors of size two.
 const ce=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if((i>>1)!==(j>>1))ce.push([i,j]);
 let cliqueCases=0,cliqueYes=0;
 for(let g=0;g<1<<ce.length;g++){
   const edges=ce.filter((_,i)=>bit(g,i)),yes=Array.from({length:8},(_,m)=>[bit(m,0),2+bit(m,1),4+bit(m,2)]).some(L=>L.every((u,i)=>L.slice(i+1).every(v=>edges.some(e=>e[0]===u&&e[1]===v))));
   const feasible=all(6).some(x=>[0,1,2].every(i=>(!(bit(x,2*i)&&bit(x,2*i+1))&&((bit(x,2*i)+bit(x,2*i+1))%2===1)))&&ce.every(([u,v],i)=>bit(g,i)||!(bit(x,u)&&bit(x,v))));
   cliqueCases++;if(yes)cliqueYes++;if(yes!==feasible)bad.push({kind:"clique",g});
 }
 const rows=[15,51,63],F3=all(6).filter(x=>rows.every(m=>pop(x&m)%2===0)),each=rows.map(m=>exact2(all(6).filter(x=>pop(x&m)%2===0),6));
 const joint={rows,individual2CNF:each,joint2CNF:exact2(F3,6),jointCount:F3.length,allPairsEqual:F3.every(x=>[0,1,2].every(i=>bit(x,2*i)===bit(x,2*i+1)))};
 return {posetStats,hardStats,cliqueCases,cliqueYes,joint,bad};
}
console.log(JSON.stringify(run(),null,2));
