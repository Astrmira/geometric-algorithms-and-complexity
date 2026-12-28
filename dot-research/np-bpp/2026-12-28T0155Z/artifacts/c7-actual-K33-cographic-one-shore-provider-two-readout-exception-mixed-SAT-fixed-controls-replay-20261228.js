// Fixed K33 source cographic parity-group controls; exact BigInt ranks, no search.
const bi=i=>1n<<BigInt(i),par=x=>{let p=0;while(x){p^=1;x&=x-1n}return p};
function rank(rows,n){let E=new Map;for(let x of rows){while(x){let p=(x&-x).toString(2).length-1;if(E.has(p))x^=E.get(p);else{E.set(p,x);break}}}return E.size}
let groupA=Array.from({length:3},(_,i)=>[3*i,3*i+1,3*i+2]),groupB=Array.from({length:3},(_,j)=>[j,j+3,j+6]),A=groupA.concat(groupB).map(r=>r.reduce((x,i)=>x|bi(i),0n));
function rankReadout(F){let f=new Set(F),keep=Array.from({length:9},(_,i)=>i).filter(i=>!f.has(i)),B=A.map(x=>keep.reduce((s,i,j)=>x&bi(i)?s|bi(j):s,0n));return(9-rank(A,9))-(keep.length-rank(B,keep.length))}
function make(kind){let rows=[],group=[];function add(v,sg,g){rows.push(v.map((x,i)=>[x,sg[i]]));group.push(g)}
for(let i=0;i<3;i++){if(kind==="exception"){add(groupA[i],[-1,1,1],i);add(groupA[i],[-1,-1,-1],i)}else{add(groupA[i],[1,1,1],i);add(groupA[i],[-1,-1,-1],i)}}
for(let j=0;j<3;j++){if(kind==="uniform")for(let s of [[1,-1,-1],[-1,1,-1],[-1,-1,1]])add(groupB[j],s,3+j);
if(kind==="exception")for(let s of [[1,1,1],[-1,1,-1],[-1,-1,1]])add(groupB[j],s,3+j);
if(kind==="mixed"){let v=[3*j+j,3*((j+1)%3)+j,3*((j+2)%3)+j];for(let s of [[1,1,-1],[-1,-1,1],[-1,-1,-1]])add(v,s,3+j)}}
let z=kind==="exception"?[0,1,0,0,0,0,1,0,1]:[1,0,0,0,1,0,0,0,1],providers=kind==="exception"?[0,1]:[1,5,6];
let counts=rows.map(r=>r.reduce((a,[i,s])=>a+(s===1?z[i]:1-z[i]),0)),P=Array(9).fill(0),N=Array(9).fill(0);rows.forEach(r=>r.forEach(([i,s])=>(s===1?P:N)[i]++));
let rhs=Array.from({length:6},(_,g)=>[...new Set(rows.filter((r,j)=>group[j]===g).map(r=>(1+r.filter(x=>x[1]===-1).length)&1))]);let rankA=rank(A,9),d=9-rankA,desiredParity=rhs.map(x=>x[0]);
return{kind,n:9,m:15,proper:rows.every(r=>new Set(r.map(x=>x[0])).size===3),distinct:new Set(rows.map(r=>r.map(x=>x.join(":")).sort().join(","))).size===15,balance:P.every((x,i)=>x===2&&N[i]===3),degree5:P.every((x,i)=>x+N[i]===5),rankA,d,groupRHS:rhs,preferredXOR:desiredParity.reduce((x,y)=>x^y,0),actualGroupParity:A.map(r=>par(r&z.reduce((x,v,i)=>v?x|bi(i):x,0n))),providerRank:rankReadout(providers),providers,evenRows:counts.map((v,i)=>v%2===0?i:-1).filter(i=>i>=0),failed:counts.filter(v=>v===0).length,counts};
}
let result=[make("uniform"),make("exception"),make("mixed")];console.log(JSON.stringify(result,null,2));