// Node 18+, pure exact integer controls for the high-ratio language theorem.
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}


function integerSqrt(x){let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));for(;;){let b=(a+x/a)/2n;if(b>=a)return a;a=b}}
function threshold(d,n){let r=(d+1)*(n-1),f=1n;for(let i=2;i<=r;i++)f*=BigInt(i);let h=integerSqrt(BigInt(2*(d+1))**BigInt(r));return 1n+(f<h?f:h)}
function calc(d,columns,rows,e,R){let mat=rows.map(([i,a,b])=>columns.map(j=>{let v=1+Math.floor(j/(d+1)),k=j%(d+1),sign=BigInt(Number(v===a)-Number(v===b));return sign?sign*(R**BigInt(k*e[i])):0n;}));return bareiss(mat)}
function leib(d,columns,rows,e){let map=new Map,how=new Map,total=0,r=rows.length;function f(h,mask,t,s){if(h===r){map.set(t,(map.get(t)||0)+s);how.set(t,(how.get(t)||0)+1);total++;return}let [i,a,b]=rows[h];for(let j=0;j<r;j++)if(!(mask>>j&1)){let c=columns[j],v=1+Math.floor(c/(d+1)),k=c%(d+1),q=Number(v===a)-Number(v===b);if(!q)continue;let t1=mask>>(j+1),par=0;while(t1){par^=1;t1&=t1-1;}f(h+1,mask|1<<j,t+k*e[i],par?-s*q:s*q);}}f(0,0,0,1);let list=[...map].sort((a,b)=>b[0]-a[0]),non=list.filter(z=>z[1]);return{list,non,how,total};}
let seed=26798;function rng(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%m}function shuffle(a){for(let i=a.length-1;i;i--){let j=rng(i+1);[a[i],a[j]]=[a[j],a[i]];}return a}
let stats={minors:0,nonzero:0,zero:0,total_nonzero_determinant_terms:0,symbolic_to_integer_comparisons:0,face_preservation_checks:0,cancellations_before_leading_nonzero:0,witness:null};
for(let h=0;h<800;h++){let n=3+rng(2),d=1+rng(3),D=(n-1)*(d+1),L=4+rng(5),r=2+rng(Math.min(8,D)-1),columns=shuffle(Array.from({length:D},(_,i)=>i)).slice(0,r);
let rows=Array.from({length:r},()=>{let i=rng(L),a=rng(n),b=rng(n-1);if(b>=a)b++;return[i,a,b]}),e=Array.from({length:L},(_,i)=>i*i+2*i),p=leib(d,columns,rows,e),H=threshold(d,n);stats.minors++;stats.total_nonzero_determinant_terms+=p.total;if(p.non.length)stats.nonzero++;else stats.zero++;
let sign=p.non.length?Math.sign(p.non[0][1]):0;
let rowBound=integerSqrt(BigInt(2*(d+1))**BigInt(r));for(let [k,v] of p.list)if(BigInt(Math.abs(v))>rowBound)throw Error("Hadamard Fourier bound");
for(let R of [H,H+1n,2n*H+1n]){let q=calc(d,columns,rows,e,R),s=q<0n?-1:q>0n?1:0;if(s!==sign)throw Error("wrong plateau");let y=p.non.reduce((z,[k,v])=>z+BigInt(v)*R**BigInt(k),0n);if(y!==q)throw Error("symbolic/independent determinant discrepancy");stats.symbolic_to_integer_comparisons++;}
if(p.non.length&&p.list[0][0]>p.non[0][0]){stats.cancellations_before_leading_nonzero++;if(!stats.witness&&r<=6)stats.witness={d,n,rows,columns,e,naive_top:p.list[0][0],true_top:p.non[0]};}
// Large digitally separated exponents: e_i=C^i, f_i=(2C)^i, C>2dr+1. All sparse comparison weight differences have the same lexicographic sign.
let C=BigInt(2*d*r+3),E=Array.from({length:L},(_,i)=>C**BigInt(i)),F=Array.from({length:L},(_,i)=>(2n*C)**BigInt(i));function top(ee){let q=new Map;function g(h,mask,t,s){if(h===r){q.set(t,(q.get(t)||0)+s);return}let [i,a,b]=rows[h];for(let j=0;j<r;j++)if(!(mask>>j&1)){let c=columns[j],v=1+Math.floor(c/(d+1)),k=c%(d+1),u=Number(v===a)-Number(v===b);if(!u)continue;let m=mask>>(j+1),par=0;while(m){par^=1;m&=m-1}g(h+1,mask|1<<j,t+BigInt(k)*ee[i],par?-s*u:s*u);}}g(0,0,0n,1);let best=-1n,v=0;for(let [t,x] of q)if(x&&t>best){best=t;v=x}return v}if(top(E)!==top(F))throw Error("mismatching exponent chamber");stats.face_preservation_checks++;
}
if(!stats.witness)throw Error("missing cancellation control");
console.log(JSON.stringify(stats));
