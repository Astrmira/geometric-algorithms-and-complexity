/* Arbitrary product of monotone chains: cost-two anchor structure and slab compression. */
const ck=(x,m)=>{if(!x)throw Error(m)},pc=x=>{let c=0;while(x){x&=x-1;c++}return c};
function twoPatterns(r){let P=[];for(let a=0;a<r;a++)for(let b=a+1;b<r;b++)for(let s=0;s<2;s++)for(let q=0;q<2;q++)P.push({mask:(1<<a)|(1<<b),sign:(s<<a)|(q<<b)});return P}
function incompatible(p,q){return !!((p.sign^q.sign)&p.mask&q.mask)}
let anchorControls=[];
for(let r=2;r<=12;r++){
 let P=twoPatterns(r),families=0,max=0,type={single:0,twoStar:0,triangle:0},nodes=0;
 function dfs(start,F){
  nodes++;max=Math.max(max,F.length);ck(F.length<=4,'five cost-two disjoint words');
  if(F.length){families++;let supports=[...new Set(F.map(p=>p.mask))];ck(supports.every((x,i)=>supports.every((y,j)=>i===j||!!(x&y))),'pairwise intersecting supports');
   if(supports.length===1)type.single++;
   else if(supports.length===2){ck(F.length<=4,'two-arm star cap');type.twoStar++}
   else {ck(supports.length===3&&pc(supports.reduce((x,y)=>x|y))===3&&F.length===3,'triangle cap');type.triangle++}
  }
  for(let i=start;i<P.length;i++)if(F.every(p=>incompatible(p,P[i])))dfs(i+1,F.concat([P[i]]))
 }
 dfs(0,[]);ck(max===4,'four corners attain');anchorControls.push({r,patterns:P.length,families,nodes,max,type})
}
const intersect=(x,y)=>x.every(([a,b],i)=>a<=y[i][1]&&y[i][0]<=b);
const proper=(x,L)=>x.map(([a,b],i)=>a!==0||b!==L[i]?i:-1).filter(i=>i>=0);
const cost=(x,L)=>x.reduce((s,[a,b],i)=>s+2-Number(a===0)-Number(b===L[i]),0);
let steps=0,cores=0,deg2=0,oneOrZero=0,allFamilies=0;
function checkPack(F,L){
 ck(F.every((x,i)=>F.every((y,j)=>i===j||!intersect(x,y))),'disjoint boxes');
 if(!F.length||F.length===1){oneOrZero++;return}
 let slab=F.find(x=>proper(x,L).length===1);
 if(slab){
  let j=proper(slab,L)[0],lo=slab[j][0],hi=slab[j][1],R=Array.from({length:L[j]+1},(_,i)=>i).filter(i=>i<lo||i>hi),F1=F.filter(x=>x!==slab);
  ck(R.length>0,'slab left no retained row');
  let Q=F1.map(x=>{let a=R.indexOf(x[j][0]),b=R.indexOf(x[j][1]);ck(a>=0&&b-a===x[j][1]-x[j][0],'surviving interval exact');let C=x.map(z=>z.slice());C[j]=[a,b];return C});
  let L1=L.slice();L1[j]=R.length-1;
  ck(Q.length-2*L1.reduce((s,x)=>s+x,0)>=F.length-2*L.reduce((s,x)=>s+x,0)+1,'strip excess gain');
  steps++;checkPack(Q,L1);return
 }
 ck(F.every(x=>proper(x,L).length>=2),'full box with other words');
 let B=F.filter(x=>cost(x,L)===2);ck(B.length<=4,'cost two core');
 let q=F.reduce((s,x)=>s+cost(x,L),0);ck(q>=3*F.length-4,'Euler contact deficit');cores++;deg2+=B.length
}
for(let L of [[1,1,1],[1,1,2]]){
 let P=[];
 function gen(prefix){if(prefix.length===L.length){P.push(prefix);return}let a=L[prefix.length];for(let i=0;i<=a;i++)for(let j=i;j<=a;j++)gen(prefix.concat([[i,j]]))}
 gen([]);
 function rec(start,F){allFamilies++;checkPack(F,L);for(let i=start;i<P.length;i++)if(F.every(x=>!intersect(x,P[i])))rec(i+1,F.concat([P[i]]))}
 rec(0,[])
}
let seed=0x47f9a21b,rand=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
for(let z=0;z<1000;z++){let L=Array.from({length:2+rand()%6},()=>1+rand()%5),F=[];for(let a=0;a<100;a++){let x=L.map(m=>{let lo=rand()%(m+1),hi=lo+rand()%(m-lo+1);return [lo,hi]});if(F.every(y=>!intersect(x,y)))F.push(x)}checkPack(F,L)}
console.log(JSON.stringify({anchorControls,gridControls:{exhaustiveFamilies:allFamilies,randomFamilies:1000,slabReductions:steps,properCores:cores,costTwoIncidences:deg2,trivialTails:oneOrZero}},null,2));