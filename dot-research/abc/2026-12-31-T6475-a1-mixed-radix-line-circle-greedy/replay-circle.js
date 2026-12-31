function main(){
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},cmp=(a,b)=>a<b?-1:a>b?1:0;
let stats={asserts:0,banks:0,sites:0,arcs:0,blocks:0,structuralArcs:0,queryRays:0,queryRows:0,neighborComparisons:0,strictTransitions:0,tiedStates:0,sinks:0,ascent:0,same:0,descent:0,fullArcTraps:0};
function ass(p,m){stats.asserts++;if(!p)throw Error(m)}
function build(n){
 let Q=[1],B=[];while(Q.at(-1)<n){let a=Q.at(-1),b=Math.max(2,Math.ceil(Math.sqrt(a)));B.push(b);Q.push(a*b)}
 let L=B.length,lev=Array.from({length:n},(_,i)=>i?Q.findLastIndex(q=>i%q===0):L),row=Array.from({length:n},()=>new Set),blocks=[];
 for(let j=0;j<L;j++){
   for(let a=0;a<n;a+=Q[j+1]){
     let b=Math.min(n,a+Q[j+1]),S=[];
     for(let v=a;v<b;v+=Q[j])S.push(v%n);S.push(b%n);S=[...new Set(S)];
     stats.blocks++;blocks.push({j,a,b,S});
     for(let u of S)for(let v of S)if(u!==v)row[u].add(v)
   }
 }
 row=row.map(r=>[...r].sort((a,b)=>a-b));
 for(let i=0;i<n;i++){
   if(n>1)ass(row[i].includes((i+1)%n)&&row[i].includes((i+n-1)%n),"cyclic adjacency absent");
   for(let v of row[i]){
     stats.structuralArcs++;ass(row[v].includes(i),"not symmetric");
     let j=lev[v],k=lev[i];if(j>k)continue;
     if(j===k){
       for(let w of row[v])if(lev[w]>=k)ass(w===i||row[i].includes(w),"same-level escape")
     }else{
       let f=Q[j+1],a=Math.floor(v/f)*f,b=Math.min(n,a+f);
       ass(i===a%n||i===b%n,"down source no endpoint");
       for(let z=a;z<b;z+=Q[j])if(z!==i&&z!==v)ass(row[i].includes(z),"not full fine grid");
       ass(b%n===i||b%n===v||row[i].includes(b%n),"other endpoint missing");
       for(let z=a+1;z<b;z++)for(let w of row[z]){
         stats.fullArcTraps++;ass((w>=a&&w<=b)||(b===n&&w===0),"leaving closed circular block")
       }
       for(let w of row[v])if(lev[w]>=j)ass(w===i||row[i].includes(w),"downward new high neighbor")
     }
   }
 }
 let arcs=row.reduce((s,r)=>s+r.length,0);ass(arcs<=4*n*B.reduce((s,b,j)=>s+b/Q[j],0)+1e-8,"storage bound");
 return{Q,B,L,lev,row,arcs}
}
let seed=3984893,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
function stock(n,type){
 let T=[];
 if(type==="arc"){
   for(let j=0;j<n-1;j++)T.push([BigInt(j),BigInt(2*n)])
 }else if(type==="powers"){
   for(let j=0;j<n-1;j++)T.push([2n**BigInt(j),1n])
 }else if(type==="regularish"){
   for(let j=0;j<n-1;j++)T.push([BigInt(2*j-n+2),BigInt(Math.max(1,Math.floor(n/5)))])
 }else{
   let x=-100n;for(let j=0;j<n-1;j++){x+=BigInt(rand()%13+1);T.push([x,BigInt(11)])}
 }
 let P=[[-1n,0n,1n],...T.map(([a,b])=>[b*b-a*a,2n*a*b,a*a+b*b])];
 for(let p of P)ass(p[0]*p[0]+p[1]*p[1]===p[2]*p[2],"nonunit");
 return P
}
function ray(a,b){let g=gcd(a,b);return [a/g,b/g]}
function queryList(P,large){
 let S=new Map;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
   if(large&&(i*119+j)%71!==0)continue;
   const u=P[i],v=P[j],x=u[0]*v[2]-v[0]*u[2],y=u[1]*v[2]-v[1]*u[2];ass(!!(x||y),"duplicate circle sites");
   for(let sign of [1n,-1n]){let q=ray(sign*y,-sign*x);S.set(q.join(","),q)}
 }
 if(large){let V=[...S.values()];S.clear();for(let k=0;k<Math.min(V.length,140);k++){let q=V[rand()%V.length];S.set(q.join(","),q);let z=[-q[0],-q[1]];S.set(z.join(","),z)}}
 let half=q=>q[1]>0n||(q[1]===0n&&q[0]>=0n)?0:1;
 let C=[...S.values()].sort((a,b)=>half(a)-half(b)||-cmp(a[0]*b[1]-a[1]*b[0],0n)),Q=[[0n,0n]];
 for(let i=0;i<C.length;i++){
   let a=C[i],b=C[(i+1)%C.length],cr=a[0]*b[1]-a[1]*b[0];Q.push(a);
   // Antipodal banks ensure all gaps at most pi.
   ass(cr>=0n,"query sector exceeds pi");
   let q=(cr===0n)?[-a[1],a[0]]:[a[0]+b[0],a[1]+b[1]];
   ass(a[0]*q[1]-a[1]*q[0]>0n&&q[0]*b[1]-q[1]*b[0]>0n,"not interior sector");Q.push(q)
 }
 return Q
}
function check(n,type,large=false){
 let {Q,B,L,lev,row,arcs}=build(n),P=stock(n,type),Qc=queryList(P,large),maxH=0,deep=null,localTies=0,localSinks=0;
 for(let q of Qc){
   stats.queryRays++;let N=P.map(p=>q[0]*p[0]+q[1]*p[1]),c=(i,j)=>cmp(N[i]*P[j][2],N[j]*P[i][2]),order=Array.from({length:n},(_,i)=>i).sort((i,j)=>-c(i,j)),H=new Int32Array(n),succ=Array.from({length:n},()=>[]);
   for(let i of order){stats.queryRows++;let best=i,J=[];
     for(let v of row[i]){stats.neighborComparisons++;let z=c(v,best);if(z>0){best=v;J=[v]}else if(z===0&&c(best,i)>0)J.push(v)}
     succ[i]=J;
     if(!J.length){stats.sinks++;localSinks++;ass(c(i,order[0])===0,"wrong circle sink");continue}
     if(J.length>1){stats.tiedStates++;localTies++}
     let h=0;for(let v of J){stats.strictTransitions++;ass(c(v,i)>0,"not closer");
        let a=lev[i],b=lev[v];if(b>a)stats.ascent++;else{if(b===a)stats.same++;else stats.descent++;for(let w of succ[v])ass(lev[w]<b,"level phase failed")}
        h=Math.max(h,H[v]+1)
     }
     H[i]=h;ass(h<=2*L+1,"too many hops");if(h>maxH){maxH=h;deep={start:i,q:q.map(String),path:[i]};let z=i;while(succ[z].length){z=succ[z].reduce((a,b)=>H[a]>=H[b]?a:b);deep.path.push(z)}}
   }
 }
 stats.banks++;stats.sites+=n;stats.arcs+=arcs;return {n,type,large,Q,B,arcs,maxDegree:Math.max(...row.map(r=>r.length)),queries:Qc.length,maxH,hopBound:2*L+1,localTies,localSinks,deep}
}
let banks=[];
for(let [n,t] of [[2,"arc"],[3,"regularish"],[7,"mixed"],[8,"powers"],[9,"arc"],[24,"regularish"],[25,"mixed"],[31,"powers"],[64,"arc"],[65,"mixed"]])banks.push(check(n,t));
for(let [n,t] of [[257,"regularish"],[1000,"mixed"],[4097,"regularish"]])banks.push(check(n,t,true));
return {stats,banks}
}
console.log(JSON.stringify(main(),null,2));