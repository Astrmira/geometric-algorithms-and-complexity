
function run(){
 const span=xs=>{let S=new Set([0]);for(let x of xs)for(let y of [...S])S.add(x^y);return [...S].filter(x=>x).sort((a,b)=>a-b)}
 const rank=xs=>Math.log2(span(xs).length+1);
 const a=[1,2,3],b=[4,8,16],P=a.map((x,i)=>span([x,b[i]]));
 function recognize(items){let L=new Set(),cnt=new Map();for(let P of items){if(P.length===1)L.add(P[0]);else for(let a of P)cnt.set(a,(cnt.get(a)||0)+1)}for(let [a,c] of cnt)if(c>=2)L.add(a);let A=new Set(L);
   for(let P of items)if(P.length===3){let F=P.filter(a=>L.has(a));if(F.length>2)return false;for(let a of P)if(F.length<2&&!F.includes(a))F.push(a);F.forEach(x=>A.add(x))}return rank([...A])===A.size
 }
 if(recognize(P)||!P.every((_,i)=>recognize(P.filter((_,j)=>j!==i))))throw Error("not minimal rank5 core")
 let expected=new Set(a);for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)expected.add(b[i]^a[j]);
 const got=[];for(let h=1;h<32;h++){const piv=Math.floor(Math.log2(h)),q=v=>((v>>piv)&1)?v^h:v;
   const Q=[...new Map(P.map(B=>span(B.map(q))).map(G=>[G.join(","),G])).values()];
   if(recognize(Q))got.push(h);
   if(recognize(Q)!==expected.has(h))throw Error("rank1 classification "+h)
 }
 return {candidateDirections:31,compatible:got,actualLines:got.filter(x=>P.some(p=>p.includes(x))),virtualPairDirections:got.filter(x=>!P.some(p=>p.includes(x)))}
}

console.log(JSON.stringify(run()));
