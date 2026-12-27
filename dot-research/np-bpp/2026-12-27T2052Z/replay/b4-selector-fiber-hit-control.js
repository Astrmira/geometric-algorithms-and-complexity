// Uniform affine-fiber hit probability on all actual common-isotropic spaces of 2 opposite OR3 clauses.
function run(){const n=3,m=2,N=7,clauses=[[0,1,2],[0,1,2]],sol=[];
const bit=(x,j)=>(x>>j)&1;for(let w=0;w<1<<N;w++){let good=true;for(let c=0;c<m;c++){let s=[bit(w,n+2*c),bit(w,n+2*c+1)];s.push(1^s[0]^s[1]);for(let j=0;j<3;j++){let lit=bit(w,j)^c;if(s[j]&&!lit)good=false}}if(good)sol.push(w)}
function iso(u,v){for(let c=0;c<m;c++){let f=[bit(u,n+2*c),bit(u,n+2*c+1)],g=[bit(v,n+2*c),bit(v,n+2*c+1)];f.push(f[0]^f[1]);g.push(g[0]^g[1]);for(let j=0;j<3;j++)if((bit(u,j)&g[j])^(bit(v,j)&f[j]))return false}return true}
let spaces=0,cases=0,best=0,pure=0,byDim={};for(let mask=0;mask<1<<N;mask++){const piv=Array.from({length:N},(_,i)=>i).filter(i=>bit(mask,i));let opts=piv.map(p=>{let O=[1<<p];for(let j=p+1;j<N;j++)if(!bit(mask,j))O=O.concat(O.map(x=>x^(1<<j)));return O});function rec(i,rows){if(i<opts.length){for(const v of opts[i])if(rows.every(u=>iso(u,v)))rec(i+1,[...rows,v]);return}spaces++;const den=1<<(N-rows.length);function reduce(w){for(let k=0;k<rows.length;k++)if(bit(w,piv[k]))w^=rows[k];return w}const set=new Set(sol.map(reduce)),p=set.size/den;best=Math.max(best,p);if(mask===120)pure=p;if(p>6/8)throw Error("union hit");for(let x=1;x<7;x++){let s=new Set(sol.filter(w=>(w&7)===x).map(reduce));if(s.size*8>den)throw Error("target hit");cases++}let k=rows.length;byDim[k]=Math.max(byDim[k]||0,p)}rec(0,[])}
if(best!==.75||pure!==.75)throw Error("max");
return {solutions:sol.length,spaces,targetCases:cases,best,pure,byDim,scope:"finite proper opposite-clause selector chart, not exact5 or raw solver"};
}
run()
