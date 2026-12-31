function main(){
const cmp=(a,b)=>a<b?-1:a>b?1:0,abs=a=>a<0n?-a:a,ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)};
let stats={asserts:0,banks:0,sites:0,uniqueDistanceControls:0,exactDistancePairs:0,insertControls:0,oldIntervals:0,insertVanished:0,uniformDeleteControls:0,deleteVanishedTotal:0,deleteLowerBoundChecks:0,stageCount:0,actualGreedyChecks:0,nearestAdjChecks:0};
function stock(m){
 // Base coordinates in decimeters. The exact common integer scale
 // keeps every signed binary perturbation much smaller than one unit.
 let D=1n<<BigInt(m+12),base=[...Array.from({length:m},(_,i)=>10*i),-10000*m,-10000*m+6,11],P=base.map((x,i)=>BigInt(x)*D+(1n<<BigInt(i)));
 return{P,D,a:P[m+1]-P[m],b:P[m+2]-P[1]}
}
function evolve(P,labels,limit){
 let N=labels.slice(),W=new Map(N.map(i=>[i,1])),T0=0n,drop=new Map,parents=new Map,events=[];
 for(let t=0;t<limit&&N.length>1;t++){
  let X=N.slice().sort((i,j)=>cmp(P[i],P[j])),M=new Map(X.map((i,j)=>[i,j])),a=null;
  for(let j=1;j<X.length;j++){let L=P[X[j]]-P[X[j-1]];if(a===null||L<a)a=L;stats.nearestAdjChecks++}
  let T=2n*T0>a?2n*T0:a,S=new Set,mp=new Map;
  for(let i of N.slice().sort((i,j)=>W.get(j)-W.get(i)||i-j)){
   let k=M.get(i),p=null;
   function consider(j){if(S.has(j)&&(p===null||W.get(j)>W.get(p)||(W.get(j)===W.get(p)&&j<p)))p=j}
   for(let j=k-1;j>=0&&P[i]-P[X[j]]<=T;j--)consider(X[j]);
   for(let j=k+1;j<X.length&&P[X[j]]-P[i]<=T;j++)consider(X[j]);
   if(p===null){S.add(i);mp.set(i,i)}else{ass(W.get(p)>=W.get(i)&&S.has(p)&&abs(P[i]-P[p])<=T,"illegal exact parent");mp.set(i,p);drop.set(i,T);parents.set(i,p)}
   stats.actualGreedyChecks++
  }
  let W1=new Map;for(let i of N){let j=mp.get(i);W1.set(j,(W1.get(j)||0)+W.get(i))}
  ass([...W1.values()].reduce((a,b)=>a+b,0)===labels.length,"mass lost");
  N=[...S].sort((a,b)=>a-b);W=W1;T0=T;events.push({T,N,W});stats.stageCount++
 }
 return{events,drop,parents}
}
function sameStages(z,Ts){ass(z.events.length===Ts.length&&z.events.every((e,i)=>e.T===Ts[i]),"wrong event radius")}
function existsBefore(P,a,b,M,T){return abs(P[a]-P[b])<M*T}
function bank(m,A,allDelete,unique){
 let {P,D,a,b}=stock(m),M=2n*BigInt(A)+4n,L=2*Math.ceil(3*Number(M)/4),all=Array.from({length:m+2},(_,i)=>i);
 ass(2n*b<a&&5n*D<a&&a<7n*D,"trigger hierarchy");
 ass(L%2===0&&m>L,"bad span");
 // Finite exact control: actual all-pair distances distinct when requested.
 if(unique){let S=new Set;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let x=String(abs(P[i]-P[j]));ass(!S.has(x),"real distance tie");S.add(x);stats.exactDistancePairs++}stats.uniqueDistanceControls++}
 let old=evolve(P,all,3),add=evolve(P,all.concat(m+2),4);
 sameStages(old,[a,2n*a,4n*a]);sameStages(add,[b,a,2n*a,4n*a]);
 ass(old.events[0].W.get(m)===2&&add.events[0].W.get(1)===2&&add.events[1].W.get(m)===2,"wrong trigger mass");
 for(let i=0;i<m;i++){ass(old.events[1].N.includes(i)===(i%2===0),"old parity");ass(add.events[2].N.includes(i)===(i%2===1),"new parity")}
 let pairs=[];for(let i=0;i+L<m;i+=2){let j=i+L,dist=abs(P[i]-P[j]);ass(2n*M*a<dist&&dist<4n*M*a,"pair lower interval not in strict window");
   ass((old.drop.get(i)??4n*a)>=4n*a&&(old.drop.get(j)??4n*a)>=4n*a,"old endpoint dropped early");
   ass(add.drop.get(i)===2n*a&&add.drop.get(j)===2n*a,"insert old endpoint not dropped");
   ass(existsBefore(P,i,j,M,4n*a)&&!existsBefore(P,i,j,M,2n*a),"physical interval not vanished");
   pairs.push([i,j]);stats.oldIntervals++;stats.insertVanished++
 }
 let ds=0,lower=0,min=null,max=0,used=0,deleteChoices=allDelete?Array.from({length:m},(_,i)=>i):[0,1,2,3,4,Math.floor(m/4),Math.floor(m/2),m-3,m-2,m-1];
 for(let q of deleteChoices){
  // For a deleted chain station, even the exact closest-pair event times
  // remain unchanged because the far trigger survives.
  let z=evolve(P,all.filter(x=>x!==q),2);sameStages(z,[a,2n*a]);let W=z.events[1].N,live=new Set(W),c=0,expected=0;
  for(let [i,j] of pairs){
   if(i===q||j===q)continue; // only pairs of surviving stations
   if(i>q&&q%2===0)expected++;
   if(z.drop.get(i)===2n*a||z.drop.get(j)===2n*a){ass(!existsBefore(P,i,j,M,2n*a),"delete did not destroy interval");c++}
  }
  // At least the promised suffix pairs vanish. Other pairs straddling
  // the deleted station can also vanish, so equality isn't assumed.
  ass(c>=expected,"missing deletion suffix");
  if(q%2===0&&q<Math.floor(m/2)&&m>=4*L+16){ass(expected>=Math.floor(m/8),"uniform deletion linear floor");stats.deleteLowerBoundChecks++}
  for(let i=0;i<m;i++)if(i!==q){let keep=i<q?i%2===0:(i-q)%2===1;ass(live.has(i)===keep,"deletion parity mismatch")}
  ds+=c;lower+=expected;used++;min=min===null?c:Math.min(min,c);max=Math.max(max,c);
  stats.uniformDeleteControls++;stats.deleteVanishedTotal+=c
 }
 stats.insertControls++;stats.banks++;stats.sites+=P.length;
 return{m,A,M:String(M),L,anchorT:String(a),smallT:String(b),oldIntervals:pairs.length,insertVanished:pairs.length,deletePopulation:used,allDelete,deleteVanishedTotal:ds,deleteSuffixLowerTotal:lower,deleteMean:ds/used,min,max}
}
let banks=[bank(360,86,false,true),bank(650,128,false,false),bank(1136,86,true,false),bank(2200,128,false,false)];
return{stats,banks}
}
console.log(JSON.stringify(main(),null,2));