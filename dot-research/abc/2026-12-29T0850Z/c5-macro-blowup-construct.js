
const A=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
function engine(sizes,B0){
const B=B0.map(p=>p.map(BigInt)),g=sizes.flatMap((s,i)=>Array(s).fill(i)),P=A.map(p=>p.map(BigInt)),n=B.length,all=1<<n,pc=new Uint8Array(all);for(let m=1;m<all;m++)pc[m]=pc[m>>1]+(m&1);
if(g.length!==n||n>20)throw Error("stock");
const comb=k=>{let out=[];function f(s,a,m){if(a.length===k){out.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return out};
const abs=x=>x<0n?-x:x,norm=p=>p.reduce((s,x)=>s+x*x,0n),dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n);
function vol(A,B,C,D){let x1=B[0]-A[0],y1=B[1]-A[1],z1=B[2]-A[2],x2=C[0]-A[0],y2=C[1]-A[1],z2=C[2]-A[2],x3=D[0]-A[0],y3=D[1]-A[1],z3=D[2]-A[2];return x1*(y2*z3-z2*y3)-y1*(x2*z3-z2*x3)+z1*(x2*y3-y2*x3)}
function coeff(values){
 const m=values.length-1,fac=[1n];for(let k=1;k<=m;k++)fac.push(fac[k-1]*BigInt(k));let d=[...values],fall=[1n],c=Array(m+1).fill(0n);
 for(let k=0;k<=m;k++){let scale=d[0]*(fac[m]/fac[k]);for(let j=0;j<fall.length;j++)c[j]+=scale*fall[j];d=d.slice(1).map((x,j)=>x-d[j]);let f=Array(fall.length+1).fill(0n);for(let j=0;j<fall.length;j++){f[j]-=BigInt(k)*fall[j];f[j+1]+=fall[j]}fall=f}
 return c.map(x=>{if(x%fac[m])throw Error("noninteger interpolation");return x/fac[m]});
}
let E=2n,degree4={},degree5={},excess4=0,excess5=0;
for(let b of B)for(let x of b)if(2n*abs(x)+1n>E)E=2n*abs(x)+1n;
function leading(c,expected,which){
 let k=c.findIndex(x=>x!==0n);const hist=which===4?degree4:degree5,key=k<0?"zero":String(k);hist[key]=(hist[key]||0)+1;
 if(k<0){if(which===4)excess4++;else excess5++;return 0}
 if(k<expected)throw Error("unexpected lower degree");
 if(k>expected){if(which===4)excess4++;else excess5++}
 let tail=c.slice(k+1).reduce((s,x)=>s+abs(x),0n),need=tail/abs(c[k])+1n;if(E<need)E=need;
 return c[k]>0n?1:-1;
}
const Q4=comb(4),Q5=comb(5),D=new Map(),Dsign=new Int8Array(all);
let stocks=[],N=[];
for(let t=0n;t<=5n;t++){let X=B.map((b,i)=>P[g[i]].map((a,j)=>a+t*b[j]));stocks.push(X);N.push(X.map(norm))}
for(let [I,m] of Q4){let values=stocks.map(x=>vol(...I.map(i=>x[i]))),c=coeff(values.slice(0,4));for(let t=4;t<=5;t++)if(c.reduceRight((s,x)=>s*BigInt(t)+x,0n)!==values[t])throw Error("four interpolation");
 D.set(m,values);Dsign[m]=leading(c,4-new Set(I.map(i=>g[i])).size,4)}
const forbidden=new Uint8Array(all),cs=[];
function forbid(p,q){let rest=(all-1)^(p|q);for(let t=rest;;t=(t-1)&rest){forbidden[p|t]=1;if(!t)break}}
let ranks=0,zeroR=0;
for(let [I,m] of Q5){
 let h=stocks.map((_,t)=>I.reduce((s,i,j)=>s+(j%2?-1n:1n)*D.get(m^(1<<i))[t]*N[t][i],0n)),c=coeff(h),ng=new Set(I.map(i=>g[i])).size,r=leading(c,ng===1?5:5-ng,5);
 let p=0,q=0;for(let j=0;j<5;j++){let s=Dsign[m^(1<<I[j])]*(j%2?-1:1);if(s>0)p|=1<<I[j];if(s<0)q|=1<<I[j]}
 if(!p&&!q){ranks++;if(r!==0)throw Error("rank skip residue");continue}if(!p||!q)throw Error("invalid signs");
 if(r>=0)forbid(p,q);if(r<=0)forbid(q,p);if(!r)zeroR++;
}
let masks=[],bySize=Array(n+1).fill(0);
for(let m=0;m<all;m++)if(!forbidden[m]){masks.push(m);bySize[pc[m]]++}
const T=comb(3).map(x=>x[1]).filter(m=>!forbidden[m]),safe5=comb(5).map(x=>x[1]).filter(m=>!T.some(t=>(m&t)===t)),safe6=comb(6).map(x=>x[1]).filter(m=>!T.some(t=>(m&t)===t));
return {sizes,B:B0,E:String(E),degree4,degree5,excess4,excess5,ranks,zeroR,bySize,masks,triples:T,safe5,safe6};
}
const STOCKS=[{"sizes":[8,8],"B":[[142251,-930173,335456],[1587718,-317214,1274817],[448406,990447,-470989],[250088,-488041,-340655],[482432,569855,-558738],[-77685,-960271,1441130],[682210,801822,-536181],[600287,-980796,512300],[-676511,137226,-2266307],[992001,-31010,1042019],[-954908,42422,1174292],[743347,436446,826378],[4569866,-1040190,-590952],[810046,444707,-284651],[155159,-853520,659515],[223982,695637,358302]]},{"sizes":[10,6],"B":[[-790185,-150528,829149],[551564,-554866,1011367],[1047735,-232520,341308],[497613,-75072,-368740],[591353,-329395,1669938],[389696,-1031062,-273454],[14982,-564392,896004],[-437766,109257,522780],[374626,765423,91622],[-361990,-1387191,-679119],[-61463,256627,609560],[222671,-398158,301016],[-1345391,-436823,-670630],[-432954,727588,749321],[-844804,222236,136494],[701730,-397929,-166866]]},{"sizes":[6,5,5],"B":[[299593,-1868761,-1974704],[379402,1362997,1531536],[-622837,200970,1165954],[2938689,3243954,778256],[-761318,172703,-508095],[-598992,-577480,206947],[1065842,-516616,-977202],[795607,302737,-448254],[958618,2428489,1305682],[-4035473,291648,2063691],[-117928,822517,-586722],[723758,-370053,996816],[-1906518,-158105,840956],[-218391,1267692,-511993],[134596,-2684158,-748242],[1488716,-171013,257312]]},{"sizes":[7,5,4],"B":[[174186,-147903,-177794],[180956,-4974,2756504],[-793449,-739156,1077310],[1124552,662768,-369344],[1615639,1261122,615617],[-521685,-974062,239044],[-510370,343978,-250874],[-694956,542415,283876],[209538,-2948394,-4189],[-1600791,201136,981482],[2221387,-352870,284786],[793133,458505,799471],[1476156,-1094162,202854],[-950101,385973,-381410],[246297,-408066,1082192],[-221633,1105093,-967918]]},{"sizes":[4,4,4,4],"B":[[-1358797,-613078,645185],[18789,1695478,857293],[1201365,1368551,879318],[-1356180,1088758,-892347],[173503,-210487,68604],[-665459,-54407,-191452],[1185139,-954132,-1585859],[-858856,1793055,-270851],[910917,-668770,976685],[5480277,638048,-309973],[-2862909,641725,574681],[-1698979,259382,579842],[-201017,-191069,424933],[-353444,799642,-1270553],[-4349538,-2818888,73378],[1352745,1319345,-931023]]},{"sizes":[11,5],"B":[[372509,-774778,1120474],[-616011,194649,693522],[-627373,-582496,-887077],[367484,1336215,-327864],[380485,-310828,-836689],[-938671,-46523,-538784],[396484,-568707,-743193],[-380743,-293099,264171],[-207923,-744890,-1037063],[375885,-818351,157277],[181499,-925032,207408],[223311,1143365,53842],[415663,-528834,-309305],[324359,-281890,-273165],[514965,757526,-2233474],[-596882,1192916,-635673]]},{"sizes":[4,4,4,4],"B":[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1],[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1],[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1],[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]]}];
function summarize(Q){return {sizes:Q.sizes,B:Q.B,E:Q.E,degree4:Q.degree4,degree5:Q.degree5,excess4:Q.excess4,excess5:Q.excess5,ranks:Q.ranks,zeroR:Q.zeroR,bySize:Q.bySize,maskCount:Q.masks.length,tripleCount:Q.triples.length,safe5Count:Q.safe5.length,safe6Count:Q.safe6.length,firstSafe5:Q.safe5[0]??null,firstSafe6:Q.safe6[0]??null}}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(STOCKS.map(S=>summarize(engine(S.sizes,S.B))),null,2));