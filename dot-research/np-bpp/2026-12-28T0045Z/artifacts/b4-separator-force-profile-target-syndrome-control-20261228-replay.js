function run(){
 const bit=(x,i)=>(x>>i)&1,pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
 const B=i=>1n<<BigInt(i), bbit=(x,i)=>(x&B(i))!==0n;
 const ids=n=>Array.from({length:n},(_,i)=>i), all=n=>Array.from({length:1<<n},(_,i)=>i);
 const pairs=V=>{let a=[];for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)a.push([V[i],V[j]]);return a;};
 const unary=(D,i)=>D.reduce((m,x)=>m|(1<<bit(x,i)),0),menu=(D,i,j)=>D.reduce((m,x)=>m|(1<<(2*bit(x,i)+bit(x,j))),0);
 function exact2(D,n){return all(n).filter(x=>ids(n).every(i=>(unary(D,i)>>bit(x,i))&1)&&pairs(ids(n)).every(([i,j])=>(menu(D,i,j)>>(2*bit(x,i)+bit(x,j)))&1)).length===D.length;}
 const syndrome=(x,A)=>A.reduce((s,a,i)=>s^(bbit(x,i)?a:0n),0n);
 function basis(A){const p=[];for(let v of A){while(v!==0n){let k=v.toString(2).length-1;if(p[k]!==undefined)v^=p[k];else{p[k]=v;break;}}}return p;}
 function contains(p,v){while(v!==0n){let k=v.toString(2).length-1;if(p[k]===undefined)return false;v^=p[k];}return true;}
 const rank=p=>p.filter(x=>x!==undefined).length;
 function tree(V){if(!V.length)return null;if(V.length===1)return {v:V[0],mask:B(V[0])};let k=Math.floor(V.length/2),L=tree(V.slice(0,k)),R=tree(V.slice(k));return {L,R,mask:L.mask|R.mask};}
 function pairTree(m){function go(a,b){if(a+1===b)return tree([2*a,2*a+1]);let k=(a+b)>>1,L=go(a,k),R=go(k,b);return {L,R,mask:L.mask|R.mask};}return go(0,m);}
 function restrict(T,F){if(!T)return null;if(T.v!==undefined)return bbit(F,T.v)?T:null;let L=restrict(T.L,F),R=restrict(T.R,F);return !L?R:!R?L:{L,R,mask:L.mask|R.mask};}
 function prepare(T,A,V){
   let total=rank(basis(A.filter((_,i)=>bbit(V,i)))),maxLambda=0;
   function go(t){if(!t)return null;let out=V&~t.mask,bo=basis(A.filter((_,i)=>bbit(out,i))),bi=basis(A.filter((_,i)=>bbit(t.mask,i))),lam=rank(bo)+rank(bi)-total;maxLambda=Math.max(maxLambda,lam);return t.v!==undefined?{v:t.v,mask:t.mask,out,bo,lam}:{mask:t.mask,out,bo,lam,L:go(t.L),R:go(t.R)};}
   return {T:go(T),maxLambda,total};
 }
 function solve(pre,A,Rq,b){
   if(!pre.T)return {ok:b===0n,rep:0n,maxStates:0,maxProfiles:0,states:0,bad:0};
   let maxStates=0,maxProfiles=0,states=0,bad=0;
   function go(t){
     let S=new Map();
     function put(p,m,z,u){if(!contains(t.bo,b^z))return;let k=p+","+m+","+z;if(!S.has(k))S.set(k,{p,m,z,u});}
     if(t.v!==undefined){for(let v=0;v<2;v++)if(bit(Rq.U[t.v],v))put(Rq.P[t.v][v]&t.out,Rq.M[t.v][v]&t.out,v?A[t.v]:0n,v?B(t.v):0n);}
     else{
       let L=go(t.L),R=go(t.R);
       for(const a of L)for(const c of R){
         let f=(a.p&t.R.mask&~c.u)===0n&&(a.m&c.u)===0n, g=(c.p&t.L.mask&~a.u)===0n&&(c.m&a.u)===0n;
         if(f!==g)bad++;
         if(f)put((a.p|c.p)&t.out,(a.m|c.m)&t.out,a.z^c.z,a.u|c.u);
       }
     }
     const vals=[...S.values()],pcount=new Set(vals.map(x=>x.p+","+x.m)).size;
     maxStates=Math.max(maxStates,vals.length);maxProfiles=Math.max(maxProfiles,pcount);states+=vals.length;
     return vals;
   }
   const F=go(pre.T);return {ok:F.length>0,rep:F.length?F[0].u:0n,maxStates,maxProfiles,states,bad};
 }
 function posRq(M,n){return {U:ids(n).map(()=>3),P:ids(n).map(i=>[0n,ids(n).reduce((s,j)=>s|(i!==j&&M[i][j]?B(j):0n),0n)]),M:ids(n).map(i=>[ids(n).reduce((s,j)=>s|(i!==j&&M[j][i]?B(j):0n),0n),0n])};}
 function hardRq(D,n){
   const R={U:ids(n).map(i=>unary(D,i)),P:ids(n).map(()=>[0n,0n]),M:ids(n).map(()=>[0n,0n])};
   for(let [i,j] of pairs(ids(n)))for(let a=0;a<2;a++)for(let b=0;b<2;b++)if(!bit(menu(D,i,j),2*a+b)){
     (b?R.M:R.P)[i][a]|=B(j);(a?R.M:R.P)[j][b]|=B(i);
   }return R;
 }
 const labels=(n,t)=>ids(n).map(()=>{let x=BigInt(t%4);t=Math.floor(t/4);return x;});
 function assumptions(n){let L=[[]];for(let i=0;i<n;i++)for(let b=0;b<2;b++)L.push([[i,b]]);for(let [i,j] of pairs(ids(n)))for(let a=0;a<2;a++)for(let b=0;b<2;b++)L.push([[i,a],[j,b]]);return L;}
 function pinInfo(M,n,L){let I=0n,O=0n;for(let [v,b] of L)for(let j=0;j<n;j++){if(b&&M[v][j])I|=B(j);if(!b&&M[j][v])O|=B(j);}return {ok:(I&O)===0n,I,F:((1n<<BigInt(n))-1n)&~(I|O)};}
 const posetStats=[],bad=[];
 for(let n=1;n<=4;n++){
   let posets=0,targets=0,pinTargets=0,repChecks=0,compatBad=0,maxStates=0,maxLambda=0;
   const P=pairs(ids(n)),T=tree(ids(n)),V=T.mask;
   for(let t=0;t<3**P.length;t++){
     let q=t,M=ids(n).map(i=>ids(n).map(j=>i===j));for(let [i,j] of P){let h=q%3;q=Math.floor(q/3);if(h===1)M[i][j]=true;if(h===2)M[j][i]=true;}
     if(!ids(n).every(i=>ids(n).every(j=>ids(n).every(k=>!(M[i][j]&&M[j][k])||M[i][k]))))continue;
     posets++;const Rq=posRq(M,n),D=all(n).filter(x=>ids(n).every(i=>ids(n).every(j=>!M[i][j]||!bit(x,i)||bit(x,j)))).map(BigInt),Dset=new Set(D);
     const pinData=assumptions(n).map(L=>{const p=pinInfo(M,n,L),F=D.filter(x=>L.every(([i,b])=>bbit(x,i)===!!b));if(p.ok!==(F.length>0))bad.push({kind:"bad pin",n});return {p,F,T:restrict(T,p.F)};});
     for(let a=0;a<4**n;a++){
       const A=labels(n,a),prep=prepare(T,A,V);maxLambda=Math.max(maxLambda,prep.maxLambda);const synd=new Set(D.map(x=>syndrome(x,A)));
       for(let b of [0n,1n,2n,3n]){const s=solve(prep,A,Rq,b);targets++;compatBad+=s.bad;maxStates=Math.max(maxStates,s.maxStates);if(s.ok!==synd.has(b))bad.push({kind:"poset",n,t,a,b:String(b)});if(s.ok){repChecks++;if(!Dset.has(s.rep)||syndrome(s.rep,A)!==b)bad.push({kind:"poset rep",n,t,a});}}
       if(n<=3||(n===4&&a===165)){ // one fixed label scheme at n4: base4 digits [1,1,2,2]
         for(const {p,F,T:RT} of pinData)if(p.ok){const pr=prepare(RT,A,p.F);if(pr.maxLambda>prep.maxLambda)bad.push({kind:"lambda heredity",n,t,a});let offset=syndrome(p.I,A),sy=new Set(F.map(x=>syndrome(x,A))),FS=new Set(F);
           for(let b of [0n,1n,2n,3n]){let s=solve(pr,A,Rq,b^offset);pinTargets++;compatBad+=s.bad;if(s.ok!==sy.has(b))bad.push({kind:"pin",n,t,a,b:String(b)});if(s.ok&&!FS.has(s.rep|p.I))bad.push({kind:"pin rep",n,t,a});}
         }
       }
     }
   }
   posetStats.push({n,posets,targets,pinTargets,repChecks,compatBad,maxStates,maxLambda});
 }
 const hardStats=[];
 for(let n=1;n<=3;n++){
   let domains=0,targets=0,repChecks=0,compatBad=0;
   const T=tree(ids(n)),V=T.mask;
   for(let m=1;m<1<<(1<<n);m++){const D=all(n).filter(x=>bit(m,x));if(!exact2(D,n))continue;domains++;const Rq=hardRq(D,n),DB=D.map(BigInt),DS=new Set(DB);
     for(let a=0;a<4**n;a++){const A=labels(n,a),pre=prepare(T,A,V),syn=new Set(DB.map(x=>syndrome(x,A)));for(let b of [0n,1n,2n,3n]){const s=solve(pre,A,Rq,b);targets++;compatBad+=s.bad;if(s.ok!==syn.has(b))bad.push({kind:"hard",n,m,a,b:String(b)});if(s.ok){repChecks++;if(!DS.has(s.rep)||syndrome(s.rep,A)!==b)bad.push({kind:"hard rep",n,m,a});}}}
   }hardStats.push({n,domains,targets,repChecks,compatBad});
 }
 const pathStats=[];
 for(let m of [1,2,3,4,5,6,128]){
   const n=2*m,A=ids(n).map(i=>B(i>>1)),M=ids(n).map(i=>ids(n).map(j=>i===j||(i%2===0&&Math.abs(i-j)===1))),Rq=posRq(M,n),T=pairTree(m),pre=prepare(T,A,T.mask);
   let ts=m<=6?all(m).map(BigInt):[ids(m).reduce((s,i)=>s|(i%3===1?B(i):0n),0n)],maxStates=0,maxProfiles=0,states=0,feasible=0;
   const D=m<=6?all(n).filter(x=>ids(n).every(i=>ids(n).every(j=>!M[i][j]||!bit(x,i)||bit(x,j)))).map(BigInt):null;
   const syn=D?new Set(D.map(x=>syndrome(x,A))):null;
   for(let b of ts){const s=solve(pre,A,Rq,b);if(s.ok)feasible++;if(s.bad)bad.push({kind:"path comp",m});if(syn&&s.ok!==syn.has(b))bad.push({kind:"path",m,b:String(b)});if(!s.ok||syndrome(s.rep,A)!==b||!ids(n).every(i=>ids(n).every(j=>!M[i][j]||!bbit(s.rep,i)||bbit(s.rep,j))))bad.push({kind:"path rep",m});
     maxStates=Math.max(maxStates,s.maxStates);maxProfiles=Math.max(maxProfiles,s.maxProfiles);states=Math.max(states,s.states);
   }
   pathStats.push({m,n,totalRank:pre.total,maxLambda:pre.maxLambda,targets:ts.length,feasible,maxStates,maxProfiles,maxStoredTotal:states});
 }
 const n=16,m=8,A=ids(n).map(i=>B(i%m)),T=tree(ids(n)),pre=prepare(T,A,T.mask),Rq={U:ids(n).map(()=>3),P:ids(n).map(()=>[0n,0n]),M:ids(n).map(()=>[0n,0n])},s=solve(pre,A,Rq,0n);
 const badCut={n,rank:pre.total,lambda:pre.maxLambda,maxStates:s.maxStates,maxProfiles:s.maxProfiles,ok:s.ok};
 return {posetStats,hardStats,pathStats,badCut,badCount:bad.length,bad:bad.slice(0,10)};
}
console.log(JSON.stringify(run(),null,2));
