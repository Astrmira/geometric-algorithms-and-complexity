const m=4,N=16;
function badPair(A,B,w){for(let a=0;a<N-4;a++)for(let b=a+1;b<N-3;b++)for(let c=b+1;c<N-2;c++)for(let d=c+1;d<N-1;d++)for(let e=d+1;e<N;e++){
 let L=[w[a],w[b],w[c],w[d],w[e]];
 if(L.every((x,i)=>(i%2?B:A).has(x)))return {side:0,L};
 if(L.every((x,i)=>(i%2?A:B).has(x)))return {side:1,L}
 }return null}
let edges=[];for(let r=0;r<4;r++)edges.push(new Set(Array.from({length:4},(_,c)=>4*r+c)));for(let c=0;c<4;c++)edges.push(new Set(Array.from({length:4},(_,r)=>4*r+c)));edges.push(new Set([0,5,10,15]));
let tests=0;
function verify(w,remove){if(w.length!==16||new Set(w).size!==16||!w.every(x=>x>=0&&x<16))throw Error("order permutation");
 let bad=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){let v=badPair(edges[i],edges[j],w);tests++;if(v)bad.push([i,j,v])}
 if(bad.some(([i,j])=>i!==remove&&j!==remove)||!bad.length)throw Error("deletion witness");
 return {remove,w,bad}
}
let first=[0,1,5,4,8,10,12,14,2,3,6,7,11,9,13,15],near=[0,1,5,4,8,10,12,14,3,2,6,7,11,9,13,15],p=[3,1,0,2],inv=p.map((_,i)=>p.indexOf(i));
let remapped=near.map(x=>4*Math.floor(x/4)+inv[x%4]);
// failed former column 0 maps to column 2; simultaneous row/col relabel makes any column vanish.
let results=[verify(first,8)];
for(let q=0;q<4;q++){
 let P=[0,1,2,3];[P[2],P[q]]=[P[q],P[2]];let w=remapped.map(x=>4*P[Math.floor(x/4)]+P[x%4]);
 results.push(verify(w,4+q));results.push(verify(w.map(x=>4*(x%4)+Math.floor(x/4)),q))
}
console.log(JSON.stringify({tests,results}))
