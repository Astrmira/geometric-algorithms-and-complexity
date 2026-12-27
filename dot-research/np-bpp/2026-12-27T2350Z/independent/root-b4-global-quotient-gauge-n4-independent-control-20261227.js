// Independent deterministic finite control of global signed submodularity recognition.
// Four variables, bounded abstract 2CNF constraints, integer pair coefficients.
// Compare quotient pair parity criterion against direct extended submodularity on all assignments.
const N=4;let seed=123456789;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
let samples=0,gaugeChecks=0,un=0,aliases=0;const pair=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)pair.push([i,j]);const bit=(x,i)=>(x>>i)&1;
for(let trial=0;trial<2000;trial++){
 const clauses=[];for(let k=0;k<1+rng()%12;k++){const [i,j]=pair[(rng()>>>8)%pair.length];clauses.push([i,j,(rng()>>>20)&3]);}
 const F=Array.from({length:1<<N},(_,i)=>i).filter(x=>clauses.every(([i,j,m])=>((bit(x,i)<<1)|bit(x,j))!==m));if(!F.length)continue;
 const weights=pair.map(()=>((rng()>>>16)%5)-2);
 const forced=new Set(Array.from({length:N},(_,i)=>i).filter(i=>F.every(x=>bit(x,i)===bit(F[0],i))));
 const map=Array(N).fill(null);let classes=0;
 for(let i=0;i<N;i++)if(!forced.has(i)&&map[i]===null){map[i]=[classes,0];for(let j=i+1;j<N;j++)if(!forced.has(j)&&map[j]===null){const p=bit(F[0],i)^bit(F[0],j);if(F.every(x=>(bit(x,i)^bit(x,j))===p))map[j]=[classes,p];}classes++;}
 if(classes<N-forced.size)aliases++;
 const W=Array.from({length:classes},()=>Array(classes).fill(0));
 for(let k=0;k<pair.length;k++){let [i,j]=pair[k];if(!map[i]||!map[j])continue;let [a,p]=map[i],[b,q]=map[j];if(a===b)continue;if(a>b)[a,b]=[b,a];W[a][b]+=weights[k]*((p^q)?-1:1);}
 const masks=[];for(let i=0;i<classes;i++)for(let j=i+1;j<classes;j++){
 let ri=map.findIndex(a=>a?.[0]===i),rj=map.findIndex(a=>a?.[0]===j);const p=new Set(F.map(x=>2*(bit(x,ri)^map[ri][1])+(bit(x,rj)^map[rj][1])));
 if(p.size===3){const missing=[0,1,2,3].find(v=>!p.has(v));masks.push([ri,rj,1^((missing>>1)^(missing&1))^map[ri][1]^map[rj][1]]);}
 else if(p.size===4&&W[i][j]!==0)masks.push([ri,rj,Number(W[i][j]>0)^map[ri][1]^map[rj][1]]);
 else if(p.size!==4)throw Error("quotient wrong");
 }
 const f=x=>pair.reduce((s,[i,j],k)=>s+weights[k]*bit(x,i)*bit(x,j),0);const Fset=new Set(F);let any=false;
 for(let g=0;g<(1<<N);g++){
 const gaugeCons=map.every((a,i)=>!a||((bit(g,i)^bit(g,map.findIndex(z=>z?.[0]===a[0])))===a[1]));const pred=gaugeCons&&masks.every(([i,j,p])=>(bit(g,i)^bit(g,j))===p);
 let actual=true;for(let x of F)for(let y of F){const s=((x^g)&(y^g))^g,t=((x^g)|(y^g))^g;if(!Fset.has(s)||!Fset.has(t)||f(s)+f(t)>f(x)+f(y)){actual=false;break;}}
 if(pred!==actual)throw Error(JSON.stringify({F,weights,g,pred,actual,map,masks}));gaugeChecks++;any||=actual;
 } samples++;if(!any)un++;
}
console.log(JSON.stringify({samples,gaugeChecks,un,aliases}));
