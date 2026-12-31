function main(){
const P=[[47582604,-5363437,26075595],[-33700976,61538637,37409597],[-58032274,-64011516,76324663],[-36004459,78465977,92701814],[-41562078,4094557,21630559],[-24323677,42542123,22919461],[-59472572,-68550395,78621492],[55039980,-3169753,29828991],[40996028,-6519614,24309082],[-28224832,44174539,26633441],[-35160528,84484491,124741683],[-18497930,40070052,20582975],[-67399944,-70586553,84273469]].map(p=>p.map(BigInt)),n=P.length,sg=x=>x<0n?-1:x>0n?1:0,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
let xy=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
let quads=[],triples=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let d=xy(i,j,k);if(!d)throw Error("projection degeneracy");triples.push([i,j,k,d]);for(let l=k+1;l<n;l++)quads.push([i,j,k,l]);}
let coeff=(i,j,k,l)=>[-xy(j,k,l),xy(i,k,l),-xy(i,j,l),xy(i,j,k)];
function det(ids,Z){return coeff(...ids).map((c,t)=>mul(R(c),Z[ids[t]])).reduce(add,R(0n))}
const T=P.map(p=>R(p[2]));function threshold(i,a,b,c){
 let d=xy(a,b,c),bary=[R(xy(b,c,i),d),R(xy(c,a,i),d),R(xy(a,b,i),d)];if(bary.some(t=>t[0]<=0n)||cmp(bary.reduce(add,R(0n)),R(1n)))throw Error("not interior");
 let h=bary.map((v,q)=>mul(v,T[[a,b,c][q]])).reduce(add,R(0n));
 for(let l=0;l<n;l++)if(![a,b,c].includes(l)){let rr=det([a,b,c,l],T);if(sg(rr[0])!==sg(d))throw Error("not strict lower supporting triangle")}
 return {i,face:[a,b,c],h,bary}
}
let A=threshold(2,4,6,8),B=threshold(9,1,4,5);
function boundary(names){
 let Z=T.slice();for(let x of names)Z[x.i]=x.h;
 let zeros=[],eta=R(1n),checked=0;
 for(let ids of quads){let d=det(ids,Z),cs=coeff(...ids),S=names.reduce((s,x)=>{let j=ids.indexOf(x.i);return s+(j<0?0n:abs(cs[j]))},0n);
 if(!d[0])zeros.push(ids);else if(S){let b=R(abs(d[0]),d[1]*2n*S);if(cmp(b,eta)<0)eta=b}
 checked++}
 let expected=names.map(x=>[x.i,...x.face].sort((a,b)=>a-b).join(",")).sort();
 if(zeros.map(x=>x.join(",")).sort().join(";")!==expected.join(";"))throw Error("unexpected boundary degeneracies");
 for(let ids of zeros){let moved=names.filter(x=>ids.includes(x.i));if(moved.length!==1)throw Error("two moving labels in zero circuit")}
 return {eta,zeros,checked}
}
let bounds=[[A],[B],[A,B]].map(boundary),eta=bounds.map(x=>x.eta).reduce((a,b)=>cmp(a,b)<0?a:b);eta=div(eta,R(2n));
function inv(Z){
 let hist=Array(n+1).fill(0),dep=Array.from({length:n},()=>Array(n).fill(n)),expo=new Set(),checks=0;
 for(let ids of quads)if(!det(ids,Z)[0])throw Error("space degeneracy");
 let M=new Set();
 for(let [i,j,k,d] of triples){let lower=[];for(let l=0;l<n;l++)if(![i,j,k].includes(l)){let rr=det([i,j,k,l],Z);if(sg(rr[0])*sg(d)<0)lower.push(l);checks++}
 for(let mask=0;mask<8;mask++){let S=[...lower,...[i,j,k].filter((_,t)=>mask>>t&1)],m=S.length;if(m===1)expo.add(S[0]);M.add(S.slice().sort((a,b)=>a-b).join(","));for(let a=0;a<m;a++)for(let b=a+1;b<m;b++){let u=S[a],v=S[b];dep[u][v]=dep[v][u]=Math.min(dep[u][v],m)}}
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)hist[dep[i][j]]++;
 let cum=hist.map((_,i)=>hist.slice(0,i+1).reduce((s,x)=>s+x,0));
 return {hist,cum,expo:[...expo].sort((a,b)=>a-b),checks,traces:M.size,capMax:cum.findIndex(x=>x===n*(n-1)/2),dep}
}
let stocks=[[],[A],[B],[A,B]].map(names=>{let Z=T.slice();for(let x of names)Z[x.i]=sub(x.h,eta);return {moved:names.map(x=>x.i),Z:Z.map(q=>q.map(String)),I:inv(Z)}});
let exp=[[4,31,58,78],[5,32,57,76],[4,31,58,78],[5,32,57,76]];
for(let [j,S] of stocks.entries()){let {I}=S;if([I.capMax,...I.cum.slice(2,5)].join(",")!==exp[j].join(","))throw Error("bad depth profiles "+j);
 let orig=stocks[0].I.expo;if(orig.some(i=>!I.expo.includes(i))||S.moved.some(i=>!I.expo.includes(i)))throw Error("exposure loss");
}
let changes=stocks.slice(1).map(S=>{let diff=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(S.I.dep[i][j]!==stocks[0].I.dep[i][j])diff.push([i,j,stocks[0].I.dep[i][j],S.I.dep[i][j]]);return diff});
return {P:P.map(p=>p.map(String)),thresholds:[A,B].map(x=>({...x,h:x.h.map(String),bary:x.bary.map(y=>y.map(String))})),bounds:bounds.map(x=>({...x,eta:x.eta.map(String)})),eta:eta.map(String),stocks:stocks.map(x=>({...x,I:Object.fromEntries(Object.entries(x.I).filter(([k])=>k!=="dep"))})),changes}
}
console.log(JSON.stringify(main(),null,2));