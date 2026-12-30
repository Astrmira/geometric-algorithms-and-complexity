
function canon(w){let m=new Map;return [...w].map(c=>{if(!m.has(c))m.set(c,String.fromCharCode(65+m.size));return m.get(c)}).join('')}
function comp(w){return [...w].filter((c,i,a)=>i===0||c!==a[i-1]).join('')}
function del(w,S){return comp([...w].filter(c=>!S.has(c)).join(''))}
function valid(w){let a=[...new Set(w)];for(let i=1;i<w.length;i++)if(w[i]===w[i-1])return false;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(comp([...w].filter(x=>x===a[i]||x===a[j]).join('')).length>4)return false;return true}
function stats(w,x,y){let S=new Set([x,y]),s=w.length-del(w,new Set([x])).length+w.length-del(w,new Set([y])).length-(w.length-del(w,S).length),q=0,long=[],negative=0;
 for(let i=0;i<w.length;){if(!S.has(w[i])){i++;continue}let j=i+1;while(j<w.length&&S.has(w[j]))j++;let k=j-i,e=i>0&&j<w.length&&w[i-1]===w[j]?1:0;if(k>=2){q+=k-2-e;if(k>=3)long.push({k,e});if(k===2&&e)negative++}i=j}
 if(s!==q||s>2||long.length>1)throw Error(JSON.stringify({w,x,y,s,q,long}));
 if(s>0&&(!long.length||long[0].k===3&&long[0].e))throw Error('positive');
 if(s===2&&(long.length!==1||long[0].k!==4||long[0].e||negative))throw Error('sharp');
 return {s,long,negative}
}
let words=0,pairs=0,hist={};function rec(w,n,L){if(w.length){words++;let a=[...new Set(w)];for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){let q=stats(w,a[i],a[j]);pairs++;hist[q.s]=(hist[q.s]||0)+1}}if(w.length===L)return;let a=[...new Set(w)];for(let c of a.concat(a.length<n?[String.fromCharCode(65+a.length)]:[])){let q=w+c;if(valid(q))rec(q,n,L)}}
rec('',5,12);
let data=JSON.parse(process.argv[2]??process.argv[1]),parents=0,cases=0;
for(const w of data.words){let A=[...new Set(w)],matches=0;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let p=canon(del(w,new Set([A[i],A[j]])));if(p!==data.parent)continue;matches++;let z=stats(w,A[i],A[j]);if(z.s!==1||z.long[0].k!==4||!z.long[0].e||z.negative)throw Error('family');cases++}if(matches!==1)throw Error('parent multiplicity');parents++}
console.log(JSON.stringify({words,pairs,hist,parents,cases,match:true}));
