// Independent B5 finite controls, not used to prove the theorem.
// Every admissible nonempty source set for each target, ignoring all geometric restrictions.
let minStats=[],rotationStats=[];
for(let k=2;k<=5;k++){
 const choices=Array.from({length:k},(_,i)=>Array.from({length:1<<(k+1)},(_,m)=>m).filter(m=>m>0 && !(m&(1<<i)) && !(m&(1<<(i+1)))));
 let n=0, ties=0, checked=0;
 const row=Array(k).fill(0);
 function rec(i){
  if(i<k){for(const m of choices[i]){row[i]=m;rec(i+1)}return;}
  n++;
  let min=Infinity,pairs=[];
  for(let l=0;l<k;l++)for(let j=0;j<=k;j++)if(row[l]&(1<<j)){
   const d=Math.abs(2*j-(2*l+1));
   if(d<min){min=d;pairs=[]}if(d===min)pairs.push([j,l]);
  }
  if(min<3)throw Error("adjacency violation");
  if(pairs.length>1)ties++;
  for(const [j,l] of pairs){
   const h=2*j<2*l+1?j:j-1;
   if(h===l || (row[h]&(1<<j)))throw Error("intermediate target incorrect");
   for(let s=0;s<=k;s++)if(row[h]&(1<<s)){
    const a=2*j,b=2*l+1,c=2*s,d=2*h+1;
    const inAB=v=>v>Math.min(a,b)&&v<Math.max(a,b);
    if(inAB(c)||!inAB(d)||c===a||c===b||d===a||d===b)throw Error("nonalternating");
    checked++;
   }
  }
 }
 rec(0);
 minStats.push({k,systems:n,multiple_minimum:ties,all_minimum_choice_controls:checked});
}
// Local rotation: orient ordinary face turn as "outgoing follows incoming reverse in rotation".
// At b ordinary (A,O), M distinct; at c ordinary (O,B), M distinct.
for(let d=3;d<=8;d++){
 let n=0,local_b=0,local_c=0;
 const arr=Array.from({length:d-1},(_,i)=>i+1);
 function rec(j){
  if(j===arr.length){
   // Rotate so incoming reverse contact is 0; ordinary outgoing old is 1; M=2.
   const p=[0,...arr];
   if(p[1]!==1)return;
   n++;
   const m=p.indexOf(2);
   if(m<=1)throw Error("matching in ordinary wedge");
   local_b++;
   if(!(1<m))throw Error("B not on face side of O-M turn");
   local_c++;
   return;
  }
  for(let i=j;i<arr.length;i++){[arr[i],arr[j]]=[arr[j],arr[i]];rec(j+1);[arr[i],arr[j]]=[arr[j],arr[i]]}
 }
 rec(0);rotationStats.push({d,oriented_ordinary_rotations:n,local_b,local_c});
}
console.log(JSON.stringify({minStats,rotationStats},null,2));
