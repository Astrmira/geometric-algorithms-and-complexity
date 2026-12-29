// Independent characteristic-safe truncated unit-group divided-power replay.
let sd=5772026;function rnd(n){sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd%n}
function monoms(r,d){let a=[];function go(v,left){if(v.length===r){a.push(v);return}for(let k=0;k<=left;k++)go(v.concat(k),left-k)}go([],d);return a}
function key(v){return v.join(',')}
function mul(a,b,p,d,R){let c=new Map();for(let [ka,v] of a)for(let [kb,w] of b){let va=ka.split(',').map(Number),vb=kb.split(',').map(Number),z=va.map((x,i)=>x+vb[i]);if(z.reduce((u,v)=>u+v,0)>d)continue;let k=key(z);c.set(k,((c.get(k)||0)+v*w)%p)}for(let [k,v] of c)if(!v)c.delete(k);return c}
function eq(a,b){return a.size===b.size&&[...a].every(([k,v])=>b.get(k)===v)}
let out={banks:0,coefficientChecks:0,assignmentChecks:0,exponentChecks:0,nontrivialOrders:0};
for(let p of [2,3])for(let d of [2,3,4,5])for(let R of [1,2,3])for(let t=0;t<8;t++){let n=2+rnd(7),M=monoms(R,d),zero=key(Array(R).fill(0)),one=new Map([[zero,1]]),L=Array.from({length:n},()=>Array.from({length:R},()=>rnd(p))),prod=one;for(let v of L){let f=new Map(one);for(let j=0;j<R;j++){let a=Array(R).fill(0);a[j]=1;if(v[j])f.set(key(a),v[j])}prod=mul(prod,f,p,d,R)}
let direct=new Map();function dfs(i,A,z){if(i===n){let k=key(A);direct.set(k,((direct.get(k)||0)+z)%p);out.assignmentChecks++;return}dfs(i+1,A,z);if(A.reduce((u,v)=>u+v,0)>=d)return;for(let j=0;j<R;j++)if(L[i][j]){let B=A.slice();B[j]++;dfs(i+1,B,z*L[i][j]%p)}}dfs(0,Array(R).fill(0),1);for(let v of M){let k=key(v);if((direct.get(k)||0)!==(prod.get(k)||0))throw Error('coefficient');out.coefficientChecks++}
let unit=new Map(one);for(let v of M)if(v.some(Boolean)){let a=rnd(p);if(a)unit.set(key(v),a)}let m=1;while(m<d+1)m*=p;let power=one;for(let j=0;j<m;j++)power=mul(power,unit,p,d,R);if(!eq(power,one))throw Error('exponent');out.exponentChecks++;if(m>p){let v=one;for(let j=0;j<m/p;j++)v=mul(v,unit,p,d,R);if(!eq(v,one))out.nontrivialOrders++;}out.banks++;}

console.log(JSON.stringify(out,null,2));
