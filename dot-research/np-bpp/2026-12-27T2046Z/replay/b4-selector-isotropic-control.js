// Independent finite common-isotropic dimension formula on actual odd-selector chart polars.
function run(){const out=[];for(const [n,clauses] of [[3,[[0,1,2],[0,1,2]]],[4,[[0,1,2],[1,2,3]]]]){let m=clauses.length,N=n+2*m,max=-1,valid=0,total=0;
const bits=(x,j)=>(x>>j)&1;
function iso(u,v){for(let c=0;c<m;c++){let f=[bits(u,n+2*c),bits(u,n+2*c+1)],g=[bits(v,n+2*c),bits(v,n+2*c+1)];f.push(f[0]^f[1]);g.push(g[0]^g[1]);for(let j=0;j<3;j++)if((bits(u,clauses[c][j])&g[j])^(bits(v,clauses[c][j])&f[j]))return false}return true}
for(let mask=0;mask<1<<N;mask++){const piv=Array.from({length:N},(_,i)=>i).filter(i=>(mask>>i)&1);let opts=piv.map(p=>{let O=[1<<p];for(let j=p+1;j<N;j++)if(!((mask>>j)&1))O=O.concat(O.map(x=>x^(1<<j)));return O});function rec(i,rows,ok){if(i===opts.length){total++;if(ok){valid++;max=Math.max(max,rows.length)}return}for(const v of opts[i])rec(i+1,[...rows,v],ok&&rows.every(u=>iso(u,v)))}rec(0,[],true)}
let expected=-1;for(let X=0;X<1<<n;X++){let f=Array.from({length:n},(_,i)=>bits(X,i)).reduce((a,b)=>a+b,0);for(const r of clauses)f+=Math.max(0,2-r.reduce((a,v)=>a+bits(X,v),0));expected=Math.max(expected,f)}
if(max!==expected)throw Error("formula");out.push({n,m,N,totalSubspaces:total,isotropicSubspaces:valid,max,expected})}return {out,scope:"finite proper-clause semantic selector polars, not exact5 expander or raw compiler"};
}
run()
