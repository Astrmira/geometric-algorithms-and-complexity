"use strict";
const result=(()=>{
const ck=(x,m)=>{if(!x)throw Error(m)};
function ekey(a,b){return Math.min(a,b)+":"+Math.max(a,b);}
function fkey(F){return F.slice().sort((a,b)=>a-b).join(":");}
function plane(V,F){
 let E=new Map();for(let f of F){ck(f.length===3&&new Set(f).size===3,"triangle");for(let i=0;i<3;i++){let a=f[i],b=f[(i+1)%3],k=ekey(a,b);if(!E.has(k))E.set(k,[]);E.get(k).push([a,b]);}}
 for(let X of E.values())ck(X.length===2&&X[0][0]===X[1][1]&&X[0][1]===X[1][0],"oriented sphere edge");
 ck(V-E.size+F.length===2,"Euler sphere");ck(E.size===3*V-6&&F.length===2*V-4,"triangulation size");
 // A cyclic link at every vertex, connected sphere triangulation (Euler=2).
 for(let v=0;v<V;v++){let adj=new Map();for(let f of F)if(f.includes(v)){let k=f.indexOf(v),a=f[(k+1)%3],b=f[(k+2)%3];if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push(b);adj.get(b).push(a);}ck([...adj.values()].every(x=>x.length===2),"vertex link degree");let start=adj.keys().next().value,Q=[start],seen=new Set(Q);for(let i=0;i<Q.length;i++)for(let j of adj.get(Q[i]))if(!seen.has(j)){seen.add(j);Q.push(j);}ck(seen.size===adj.size,"vertex link one cycle");}
 return [...E.values()].map(X=>[...X[0]].sort((a,b)=>a-b));
}
function faces(t){
 if(t===2)return[[0,1,2],[0,3,1],[1,3,2],[2,3,0]];
 let r=2*t-2,N=r,S=r+1,F=[];for(let i=0;i<r;i++){F.push([N,i,(i+1)%r],[S,(i+1)%r,i]);}return F;
}
function tight(t){
 let M=[],F=[],E=[],words=[[]],mate=[],pairTests=0;
 if(t>=2){F=faces(t);E=plane(2*t,F);if(t===2)M=[[0,1],[2,3]];else{let r=2*t-2;M.push([r,0],[r+1,1]);for(let i=2;i<r;i+=2)M.push([i,i+1]);}}
 else if(t===1)M=[[0,1]];
 for(let [a,b]of M){ck(mate[a]===undefined&&mate[b]===undefined,"perfect matching");mate[a]=b;mate[b]=a;if(t>=2)ck(E.some(e=>ekey(...e)===ekey(a,b)),"matched actual edge");}
 ck(mate.length===2*t,"all poles matched");for(let h=0;h<2*t;h++)words.push([h]);
 let S=E.filter(([a,b])=>mate[a]!==b),A=F.filter(f=>!f.some(h=>f.includes(mate[h])));words.push(...S,...A.map(f=>f.slice().sort((a,b)=>a-b)));
 if(t>=2)ck(S.length===5*t-6&&A.length===2*t-4,"exact S/A counts");
 ck(new Set(words.map(fkey)).size===words.length,"distinct words");
 for(let w of words)ck(w.every(h=>!w.includes(mate[h])),"every word feasible");
 let rows=words.map(()=>[]);for(let i=0;i<words.length;i++)for(let j=i+1;j<words.length;j++){
  pairTests++;if(words[i].some(h=>words[j].includes(mate[h]))){rows[i].push(j);rows[j].push(i);}
 }
 ck(new Set(rows.map(r=>r.sort((a,b)=>a-b).join(","))).size===words.length,"exact distinct open rows");
 for(let i=0;i<words.length;i++)for(let j=i+1;j<words.length;j++){
  let h=words[i].find(h=>!words[j].includes(h))??words[j].find(h=>!words[i].includes(h)),w=1+mate[h];ck(rows[i].includes(w)!==rows[j].includes(w),"singleton distinguishes");
 }
 let want=t>=2?9*t-9:t===1?3:1;ck(words.length===want,"D(t)");
 return {t,hidden:2*t,triangleEdges:E.length,triangleFaces:F.length,single:2*t,double:S.length,high:A.length,types:words.length,rows:rows.length,pairTests,match:M};
}
function independent(t){
 let E=[],F=[],W=[[]];for(let h=0;h<t;h++)W.push([h]);
 if(t===2)E=[[0,1]];
 if(t===3){E=[[0,1],[0,2],[1,2]];F=[[0,1,2]];}
 if(t>=4){F=faces(2);for(let v=4;v<t;v++){let [a,b,c]=F.pop();F.push([a,b,v],[b,c,v],[c,a,v]);}E=plane(t,F);}
 W.push(...E,...F.map(f=>f.slice().sort((a,b)=>a-b)));ck(new Set(W.map(fkey)).size===W.length,"independent distinct");
 ck(W.length===(t>=4?6*t-9:2**t),"independent cap");return {t,chosenPoles:t,single:t,double:E.length,high:F.length,types:W.length,demandEdges:0,allWordsJointlyFeasible:true};
}
return {all:Array.from({length:41},(_,t)=>tight(t)),independent:Array.from({length:41},(_,t)=>independent(t))};
})();console.log(JSON.stringify(result));