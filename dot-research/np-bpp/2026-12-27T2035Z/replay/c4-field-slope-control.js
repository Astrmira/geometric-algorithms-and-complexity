// Finite-field local affine image slope avoidance, exhaustive F2-linear maps B for degrees 1..4.
function run(){let out=[];for(const [s,poly] of [[1,3],[2,7],[3,11],[4,19]]){const q=1<<s,mask=q-1,maps=1<<(s*s);function mul(x,y){let r=0;while(y){if(y&1)r^=x;y>>=1;x<<=1;if(x&q)x^=poly}return r}
const tab=Array.from({length:q},(_,x)=>Array.from({length:q},(_,y)=>mul(x,y)));function rank(v){v=v.slice();let k=0;for(let j=0;j<s;j++){let p=k;while(p<s&&!((v[p]>>j)&1))p++;if(p===s)continue;[v[k],v[p]]=[v[p],v[k]];for(let i=k+1;i<s;i++)if((v[i]>>j)&1)v[i]^=v[k];k++}return k}
let min=q,max=0,hist=Array(q+1).fill(0);for(let B=0;B<maps;B++){let cols=Array.from({length:s},(_,j)=>(B>>(s*j))&mask),good=0;for(let x=0;x<q;x++){const c=cols.map((b,j)=>b^tab[x][1<<j]);if(rank(c)===s)good++}if(!good)throw Error("no slope");min=Math.min(min,good);max=Math.max(max,good);hist[good]++}
out.push({s,q,maps,minGoodSlopes:min,maxGoodSlopes:max,hist})}return {out,scope:"field linear-map finite lemma, no actual quadratic physical source proof"};
}
run()
