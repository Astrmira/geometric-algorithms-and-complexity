function main(){
const abs=a=>a<0n?-a:a,cmp=(a,b)=>a<b?-1:a>b?1:0;
let stats={asserts:0,banks:0,sites:0,arcs:0,rows:0,structuralEdges:0,queryCells:0,queryRows:0,neighborComparisons:0,strictTransitions:0,tiedStates:0,sinkStates:0,ascent:0,same:0,descent:0,trappingChecks:0,largeBanks:0};
function ass(p,m){stats.asserts++;if(!p)throw Error(m)}
function build(n){
 let Q=[1],B=[];while(Q.at(-1)<=n){let a=Q.at(-1),b=Math.max(2,Math.ceil(Math.sqrt(a)));B.push(b);Q.push(a*b)}
 let levels=Q.slice(0,-1),lev=Array.from({length:n+1},(_,i)=>i?levels.findLastIndex(q=>i%q===0):-1),row=Array.from({length:n+1},()=>[]);
 for(let i=1;i<=n;i++){
   let S=new Set;
   for(let j=0;j<=lev[i];j++){
     let q=Q[j],f=Q[j+1],a=Math.floor(i/f)*f,b=a+f;if(i%f===0)a-=f;
     for(let k=Math.max(q,a);k<=Math.min(n,b);k+=q)if(k!==i)S.add(k)
   }
   row[i]=[...S].sort((a,b)=>a-b);stats.rows++
 }
 let arcs=row.reduce((z,r)=>z+r.length,0);
 for(let i=1;i<=n;i++){
   if(i>1)ass(row[i].includes(i-1),"missing pred");if(i<n)ass(row[i].includes(i+1),"missing succ");
   for(let v of row[i]){
     stats.structuralEdges++;ass(row[v].includes(i),"not symmetric");
     let j=lev[v],k=lev[i];
     if(j>k)continue;
     if(j===k){
       let f=Q[k+1],a=Math.floor(i/f)*f;ass(v>a&&v<a+f,"same-level escaped block");
       for(let z of row[v])if(lev[z]>=k)ass(z===i||row[i].includes(z),"same-level new high neighbor");
     }else{
       let f=Q[j+1],a=Math.floor(v/f)*f;
       ass(i===a||i===a+f,"downward source not boundary");
       for(let z of row[v])if(lev[z]>=j)ass(z===i||row[i].includes(z),"downward new high neighbor");
       for(let z=a+Q[j];z<a+f&&z<=n;z+=Q[j])if(z>=1)ass(z===v||row[i].includes(z),"missing entire child level");
       // Physical confinement of every interior original rank, not just candidate-grid points.
       for(let z=Math.max(1,a+1);z<Math.min(n+1,a+f);z++)for(let w of row[z]){stats.trappingChecks++;ass(w>=a&&w<=a+f,"edge escapes selected dyadic block")}
     }
   }
 }
 let raw=2*n*B.reduce((s,b,j)=>s+b/Q[j],0);ass(arcs<=raw+1e-8,"edge counting bound");
 return {Q,B,lev,row,arcs}
}
let rng=139748581,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng};
function stock(n,type){
 if(type==="uniform")return Array.from({length:n},(_,i)=>BigInt(i));
 if(type==="powers")return Array.from({length:n},(_,i)=>2n**BigInt(i));
 if(type==="mirrorPowers")return Array.from({length:n},(_,i)=>-(2n**BigInt(n-1-i)));
 let X=[0n];for(let i=1;i<n;i++){let r=rand(),gap=(r%7===0)?2n**BigInt(r%80):BigInt(r%509+1);X.push(X.at(-1)+gap)}
 if(type==="mixed")return X.map(x=>x-X[Math.floor(n/2)]);
 if(type==="clusters")return X.map((x,i)=>BigInt(Math.floor(i/5))*1000000000000n+BigInt(i%5));
 return X
}
function check(n,type,large=false){
 let {Q,B,lev,row,arcs}=build(n),X=stock(n,type),xx=X.map(x=>4n*x),S=new Set,Qc=[];
 if(!large){
   for(let i=0;i<n;i++)for(let j=i;j<n;j++)S.add(String(2n*(X[i]+X[j])));
   let C=[...S].map(BigInt).sort(cmp);
   Qc=[C[0]-1n];for(let i=0;i<C.length;i++){Qc.push(C[i]);if(i+1<C.length)Qc.push((C[i]+C[i+1])/2n)}Qc.push(C.at(-1)+1n)
 }else{
   for(let i=0;i<80;i++){let j=rand()%n,k=rand()%n;S.add(String(xx[j]));S.add(String(2n*(X[j]+X[k])));S.add(String((3n*xx[j]+xx[k])/4n))}
   Qc=[...S].map(BigInt);Qc.push(xx[0]-1000000000n,xx.at(-1)+1000000000n);stats.largeBanks++
 }
 let maxH=0,localTransitions=0,localTies=0,localSink=0,levels=Q.length-1,maxLevel=levels-1,deep=null;
 for(let q of Qc){
   stats.queryCells++;
   let D=[null,...xx.map(x=>abs(x-q))],order=Array.from({length:n},(_,i)=>i+1).sort((i,j)=>cmp(D[i],D[j])),min=D[order[0]],H=new Int32Array(n+1),succ=Array.from({length:n+1},()=>[]);
   for(let i of order){
     stats.queryRows++;let best=D[i],J=[];
     for(let v of row[i]){stats.neighborComparisons++;if(D[v]<best){best=D[v];J=[v]}else if(D[v]===best&&best<D[i])J.push(v)}
     succ[i]=J;
     if(!J.length){stats.sinkStates++;localSink++;ass(D[i]===min,"nonexact sink");continue}
     if(J.length>1){stats.tiedStates++;localTies++}
     let h=0;for(let v of J){
       stats.strictTransitions++;localTransitions++;ass(D[v]<D[i],"nondecreasing step");let j=lev[v],k=lev[i];
       if(j>k)stats.ascent++;else{if(j===k)stats.same++;else stats.descent++;
         for(let w of succ[v])ass(lev[w]<j,"nondecrease after first same/down transition")
       }
       h=Math.max(h,H[v]+1)
     }
     H[i]=h;ass(h<=2*maxLevel+1,"hop bound");
     if(h>maxH){maxH=h;deep={start:i,q:String(q),queryScale:4,path:[i]};let z=i;while(succ[z].length){z=succ[z].reduce((a,b)=>H[a]>=H[b]?a:b);deep.path.push(z)}}
   }
 }
 stats.banks++;stats.sites+=n;stats.arcs+=arcs;
 return {n,type,large,Q,B,arcs,maxDegree:Math.max(...row.map(r=>r.length)),queries:Qc.length,maxH,hopBound:2*maxLevel+1,localTransitions,localTies,localSink,deep}
}
let banks=[];
for(let [n,t] of [[2,"uniform"],[3,"powers"],[7,"mixed"],[8,"uniform"],[9,"clusters"],[24,"mirrorPowers"],[25,"uniform"],[26,"mixed"],[31,"powers"],[63,"clusters"],[64,"mixed"],[65,"uniform"],[127,"mixed"]])banks.push(check(n,t));
for(let [n,t] of [[257,"mixed"],[1000,"clusters"],[3125,"mixed"],[4097,"uniform"]])banks.push(check(n,t,true));
return {stats,banks}
}
console.log(JSON.stringify(main(),null,2));