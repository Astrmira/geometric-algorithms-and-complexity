function control(reverse){
const A=0,B=1,C=2,D=3,O=4;
const ints=[[[0,0],[1,3]],[[0,1],[2,3]],[[0,1],[2,3]],[[0,0],[1,3]]];
const unary=[[3,0,1,2],[1,4,0,2],[2,0,3,1],[0,4,2,0]];
const slopes=[[[-1,6],[3,0]],[[0,8],[2,1]]];
let ps=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)for(let d=0;d<4;d++)if(b<=a&&a<=b+1&&d<=c&&c<=d+1)ps.push([a,b,c,d]);
const U=p=>p.reduce((s,x,i)=>s+unary[i][x],0),base=p=>(p[B]-p[A])**2+2*(p[D]-p[C])**2+U(p);
let original=Infinity,opt=[];for(let p of ps){let z=p[A]+p[C],w=p[B]+p[D],f=base(p)+Math.min(3*z,6-z)+Math.min(2*w+1,8);if(f<original){original=f;opt=[p]}else if(f===original)opt.push(p)}
let H=new Array(64).fill(null),witness=new Array(64).fill(null);
for(let m=0;m<64;m++){let a=slopes[0][((m>>4)&1)^(reverse?1:0)],b=slopes[1][((m>>5)&1)^(reverse?1:0)];for(let p of ps){if(p.some((x,i)=>x<ints[i][(m>>i)&1][0]||x>ints[i][(m>>i)&1][1]))continue;let f=base(p)+a[0]*(p[A]+p[C])+a[1]+b[0]*(p[B]+p[D])+b[1];if(H[m]===null||f<H[m]){H[m]=f;witness[m]=p}}}
let labelmin=Math.min(...H.filter(x=>x!==null)),best=H.indexOf(labelmin);
if(labelmin!==original)throw Error('optimum mismatch');
let finite=0,pairs=0,tight=0,violations=0,firstFail=null;
for(let i=0;i<64;i++)if(H[i]!==null){finite++;for(let j=0;j<64;j++)if(H[j]!==null){pairs++;if(H[i&j]===null||H[i|j]===null)throw Error('lattice domain');let diff=H[i]+H[j]-H[i&j]-H[i|j];if(diff<0){violations++;if(!firstFail)firstFail={a:i,b:j,meet:i&j,join:i|j,cost:[H[i],H[j],H[i&j],H[i|j]],gap:diff,witnesses:[witness[i],witness[j],witness[i&j],witness[i|j]]};}if(diff===0)tight++;}}
let dist=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>i===j?0:1000000));
for(let v=0;v<4;v++){dist[O][v]=3;dist[v][O]=0;}dist[A][B]=0;dist[B][A]=1;dist[C][D]=0;dist[D][C]=1;
for(let k=0;k<5;k++)for(let i=0;i<5;i++)for(let j=0;j<5;j++)dist[i][j]=Math.min(dist[i][j],dist[i][k]+dist[k][j]);
let arcs=[],mandatory=0,forbid=0;for(let v=0;v<4;v++)for(let w=0;w<4;w++)for(let i=0;i<2;i++){let j=ints[w].findIndex(y=>y[1]+dist[w][v]>=ints[v][i][0]);if(j===0)continue;if(j<0){if(i===0)throw Error('unexpected mandatory impossible');forbid|=1<<v;}else if(i===0)mandatory|=1<<w;else if(v!==w)arcs.push([v,w]);}
function cl(m){m|=mandatory;for(;;){let x=m;for(let [i,j]of arcs)if((m>>i)&1)m|=1<<j;if(m===x)return m}}
for(let i=0;i<64;i++)if((H[i]!==null)!==(cl(i)===i&&!(i&forbid)))throw Error('label closure mismatch');
if(mandatory||forbid)throw Error('control expected no fixed');
let range=Math.max(...H.filter(x=>x!==null))-Math.min(...H.filter(x=>x!==null)),P=range+1;
function pop(m){let k=0;while(m){m&=m-1;k++}return k}
let F=Array.from({length:64},(_,i)=>H[cl(i)]+P*pop(cl(i)&~i));
let extpairs=0,exttight=0,extviolations=0,extfirst=null;
for(let i=0;i<64;i++)for(let j=0;j<64;j++){extpairs++;let gap=F[i]+F[j]-F[i&j]-F[i|j];if(gap<0){extviolations++;if(!extfirst)extfirst={a:i,b:j,gap};}if(gap===0)exttight++}
return {reverse,potentials:ps.length,original_optimum:original,original_optimal_words:opt,feasible_labels:finite,label_pairs:pairs,label_tight_pairs:tight,label_violations:violations,firstFail,implications:arcs,mandatory,forbid,range,P,extension_pairs:extpairs,extension_tight_pairs:exttight,extension_violations:extviolations,extfirst,extension_optimum:Math.min(...F),best_label:best,best_word:witness[best],dist,H,F};}

console.log(JSON.stringify({ascending:control(false),descending:control(true)},null,2));
