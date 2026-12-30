
function canon(w){let m=new Map;return [...w].map(c=>{if(!m.has(c))m.set(c,String.fromCharCode(65+m.size));return m.get(c)}).join('')}
function key(a,b){return [a,b].sort().join('')}
function valid(w){let A=[...new Set(w)];for(let i=1;i<w.length;i++)if(w[i]===w[i-1])return false;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let n=0,p='';for(let c of w)if((c===A[i]||c===A[j])&&c!==p){p=c;n++}if(n>4)return false}return true}
let comparisons=0;
function check(w){
 let A=[...new Set(w)],F=new Map(),J=new Map(),E=new Map(),C=new Map(),in3={},out3={};
 for(let i=0;i<w.length;i++){if(!F.has(w[i]))F.set(w[i],i);J.set(w[i],i)}
 for(let i=0;i<w.length-1;i++){let e=key(w[i],w[i+1]);E.set(e,(E.get(e)||0)+1);C.set(e,(C.get(e)||0)+Number(F.get(w[i+1])===i+1)+Number(J.get(w[i])===i))}
 let eq=true,charge=0;
 for(let [e,z] of E){comparisons++;let [a,b]=e,groups=[];for(let i=0;i<w.length;i++)if(w[i]===a||w[i]===b){if(groups.length&&groups.at(-1).c===w[i])groups.at(-1).last=i;else groups.push({c:w[i],first:i,last:i})}
 let q=0;for(let i=1;i<groups.length;i++)if(groups[i-1].last+1===groups[i].first)q++;
 if(q!==z||z>3||C.get(e)<z-1)throw Error(JSON.stringify({w,e,z,c:C.get(e),groups}))
 let needed=groups.length===4&&groups[1].last+1===groups[2].first;
 if((C.get(e)===z-1)!==needed)throw Error('equality '+w+' '+e)
 eq&&=needed;charge+=C.get(e);
 if(z===3){let x=groups[0].c,y=groups[1].c;if(out3[x]||in3[y]||F.get(x)>=F.get(y))throw Error('3 paths');out3[x]=y;in3[y]=x}
 }
 if(charge!==2*A.length-2||w.length>E.size+2*A.length-1||(w.length===E.size+2*A.length-1)!==eq)throw Error('global '+w)
 return [E.size,eq]
}
let words=0,eq=0;function rec(w,n,L){if(w.length){words++;if(check(w)[1])eq++;}if(w.length===L)return;let A=[...new Set(w)];for(let c of A.concat(A.length<n?[String.fromCharCode(65+A.length)]:[])){if(valid(w+c))rec(w+c,n,L)}}
rec('',5,12)
let data=JSON.parse(process.argv[2]??process.argv[1]),banks={};
for(let [n,S] of Object.entries(data)){let v=S.map(check);banks[n]={words:S.length,minEdges:Math.min(...v.map(x=>x[0])),maxEdges:Math.max(...v.map(x=>x[0])),equality:v.filter(x=>x[1]).length};}
console.log(JSON.stringify({words,equality:eq,comparisons,banks,match:true}))
