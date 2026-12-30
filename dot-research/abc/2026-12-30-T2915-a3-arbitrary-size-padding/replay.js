function replay(){
 const A=(v,m)=>{if(!v)throw Error(m)},sqrt=n=>{if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(1){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}},abs=x=>x<0n?-x:x,d2=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n,orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),edge=(i,j)=>i<j?[i,j]:[j,i],key=e=>e.join(','),K=10n**12n;
const base=[[22000,27000],[-34011,48912],[-87822,36348],[-87825,36347],[-114004,-23265],[-117144,-34872],[-53000,-46000],[21000,-47000],[81474,-2103]].map(p=>p.map(BigInt));
const C={stocks:0,sites:0,projectionControls:0,convexTriples:0,nearestRows:0,forcedEdges:0,distinctPairChecks:0,fullLiftedRows:0,mappedImprovementChecks:0,crossingPreservationChecks:0,lengthControls:0,chainGapControls:0};
let seed=0x72931c11;function R(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function F(p){let n=p.length,es=new Map();for(let t=0;t<n;t++){let md=null;for(let s=0;s<n;s++)if(s!=t&&(md===null||d2(p[s],p[t])<md))md=d2(p[s],p[t]);for(let s=0;s<n;s++)if(s!=t&&d2(p[s],p[t])==md){let e=edge(s,t);es.set(key(e),e)}C.nearestRows++}return [...es.values()]}
function serve(p,e,s,t){return e[0]==s?d2(p[e[1]],p[t])<d2(p[s],p[t]):e[1]==s?d2(p[e[0]],p[t])<d2(p[s],p[t]):false}
function cross(p,e,f){let [i,j]=e,[k,l]=f;return orient(p[i],p[j],p[k])*orient(p[i],p[j],p[l])<0n&&orient(p[k],p[l],p[i])*orient(p[k],p[l],p[j])<0n}
function cost(p,E){let l=0n,h=0n;for(let [i,j] of E){let z=d2(p[i],p[j])*K*K,x=sqrt(z);l+=x;h+=x+(x*x==z?0n:1n)}return[l,h]}
let out=[];
for(let move of [0,1]){
 let p=base.map(v=>v.slice());if(move)p[7][0]+=1n;let f=F(p),u=[[2,4],[3,6]],c=[[2,6],[3,4],[4,6]];if(move){u.push([6,7]);c.push([6,7])}let U=cost(p,u),P=cost(p,c);
 for(let t=0;t<9;t++)if(t!=5){let pr=(p[t][0]-p[5][0])-(p[t][1]-p[5][1]),helper=pr>0n?6:4;A(pr!=0n&&serve(p,edge(5,helper),5,t),'projection sign implies forced helper');C.projectionControls++}
 A(f.some(e=>key(e)=='4,5')&&f.some(e=>key(e)=='5,6'),'two forced external attachments');
 for(let m of [1,2,3,5,10,20,40,80]){
   let Q=10000n*BigInt(m)**2n,D=Q*Q,H=10n**12n*BigInt(m)**3n,L=D*H,pp=[],map=[],groups=Array.from({length:9},()=>[]),tries=0;
   function build(){pp=[];map=[];groups=Array.from({length:9},()=>[]);for(let i=0;i<9;i++){if(i!=5){groups[i].push(pp.length);map.push(i);pp.push(p[i].map(x=>x*L));continue}
    for(let j=0;j<m;j++){let t=BigInt(j*(j+1)/2),v=[p[i][0]*D+Q*t+t*t,p[i][1]*D-Q*t+t*t].map(x=>x*H);if(move&&m>1)v=v.map(x=>x+BigInt(R()%199)-99n);groups[i].push(pp.length);map.push(i);pp.push(v)}
   }}
   for(;;){build();tries++;if(!move)break;let seen=new Set(),good=true;for(let i=0;i<pp.length;i++)for(let j=i+1;j<pp.length;j++){let z=String(d2(pp[i],pp[j]));if(seen.has(z))good=false;seen.add(z)}if(good){C.distinctPairChecks+=seen.size;break}A(tries<10,'distinct distances after perturb')}
   let N=pp.length;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++){A(orient(pp[i],pp[j],pp[k])>0n,'strict expanded convexity');C.convexTriples++}
   let ff=F(pp),expected=f.filter(e=>!e.includes(5)).map(e=>edge(groups[e[0]][0],groups[e[1]][0]));expected.push(edge(groups[4][0],groups[5][0]),edge(groups[5].at(-1),groups[6][0]));for(let j=1;j<m;j++)expected.push(edge(groups[5][j-1],groups[5][j]));
   A(ff.map(key).sort().join(';')==expected.map(key).sort().join(';'),'all and only expected forced edges');C.forcedEdges+=ff.length;
   for(let j=2;j<m;j++){A(d2(pp[groups[5][j]],pp[groups[5][j-1]])>d2(pp[groups[5][j-1]],pp[groups[5][j-2]]),'monotonic forced chain gaps');C.chainGapControls++}
   let mapEdges=E=>E.map(e=>edge(groups[e[0]][0],groups[e[1]][0])),uu=mapEdges(u),cc=mapEdges(c);
   for(let E of [uu,cc]){let es=ff.concat(E);for(let s=0;s<N;s++)for(let t=0;t<N;t++)if(s!=t){A(es.some(e=>serve(pp,e,s,t)),'full lifted navigation');C.fullLiftedRows++}}
   A(!ff.concat(cc).some((e,i,a)=>a.slice(i+1).some(f=>cross(pp,e,f))),'expanded exact plane witness');
   // Every possible expanded improvement at an un-cloned original source projects to a real strict old improvement.
   for(let s=0;s<9;s++)if(s!=5){let si=groups[s][0];for(let t=0;t<9;t++)if(t!=s)for(let ti of groups[t])for(let w=0;w<N;w++)if(w!=si){if(d2(pp[w],pp[ti])<d2(pp[si],pp[ti])){A(map[w]!=s&&d2(p[map[w]],p[t])<d2(p[s],p[t]),'strict projected row');C.mappedImprovementChecks++}}}
   // All old proper crossings persist for any choice of representatives.
   let es=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)es.push([i,j]);for(let i=0;i<es.length;i++)for(let j=i+1;j<es.length;j++)if(cross(p,es[i],es[j])){for(let a of groups[es[i][0]])for(let b of groups[es[i][1]])for(let c of groups[es[j][0]])for(let d of groups[es[j][1]]){A(cross(pp,[a,b],[c,d]),'proper crossing persists under contraction');C.crossingPreservationChecks++}}
   let eta=groups[5].map(j=>abs(pp[j][0]-p[5][0]*L)+abs(pp[j][1]-p[5][1]*L)).reduce((a,b)=>a>b?a:b);
   A(cost(pp,uu)[0]==U[0]*L||cost(pp,uu)[0]>=U[0]*L&&cost(pp,uu)[1]<=U[1]*L,'unchanged lifted residual length'); // integer-root rounding at finer scale
   let num=P[0]*L-8n*eta*K,den=U[1]*L,rat=move?1284n:14213n,div=move?1000n:10000n;A(num*div>den*rat,'arbitrary clone count rigorous residual ratio lower');C.lengthControls+=2;
   out.push({move,m,n:N,tries,scale:String(L),maxL1Displacement:[String(eta),String(L)],forced:ff.map(key),ratioLower:[String(num),String(den)]});C.stocks++;C.sites+=N;
 }
}
return{counts:C,banks:out};
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
