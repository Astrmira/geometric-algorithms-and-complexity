
const bit=(x,i)=>(x>>i)&1,pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function* comb(L,k,i=0,A=[]){if(k===0){yield A;return}for(let j=i;j<=L.length-k;j++)yield*comb(L,k-1,j+1,[...A,L[j]])}
function test(t){
 let U=Array.from({length:1<<t},(_,i)=>i),pairs=[...comb(Array.from({length:t},(_,i)=>i),2)].map(J=>(1<<J[0])|(1<<J[1])),triples=[...comb(Array.from({length:t},(_,i)=>i),3)].map(J=>J.reduce((s,i)=>s|1<<i,0)),out={t,graphs:0,families:0,closed:0,physicalPossible:0,max:0,tight:[],edgeHist:{}};
 for(let a=0;a<1<<pairs.length;a++){
  let E=pairs.filter((e,j)=>bit(a,j)),ind=U.filter(u=>!E.some(e=>(e&u)===e)),indSet=new Set(ind),rest=ind.slice(1),count=0,best=0;out.graphs++;
  for(let M=0;M<1<<rest.length;M++){
   out.families++;let F=[0,...rest.filter((_,i)=>bit(M,i))],S=new Set(F),closed=true;
   for(let i=0;i<F.length&&closed;i++)for(let j=i+1;j<F.length;j++){let v=F[i]|F[j];if(indSet.has(v)&&(!S.has(v)||!S.has(F[i]&F[j]))){closed=false;break;}}
   if(!closed)continue;out.closed++;
   if(triples.some(T=>new Set(F.map(u=>u&T)).size===8))continue;
   count++;out.physicalPossible++;best=Math.max(best,F.length);out.max=Math.max(out.max,F.length);if(F.length===Math.floor((t+2)**2/4)&&out.tight.length<8)out.tight.push({E,F})
  }
  let k=E.length,Y=out.edgeHist[k]??{graphs:0,families:0,max:0};Y.graphs++;Y.families+=count;Y.max=Math.max(Y.max,best);out.edgeHist[k]=Y;
 }
 return out;
}

console.log(JSON.stringify([2,3,4].map(test),null,2));
