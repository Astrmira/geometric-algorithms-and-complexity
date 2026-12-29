"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);}, key=(a,b)=>a<b?a+"|"+b:b+"|"+a;
function alt(f,e,g){if(new Set([...e,...g]).size!==4)return false;let a=f.indexOf(e[0]),b=f.indexOf(e[1]),c=f.indexOf(g[0]),d=f.indexOf(g[1]);if(Math.min(a,b,c,d)<0)return false;if(a>b)[a,b]=[b,a];return (a<c&&c<b)!==(a<d&&d<b);}
let stats={evenThetaCases:0,evenAlternations:0,oddLongThetaCases:0,oddLongAlternations:0,oddShortThetaCases:0,oddShortAlternations:0,cycleCases:0,cycleAlternations:0,positiveDarts:0,positiveLinks:0,positiveStates:0,positiveSingletonChecks:0,positiveOrderedDisjoint:0};
function theta(lengths){let P=lengths.map((l,i)=>["A",...Array.from({length:l-1},(_,j)=>i+":"+String(j+1)),"Z"]);
 let faces=(i,j)=>P[i].concat(P[j].slice(1,-1).reverse());return {P,faces};}
for(let a=2;a<=12;a+=2)for(let b=2;b<=12;b+=2)for(let c=2;c<=12;c+=2){
 let {P,faces}=theta([a,b,c]);stats.evenThetaCases++;
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){ck(alt(faces(i,j),["A","Z"],[P[i][1],P[j][1]]),"even theta lens");stats.evenAlternations++;}
}
for(let a=3;a<=11;a+=2)for(let b=3;b<=11;b+=2)for(let c=3;c<=11;c+=2){
 let {P,faces}=theta([a,b,c]);stats.oddLongThetaCases++;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){ck(alt(faces(i,j),["A",P[i][2]],[P[i][1],P[j][1]]),"odd long theta");stats.oddLongAlternations++;}
}
for(let a=3;a<=11;a+=2)for(let b=3;b<=11;b+=2){
 let {P,faces}=theta([1,a,b]);stats.oddShortThetaCases++;
 for(let i of [1,2]){
  let j=3-i;
  ck(alt(faces(i,j),["A",P[i][2]],[P[i][1],P[j][1]]),"A forced short face");
  ck(alt(faces(i,0),["A",P[i][2]],["Z",P[i][1]]),"B forced outer face");
  ck(alt(faces(i,j),["Z",P[i][1]],[P[i][2],P[j][2]]),"outer B obstruction");
  stats.oddShortAlternations+=3;
 }
}
for(let n=4;n<=48;n+=2){let F=Array.from({length:n},(_,i)=>i);stats.cycleCases++;
 for(let i=0;i<n;i+=2)for(let j=i+2;j<n;j+=2){let b=i+1,c=(j+1)%n;if(alt(F,[i,j],[b,c]))stats.cycleAlternations++;else throw Error("cycle alternating colors");}
}
// Actual 6-old equality: six alternating contact poles; A mates inside, B mates outside;
// each group's three mate poles connected by comparisons, enforcing at most one required sign.
const a=[0,2,4],b=[1,3,5],mate=v=>v+6,E=[],F=[];
for(let i=0;i<6;i++){E.push([i,(i+1)%6,"S"]);E.push([i,mate(i),"M"]);}
for(let g of [a,b])for(let i=0;i<3;i++)E.push([mate(g[i]),mate(g[(i+1)%3]),"H"]);
for(let i=0;i<3;i++){let j=(i+1)%3;F.push([a[i],b[i],a[j],mate(a[j]),mate(a[i])]);F.push([b[j],a[j],b[i],mate(b[i]),mate(b[j])]);}
F.push(a.map(mate));F.push(b.map(mate).reverse());
// unsuppress all six old S edges explicitly
let E1=E.filter(e=>e[2]!=="S"),oldWords=Array.from({length:6},(_,i)=>[i,(i+1)%6]),F1=F.map(f=>f.flatMap((x,i)=>{let y=f[(i+1)%f.length];let j=oldWords.findIndex(([u,v])=>key(u,v)===key(x,y));return j<0?[x]:[x,12+j];}));
for(let i=0;i<6;i++)for(let p of oldWords[i])E1.push([p,12+i,"C"]);
let em=new Set(E1.map(([x,y])=>key(x,y))),dd=new Set(),links=Array.from({length:18},()=>new Map());
for(let f of F1)for(let i=0;i<f.length;i++){let x=f[i],y=f[(i+1)%f.length],z=f[(i+f.length-1)%f.length];
 ck(em.has(key(x,y))&&!dd.has(x+">"+y),"positive dart");dd.add(x+">"+y);ck(!links[x].has(z),"positive rotation predecessor");links[x].set(z,y);stats.positiveDarts++;}
ck(dd.size===2*E1.length&&18-E1.length+F1.length===2,"sphere");
for(let l of links){let x=l.keys().next().value,s=new Set();while(!s.has(x)){s.add(x);ck(l.has(x),"vertex link");x=l.get(x);}ck(s.size===l.size,"vertex link cycle");stats.positiveLinks++;}
let W=[];for(let x=0;x<64;x++){let atmost=(g)=>g.filter(i=>x>>i&1).length<=1;if(atmost(a)&&atmost(b))W.push(x);}
stats.positiveStates=W.length;ck(W.length===16,"bank");
let T=oldWords.map(w=>W.filter(x=>w.every(p=>x>>p&1))); // bit1 means negative at boundary pole, mate positive
for(let i=0;i<T.length;i++){ck(T[i].length===1,"single trace");stats.positiveSingletonChecks++;for(let j=0;j<T.length;j++){ck((T[i][0]===T[j][0])===(i===j),"exact trace disjointness");stats.positiveOrderedDisjoint++;}}
console.log(JSON.stringify(stats,null,2));