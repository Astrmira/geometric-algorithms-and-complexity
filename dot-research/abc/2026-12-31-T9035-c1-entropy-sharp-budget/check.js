"use strict";
let out={assertions:0,levels:0,statesChecked:0,triggerStages:0,triggerStarts:0,triggerFrozenParents:0,frozenCylinderMassChecks:0,exactEntropyRecurrences:0,terminalStates:0};
const assert=(v,m)=>{out.assertions++;if(!v)throw Error(m)};
const pow4=n=>4n**BigInt(n);
let S=[{x:0,y:0,f:0,tr:true}],depth=0,expectedFreeNumer=0n,den=pow4(4);
function evalLevel(){
 let total=0n,free=0n,cells=new Set;
 for(let p of S){let w=pow4(depth-p.f);total+=w;free+=w*BigInt(p.f);let key=p.x+","+p.y;assert(!cells.has(key),"distinct dyadic prefix cells");cells.add(key);out.statesChecked++}
 assert(total===pow4(depth),"exact prefix probabilities sum one");
 // Expected entropy in ln(4) units = sum probability*free digits, compare analytic expected free count.
 assert(free*den===expectedFreeNumer*pow4(depth),"exact conditional entropy recurrence");out.exactEntropyRecurrences++;out.levels++;
}
function freeStep(trigger){let T=[];for(let p of S)for(let z=0;z<4;z++)T.push({x:2*p.x+(z&1),y:2*p.y+(z>>1),f:p.f+1,tr:trigger?(p.tr&&z===0):p.tr});S=T;depth++;expectedFreeNumer+=den;evalLevel()}
function frozenOrFreeStep(probDen){let T=[];for(let p of S){if(p.tr){let q={x:2*p.x,y:2*p.y,f:p.f,tr:true};assert(q.f===p.f,"frozen prefix mass unchanged");out.frozenCylinderMassChecks++;T.push(q)}else for(let z=0;z<4;z++)T.push({x:2*p.x+(z&1),y:2*p.y+(z>>1),f:p.f+1,tr:false})}S=T;depth++;expectedFreeNumer+=den-den/probDen;evalLevel()}
for(let [s,L] of [[1,2],[1,2],[2,1]]){
 S=S.map(p=>({...p,tr:true}));out.triggerStages++;out.triggerStarts+=S.length;
 for(let a=0;a<s;a++)freeStep(true);
 let trig=0n;for(let p of S)if(p.tr){trig+=pow4(depth-p.f);out.triggerFrozenParents++}
 assert(trig*pow4(s)===pow4(depth),"exact independent trigger probability aggregate");
 for(let a=0;a<L;a++)frozenOrFreeStep(pow4(s));
}
out.terminalStates=S.length;
console.log(JSON.stringify(out));
