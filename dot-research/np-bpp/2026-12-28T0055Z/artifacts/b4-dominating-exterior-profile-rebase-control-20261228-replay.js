function run(){
 const bit=(x,i)=>(x>>i)&1,pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;},ids=n=>Array.from({length:n},(_,i)=>i),all=n=>Array.from({length:1<<n},(_,x)=>x);
 const pairs=n=>{let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a;},unary=(D,i)=>D.reduce((m,x)=>m|(1<<bit(x,i)),0),menu=(D,i,j)=>D.reduce((m,x)=>m|(1<<(2*bit(x,i)+bit(x,j))),0);
 function exact2(D,n){return all(n).filter(x=>ids(n).every(i=>bit(unary(D,i),bit(x,i)))&&pairs(n).every(([i,j])=>bit(menu(D,i,j),2*bit(x,i)+bit(x,j)))).length===D.length;}
 function labels(n,t){let A=[];for(let i=0;i<n;i++){A.push(t%4);t=Math.floor(t/4);}return A;}
 function syn(y,A){return A.reduce((z,a,i)=>z^(bit(y,i)?a:0),0);}
 function rank2(A){let P=[0,0],r=0;for(let a of A)for(let i=1;i>=0;i--)if(bit(a,i)){if(P[i])a^=P[i];else{P[i]=a;r++;break;}}return r;}
 function pins(n){const L=[[]];for(let i=0;i<n;i++)for(let b=0;b<2;b++)L.push([[i,b]]);for(let [i,j] of pairs(n))for(let a=0;a<2;a++)for(let b=0;b<2;b++)L.push([[i,a],[j,b]]);return L;}
 function crossingPool(n,m){let C=[];for(let i=0;i<n;i++)for(let j=0;j<m;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)C.push([i,a,j,b]);return C;}
 function Eof(ref,C){return C.reduce((m,[u,a,v,b])=>m|(bit(ref,u)===a?1<<u:0),0);}
 function minReference(D,n,C){
   const badBits=ids(n).map(u=>C.filter(e=>e[0]===u).reduce((s,e)=>s|(1<<e[1]),0));
   const M=ids(n).filter(i=>badBits[i]===3),pure=ids(n).filter(i=>badBits[i]===1||badBits[i]===2),want=i=>badBits[i]===1?1:0;
   const I=pure.filter(i=>!D.some(x=>bit(x,i)===want(i))),F=pure.filter(i=>!I.includes(i));
   const edges=[];for(let u=0;u<F.length;u++)for(let v=u+1;v<F.length;v++)if(!D.some(x=>bit(x,F[u])===want(F[u])&&bit(x,F[v])===want(F[v])) )edges.push([u,v]);
   let covers=all(F.length).filter(S=>edges.every(([i,j])=>bit(S,i)||bit(S,j))).sort((a,b)=>pop(a)-pop(b)||a-b),q=covers[0],ref=D.find(x=>F.every((i,j)=>bit(q,j)||bit(x,i)===want(i)));
   return {ref,pred:M.length+I.length+pop(q),actual:Math.min(...D.map(x=>pop(Eof(x,C)))),E:Eof(ref,C)};
 }
 function internal(D,n,ref){
   const Y=D.map(x=>x^ref),imp=ids(n).map(i=>ids(n).map(j=>i===j)),negative=[],forbid=ids(n).filter(i=>unary(Y,i)===1);
   for(const [i,j] of pairs(n)){const m=menu(Y,i,j);if(!bit(m,2))imp[i][j]=true;if(!bit(m,1))imp[j][i]=true;if(!bit(m,3))negative.push([i,j]);}
   for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(imp[i][k]&&imp[k][j])imp[i][j]=true;
   const SCC=[],cls=ids(n).map(()=>-1);
   for(let i=0;i<n;i++)if(cls[i]<0){let C=ids(n).filter(j=>imp[i][j]&&imp[j][i]);C.forEach(j=>cls[j]=SCC.length);SCC.push(C);}
   const up=SCC.map(C=>ids(n).reduce((z,j)=>z|(imp[C[0]][j]?1<<j:0),0));
   return {SCC,cls,up,forbid,negative,valid(y){return !forbid.some(i=>bit(y,i))&&!negative.some(([i,j])=>bit(y,i)&&bit(y,j))&&ids(n).every(i=>ids(n).every(j=>!bit(y,i)||!imp[i][j]||bit(y,j)));}};
 }
 function req(x,C){let P=0,N=0;for(const [u,a,v,b] of C)if(bit(x,u)===a){if(b)N|=1<<v;else P|=1<<v;}return {P,N};}
 function compatible(q,b){return (q.P&~b)===0&&(q.N&b)===0;}
 function bank(D,n,m,C,A,ref,E,Int,L){
   const J=ids(n).filter(i=>bit(E,i)),r=rank2(Int.SCC.map(C=>C.reduce((s,i)=>s^A[i],0))),gen=all(Int.SCC.length).filter(s=>pop(s)<=r).map(s=>Int.up.reduce((m,u,i)=>m|(bit(s,i)?u:0),0));
   const out=new Map();
   for(let e=0;e<1<<J.length;e++){
     let fixed=Array(n).fill(-1),ok=true;
     for(let [i,b] of L)fixed[i]=b^bit(ref,i);
     for(let j=0;j<J.length;j++){let i=J[j],b=bit(e,j);if(fixed[i]>=0&&fixed[i]!==b){ok=false;break;}fixed[i]=b;}
     if(!ok)continue;
     let K=0;for(let i=0;i<n;i++)if(fixed[i]===1)K|=Int.up[Int.cls[i]];
     for(let g of gen){let y=K|g;if(!Int.valid(y)||fixed.some((b,i)=>b>=0&&b!==bit(y,i)))continue;let x=y^ref,q=req(x,C);if(q.P&q.N)continue;
       out.set(y,{y,x,z:syn(y,A),q,c:pop(y)});
     }
   }return {r,out:[...out.values()]};
 }
 const bad=[],stats=[];
 for(const n of [1,2,3]){
   const m=n<=2?1:2,pool=crossingPool(n,m),Llist=pins(n),domains=all(1<<n).slice(1).map(S=>all(n).filter(x=>bit(S,x))).filter(D=>exact2(D,n)),labelList=n<=2?all(2*n).map(t=>labels(n,t)):[[0,0,0],[1,1,1],[1,2,3],[1,2,1],[0,1,2],[3,3,0],[1,0,1],[2,3,2]];
   const crosses=n<=2?all(pool.length).map(S=>pool.filter((_,i)=>bit(S,i))):[
     [],
     pool.filter(([u,a,v,b])=>v===u%2&&a===1&&b===u%2),
     pool.filter(([u,a,v,b])=>v===u%2&&a===0&&b===0),
     pool.filter(([u,a,v,b])=>v===0&&b===a),
     pool.filter(([u,a,v,b])=>a===1&&b===0),
     pool.filter((_,i)=>(i*7+3)%11<3),
     pool.filter((_,i)=>(i*5+1)%13<4),
     pool.filter(([u,a,v,b])=>a===(u%2)&&b===v)
   ];
   let references=0,cases=0,pinBanks=0,responseTests=0,dominanceTests=0,maxBank=0;
   for(const D of domains)for(const C of crosses){
     const refData=minReference(D,n,C);references++;if(refData.ref===undefined||refData.pred!==refData.actual||pop(refData.E)!==refData.actual)bad.push({kind:"reference",n,D,C,refData});
     const {ref,E}=refData,Int=internal(D,n,ref);
     for(const A of labelList){cases++;
       for(const L of Llist){
         const direct=D.filter(x=>L.every(([u,b])=>bit(x,u)===b)).map(x=>({x,y:x^ref,z:syn(x^ref,A),q:req(x,C),c:pop(x^ref)})),bk=bank(D,n,m,C,A,ref,E,Int,L);pinBanks++;maxBank=Math.max(maxBank,bk.out.length);
         const T1=Array(4*(1<<m)).fill(999),T2=T1.slice();
         for(const w of direct){if(w.q.P&w.q.N)continue;dominanceTests++;const found=bk.out.some(v=>v.z===w.z&&(v.y&~w.y)===0&&(v.y&E)===(w.y&E)&&(v.q.P&~w.q.P)===0&&(v.q.N&~w.q.N)===0);if(!found&&bad.length<20)bad.push({kind:"dominance",n,D,C,A,L,w,ref,E});
           for(let b of all(m))if(compatible(w.q,b))T1[4*b+w.z]=Math.min(T1[4*b+w.z],w.c);
         }
         for(const w of bk.out)for(let b of all(m))if(compatible(w.q,b))T2[4*b+w.z]=Math.min(T2[4*b+w.z],w.c);
         responseTests+=T1.length;if(T1.join()!==T2.join()&&bad.length<20)bad.push({kind:"response",n,D,C,A,L,T1,T2,ref,E});
       }
     }
   }
   stats.push({n,m,domains:domains.length,crosses:crosses.length,labels:labelList.length,references,cases,pinBanks,responseTests,dominanceTests,maxBank});
 }
 const identities=[];
 for(let m=1;m<=12;m++){
   let parity=[0,0],checks=0;
   for(let U of all(m))parity[pop(U)%2]++;
   for(let B of all(m)){let s=0,U=B;while(true){s|=1<<(pop(U)%2);if(U===0)break;U=(U-1)&B;}let pred=B?3:1;checks++;if(s!==pred)bad.push({kind:"identity",m,B});}
   identities.push({m,exactProfiles:1<<m,rank0Bank:1,rank1ExactBySyndrome:parity,rank1BankBySyndrome:[1,m],outsideChecks:checks});
 }
 return {stats,identities,badCount:bad.length,bad:bad.slice(0,10)};
}
console.log(JSON.stringify(run(),null,2));
