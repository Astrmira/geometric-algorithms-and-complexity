
'use strict';
const ck=(b,s)=>{if(!b)throw Error(s||'check')};
function enumerate(n,m,visit){
 const w=Array.from({length:n},(_,i)=>2**i),table=Array.from({length:n},()=>Array(m).fill(null)),used=new Set;let count=0;
 function rec(i,j,prefix,dead){
  if(i===n){count++;visit(table,w);return}
  let choices=[{ty:'n',v:0}];
  if(!dead){choices.push({ty:'n',v:1},{ty:'n',v:2});for(let mask=1;mask<1<<i;mask++){let src=w.slice(0,i).map((_,a)=>a).filter(a=>mask>>a&1);if(src.every(u=>!used.has(u+','+j)&&table[u].slice(j+1).every(z=>z.v===0)))choices.push({ty:'v',v:src.reduce((s,u)=>s+w[u],0)/w[i],src})}}
  for(let z of choices){if(z.ty==='n'&&z.v===2&&prefix&&table.slice(0,i).some(row=>row[j].v!==0))continue;table[i][j]=z;if(z.ty==='v')for(let u of z.src)used.add(u+','+j);let end=j+1===m;rec(end?i+1:i,end?0:j+1,end?true:prefix&&z.ty==='n'&&z.v!==0,end?false:dead||z.ty==='n'&&z.v===2);if(z.ty==='v')for(let u of z.src)used.delete(u+','+j)}
 }
 rec(0,0,true,false);return count
}
const counts=[],stats={tables:0,markerCases:0,deltaCases:0,delayedCases:0,arithmetic:0,maximumOrdinaryUtil:0,minimumStrengthenedSlack:Infinity};
for(let [n,m]of [[2,2],[2,3],[2,4],[3,2],[3,3],[3,4],[4,2],[4,3]]){
 let count=enumerate(n,m,(tab,w)=>{let p=w.at(-1),v=0,cap=0;for(let k=0;k<m;k++){let b=2**(m-1-k);cap+=2*p*b;for(let y=0;y<n;y++)v+=w[y]*tab[y][k].v*b}ck(v<=cap,'ordinary full virtual abstract fail');stats.maximumOrdinaryUtil=Math.max(stats.maximumOrdinaryUtil,v/cap);stats.tables++});counts.push({n,m,count})
}
function strong(tab,w){
 let n=w.length,m=tab[0].length,p=w.at(-1),beta=k=>2**(m+1-k),mass=0;
 for(let y=0;y<n;y++)for(let k=0;k<m;k++)mass+=w[y]*tab[y][k].v*beta(k);
 let cap=4*p*beta(0);
 for(let a=0;a<m-1;a++){
  let possible=w.map((_,y)=>y).filter(y=>tab[y][a].ty!=='v'&&tab[y].slice(a+1).every(z=>!z.v));
  for(let mask=0;mask<1<<possible.length;mask++){
   let marks=new Set(possible.filter((_,i)=>mask>>i&1)),M=[...marks].reduce((s,y)=>s+w[y]*beta(a),0);stats.markerCases++;
   ck(mass+M<=cap,'base combined markers');
   let excluded=new Set(marks);for(let y=0;y<n;y++)for(let k=0;k<a;k++)if(tab[y][k].ty==='v')for(let u of tab[y][k].src)excluded.add(u);
   let missingByRow=[];
   for(let y=0;y<n-1;y++)if(!excluded.has(y)){
    let pk=tab[y].findIndex(z=>z.ty==='n'&&z.v===2),avail=[];
    for(let k=a+1;k<=m+1;k++)if((k>=m||tab[y][k].v===0)&&(pk<0||pk>k))avail.push(k);
    if(avail.length)missingByRow.push([y,avail])
   }
   function deficits(j,D,late){
    if(j===missingByRow.length){stats.deltaCases++;let sl=cap-(mass+M+late+D);ck(sl>=0,'strengthened delayed/deficit abstract fail');stats.minimumStrengthenedSlack=Math.min(stats.minimumStrengthenedSlack,sl);if(late)stats.delayedCases++;return}
    let [y,avail]=missingByRow[j];for(let b=0;b<1<<avail.length;b++){let S=avail.filter((_,i)=>b>>i&1),d=S.reduce((s,k)=>s+w[y]*beta(k),0);deficits(j+1,D+d,late);if(S.length===1&&S[0]===a+1&&tab[y].slice(a+1).every(z=>!z.v))deficits(j+1,D+d,late+w[y]*beta(a+1))}
   }
   deficits(0,0,0)
  }
 }
}
enumerate(3,3,strong);enumerate(3,4,strong);
// Exact integer arithmetic for old credits and good/bad resources.
// C=32, lower old resource weights 8,4,2,1 with total 15 <= C/2.
let C=32,W=[8,4,2,1];
function ar(i,Ggood,Gbad,Hg,delta,hasBad){
 if(i===W.length){if(Hg>C-2*Gbad)return;
 for(let A=0;A<=C/2;A+=4)for(let Hw=0;Hw<=C;Hw+=4){let b=A+Ggood+Gbad;if(b>C)continue;let d=Math.max(0,b-2*C+Hw+Hg),d1=Math.min(d,delta),d2=d-d1;ck(delta>=Math.ceil(Hg/2));ck(d2<=Ggood,'arithmetic repair');stats.arithmetic++}return}
 let w=W[i];for(let g of [0,Math.floor(w/2),w])for(let h=0;h<=2*w;h+=Math.max(1,w/2)){
  let good=g>0&&h>0,bad=g>0&&h===0;
  ar(i+1,Ggood+(good?g:0),Gbad+(bad?g:0),Hg+h,delta+(h>0?w:0),hasBad||bad)
 }
}ar(0,0,0,0,0,false);
console.log(JSON.stringify({counts,stats},null,2));
