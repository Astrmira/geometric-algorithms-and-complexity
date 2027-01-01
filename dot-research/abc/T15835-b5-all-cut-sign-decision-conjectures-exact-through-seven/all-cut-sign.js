"use strict";
const {cutData,formula,sat}=require("./cut-interval.js");
function allCut(n,H){
 let E=H,idx=new Map(E.map((e,i)=>[e.join(","),i])),cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((a<c&&c<b)!==(a<d&&d<b)),vars=[];
 let key=(i,j)=>i<j?i+","+j:j+","+i,M=new Map;
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){M.set(key(i,j),vars.length);vars.push([i,j])}
 let C=[];
 for(let i=0;i<E.length;i++){
  let [u,v]=E[i],D=cutData(n,H,u,v),tr=D.E.map(({x,y})=>{let j=idx.get(Math.min(x,y)+","+Math.max(x,y)),k=M.get(key(i,j));if(k===undefined)throw Error('separator cross sign');return [k,+!(u<Math.min(x,y)&&Math.min(x,y)<v)]});
  for(let cl of formula(D))C.push(cl.map(a=>2*tr[a>>1][0]+((a&1)^tr[a>>1][1])))
 }
 let X=sat(vars.length,C);return {ok:X!==null,vars,C,X}
}
function lexMax(A){let C=A.C.slice(),X=[];for(let i=0;i<A.vars.length;i++){let k=2*i+1;if(sat(A.vars.length,C.concat([[k,k]])))C.push([k,k]),X.push(1);else{C.push([k^1,k^1]);X.push(0)}}return X}

module.exports={allCut,lexMax};
