function orient(P,a,b,c){return (P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function crossing(P,a,b,c,d){return a!==c&&a!==d&&b!==c&&b!==d&&orient(P,a,b,c)*orient(P,a,b,d)<0&&orient(P,c,d,a)*orient(P,c,d,b)<0;}
function d2(P,a,b){return(P[a][0]-P[b][0])**2+(P[a][1]-P[b][1])**2;}
function seedRand(seed0){let seed=seed0;return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
function stock(n,rand){let P=[];while(P.length<n){let q=[rand(41)-20,rand(41)-20],k=P.length;if(P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!orient(P,a,b,k))ok=false;if(!ok)P.pop();}return P;}
function make(P){
 let n=P.length,E=[],id=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=0;b<a;b++){id[a][b]=id[b][a]=E.length;E.push([a,b]);}
 let X=E.map(([a,b])=>E.reduce((m,[c,d],j)=>crossing(P,a,b,c,d)?m|(1n<<BigInt(j)):m,0n)),rows=[];
 for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let H=0n;for(let u=0;u<n;u++)if(u!==s&&d2(P,u,t)<d2(P,s,t))H|=1n<<BigInt(id[s][u]);rows.push({s,t,H});}
 let maskBad=m=>rows.some(r=>!(r.H&~m)),good=[];let tests=0,sideTests=0,naiveFalse=0;
 for(let e=0;e<E.length;e++){
  let [a,b]=E[e],ok1=true,ok2=true,naive=true,elen=d2(P,a,b);
  for(let v=0;v<n;v++)for(let t=0;t<n;t++)if(v!==t&&v!==a&&v!==b&&t!==a&&t!==b){let weak=Math.min(d2(P,a,t),d2(P,b,t))>=d2(P,v,t);
   if(crossing(P,a,b,v,t)&&weak)ok1=false;
   if(orient(P,a,b,v)*orient(P,a,b,t)<0&&weak){naive=false;let f=(P[t][0]-P[a][0])*(P[b][0]-P[a][0])+(P[t][1]-P[a][1])*(P[b][1]-P[a][1]);if(f>0&&f<elen)ok2=false;}tests++;}
  if(ok1!==ok2||ok1===maskBad(X[e]))throw Error('single criterion '+JSON.stringify({P,e:E[e],ok1,ok2,bad:maskBad(X[e])}));if(ok1&&!naive)naiveFalse++;good[e]=ok1;sideTests++;
 }
 return {P,n,E,id,X,rows,good,maskBad,tests,sideTests,naiveFalse};
}
function sampleSets(B,rand,count){let {E,X,good,maskBad}=B,sets=[[]];function add(allow){let p=E.map((_,i)=>i);for(let j=p.length-1;j>0;j--){let k=rand(j+1);[p[j],p[k]]=[p[k],p[j]];}let q=[],qmask=0n;for(let e of p)if(allow(e)&&!(qmask&X[e])&&rand(3)){q.push(e);qmask|=1n<<BigInt(e);}return q;}
 for(let k=0;k<count;k++){sets.push(add(()=>true));sets.push(add(e=>good[e]));}
 let seen=new Set();return sets.filter(S=>{let k=S.slice().sort((a,b)=>a-b).join(',');if(seen.has(k))return false;seen.add(k);return true;});}
function incircle(P,a,b,c,d){let [dx,dy]=P[d].map(BigInt),v=[a,b,c].map(i=>{let x=BigInt(P[i][0])-dx,y=BigInt(P[i][1])-dy;return[x,y,x*x+y*y];});let A=v[0],B=v[1],C=v[2];let det=A[0]*(B[1]*C[2]-B[2]*C[1])-A[1]*(B[0]*C[2]-B[2]*C[0])+A[2]*(B[0]*C[1]-B[1]*C[0]);return orient(P,a,b,c)>0?det:-det;}
function triangulate(B,S,rand){let {P,E,X,n,id}=B,C=S.reduce((m,e)=>m|1n<<BigInt(e),0n),T=C;let order=E.map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=rand(i+1);[order[i],order[j]]=[order[j],order[i]];}for(let e of order)if(!(T&X[e]))T|=1n<<BigInt(e);
 function faces(){let F=[];for(let a=0;a<n;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++){if(!(T>>BigInt(id[a][b])&1n)||!(T>>BigInt(id[a][c])&1n)||!(T>>BigInt(id[b][c])&1n))continue;let ok=true;for(let v=0;v<n;v++)if(v!==a&&v!==b&&v!==c){let x=orient(P,a,b,v),y=orient(P,b,c,v),z=orient(P,c,a,v);if(x>0&&y>0&&z>0||x<0&&y<0&&z<0){ok=false;break;}}if(ok)F.push([a,b,c]);}return F;}
 let flips=0,zero=0;for(;;){let F=faces(),changed=false;for(let e=0;e<E.length;e++)if((T>>BigInt(e)&1n)&&!(C>>BigInt(e)&1n)){let [a,b]=E[e],I=F.filter(f=>f.includes(a)&&f.includes(b));if(I.length!==2)continue;let c=I[0].find(x=>x!==a&&x!==b),d=I[1].find(x=>x!==a&&x!==b);if(!crossing(P,a,b,c,d))continue;let ic=incircle(P,a,b,c,d);if(ic===0n)zero++;if(ic>0n){T=(T&~(1n<<BigInt(e)))|(1n<<BigInt(id[c][d]));flips++;changed=true;break;}}
  if(!changed)return {T,F,flips,zero};if(flips>10000)throw Error('flip loop');
 }}
function wedgeTest(B,S,D,rand){let {P,E,X,id,n,rows}=B,blocked=S.reduce((m,e)=>m|X[e],0n),{T,F}=D,wedges=0,qTests=0,rowsGood=0,rowsBad=0,strict=0,zero=0;
 for(let s=0;s<n;s++)for(let u=0;u<n;u++)if(u!==s&&!(blocked>>BigInt(id[s][u])&1n)&&!(T>>BigInt(id[s][u])&1n)){
   let f=F.find(f=>{if(!f.includes(s))return false;let [a,b]=f.filter(v=>v!==s),z=orient(P,s,a,b);if(z<0)[a,b]=[b,a];return orient(P,s,a,u)>0&&orient(P,s,u,b)>0;});if(!f)throw Error('wedge absent');
   let [a,b]=f.filter(v=>v!==s);if(orient(P,s,a,b)<0)[a,b]=[b,a];
   let den=BigInt(orient(P,s,a,b)),A=BigInt(orient(P,s,u,b)),Bnum=BigInt(orient(P,s,a,u)),gap=den*BigInt(d2(P,s,u))-A*BigInt(d2(P,s,a))-Bnum*BigInt(d2(P,s,b));if(gap<0n)throw Error('wedge gap');
   wedges++;if(gap===0n)zero++;else strict++;
 }
 for(let r of rows){let visible=!!(r.H&~blocked),tri=!!(r.H&T);if(visible!==tri)throw Error('station row');rowsGood+=visible?1:0;rowsBad+=visible?0:1;}
 for(let k=0;k<20;k++){let t=[rand(121)-60,rand(121)-60];let dd=(s)=>(P[s][0]-t[0])**2+(P[s][1]-t[1])**2;for(let s=0;s<n;s++){let vis=false,tri=false;for(let u=0;u<n;u++)if(u!==s&&dd(u)<dd(s)){if(!(blocked>>BigInt(id[s][u])&1n))vis=true;if(T>>BigInt(id[s][u])&1n)tri=true;}
   if(vis!==tri)throw Error('external row');qTests++;}}
 return {wedges,qTests,rowsGood,rowsBad,strict,zero};}
function H(p){return [BigInt(p[0]),BigInt(p[1]),1n];}
function detH(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}
function inTri(T,q,strict){let d=detH(...T),A=detH(T[0],T[1],q)*d,B=detH(T[1],T[2],q)*d,C=detH(T[2],T[0],q)*d;return strict?A>0n&&B>0n&&C>0n:A>=0n&&B>=0n&&C>=0n;}
function ratCross(a,b,c,d){return BigInt(a[0]-b[0])*BigInt(c[1]-d[1])-BigInt(a[1]-b[1])*BigInt(c[0]-d[0]);}
function hit(P,s,u,a,b){let den=ratCross(P[u],P[s],P[b],P[a]),num=ratCross(P[a],P[s],P[b],P[a]);if(den<0n){den=-den;num=-num;}
 if(!(num>0n&&num<den))throw Error('intersection param');return {t:num,D:den,P:[BigInt(P[s][0])*den+BigInt(P[u][0]-P[s][0])*num,BigInt(P[s][1])*den+BigInt(P[u][1]-P[s][1])*num,den]};}
function firstHit(B,S,s,u){let best=null;for(let k of S){let [a,b]=B.E[k];if(crossing(B.P,s,u,a,b)){let h=hit(B.P,s,u,a,b);if(!best||h.t*best.D<best.t*h.D)best={...h,a,b};}}return best;}
function sqdistH(P,s,Q){let dx=Q[0]-BigInt(P[s][0])*Q[2],dy=Q[1]-BigInt(P[s][1])*Q[2];return [dx*dx+dy*dy,Q[2]*Q[2]];}
function shrinkAll(B,S){
 let {P,n}=B,starts=0,steps=0,maxSteps=0,lengthChecks=0,kStrict=0;
 for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)for(let u=0;u<n;u++)if(u!==s&&d2(P,u,t)<d2(P,s,t)){
  let h=firstHit(B,S,s,u);if(!h)continue;starts++;
  let v=[h.a,h.b].find(a=>d2(P,a,t)<d2(P,s,t));if(v===undefined)throw Error('no improving blocker endpoint');
  let T=[H(P[s]),h.P,H(P[v])],T0=T,count=T=>P.filter(p=>inTri(T,H(p),false)).length,old=count(T),c=1,sa0=d2(P,s,v),[spN,spD]=sqdistH(P,s,h.P);
  if(detH(...T)===0n||old<2)throw Error('start triangle');
  for(;;){h=firstHit(B,S,s,v);if(!h)break;
   let y=[h.a,h.b].filter(y=>inTri(T,H(P[y]),true));if(y.length!==1)throw Error('nested vertex');
   let z=y[0],N=[H(P[s]),h.P,H(P[z])];if(!N.every(p=>inTri(T,p,false))||inTri(N,H(P[v]),false)||count(N)>=old||d2(P,z,t)>=d2(P,s,t))throw Error('shrink');
   kStrict++;T=N;old=count(T);v=z;c++;if(c>n)throw Error('no finish');
  }
  if(!inTri(T0,H(P[v]),false)||d2(P,v,t)>=d2(P,s,t)||BigInt(d2(P,s,v))*spD>spN&&d2(P,s,v)>sa0)throw Error('final length');
  lengthChecks++;steps+=c;maxSteps=Math.max(maxSteps,c);
 }
 return {starts,steps,maxSteps,lengthChecks,kStrict};
}



const assert=(q,m)=>{if(!q)throw Error(m||"assert")};const rand=seedRand(43594873);function prepare(P){const n=P.length,E=[],rows=[];let all=0n;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}
const cover=E.map(e=>rows.reduce((m,[s,t],k)=>e.includes(s)&&d2(P,e[0]===s?e[1]:e[0],t)<d2(P,s,t)?m|1n<<BigInt(k):m,0n));return {E,rows,all,cover};}
function sample(P,B,mode){let order=B.E.map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=rand(i+1);[order[i],order[j]]=[order[j],order[i]];}
if(mode===0)order.sort((i,j)=>d2(P,...B.E[j])-d2(P,...B.E[i]));
if(mode===1)order.sort((i,j)=>d2(P,...B.E[i])-d2(P,...B.E[j]));
let F=order.slice();for(let e of order){let m=F.filter(f=>f!==e).reduce((q,f)=>q|B.cover[f],0n);if(m===B.all)F=F.filter(f=>f!==e);}
return F.map(i=>B.E[i]);}


let out={stocks:0,graphs:0,beta:0,blocks:0,chains:0,junctions:0,cycleBlocks:0,maxChains:0,maxCenters:0,centerBalls:0,chainVertices:0,ballQueries:0,chainTargets:0,nonGabriel:0,scaleChecks:0,transitionChecks:0,maxNonGabPerChain:0,maxBeta:0,maxTransitions:0,maxRuns:0,tiedGraphs:0};
function comp(n,es){let p=Array.from({length:n},(_,i)=>i);function root(i){while(p[i]!==i)i=p[i];return i;}for(let[a,b]of es)p[root(a)]=root(b);return p.map(root);}
function check(P,E){let n=P.length,beta=E.length-n+1;out.graphs++;out.beta+=beta;out.maxBeta=Math.max(out.maxBeta,beta);
 if(new Set(P.flatMap((_,i)=>P.slice(i+1).map((_,j)=>d2(P,i,i+j+1)))).size<n*(n-1)/2)out.tiedGraphs++;
 let br=E.filter((e,i)=>new Set(comp(n,E.filter((_,j)=>j!==i))).size>1),non=E.filter(e=>!br.includes(e)),p=comp(n,non),B=[...new Set(p)].map(k=>p.map((v,i)=>v===k?i:-1).filter(i=>i>=0));
 let bsum=0,chsum=0;
 for(let C of B){if(C.length===1)continue;out.blocks++;
  let es=non.filter(e=>e.every(v=>C.includes(v))),betaC=es.length-C.length+1;bsum+=betaC;let adj=Array.from({length:n},()=>[]);for(let i=0;i<es.length;i++)for(let v of es[i])adj[v].push(i);assert(C.every(v=>adj[v].length>=2),"min degree");
  let J=C.filter(v=>adj[v].length>=3);let chains=[],used=new Set();
  if(!J.length){out.cycleBlocks++;assert(betaC===1,"cycle rank");J=[C[0]];}
  else{out.junctions+=J.length;assert(J.length<=2*betaC-2,"junction bound");}
  for(let a of J)for(let i of adj[a])if(!used.has(i)){let path=[a],e=i,v=a,eds=[];
    for(;;){assert(!used.has(e),"reuse chain edge");used.add(e);eds.push(e);let w=es[e].find(x=>x!==v);path.push(w);if(J.includes(w))break;assert(adj[w].length===2,"internal degree");e=adj[w].find(j=>j!==e);v=w;}
    chains.push({path,eds});
  }
  assert(used.size===es.length,"all core edges");assert(chains.length<=3*betaC,"chain bound");out.chains+=chains.length;chsum+=chains.length;out.maxChains=Math.max(out.maxChains,chains.length);
  for(let K of chains){let {path,eds}=K,D2=Math.max(...path.flatMap(a=>path.map(b=>d2(P,a,b))));assert(D2>0,"diam");out.chainVertices+=path.length;
   for(let t of C)for(let i=1;i<path.length-1;i++)if(path[i]!==t){assert(d2(P,path[i-1],t)<d2(P,path[i],t)||d2(P,path[i+1],t)<d2(P,path[i],t),"no valley");out.chainTargets++;}
   let centers=[];for(let v of path)if(centers.every(w=>49*d2(P,v,w)>D2))centers.push(v);
   assert(centers.length>=1&&centers.length<=225,"packing");out.centerBalls+=centers.length;out.maxCenters=Math.max(out.maxCenters,centers.length);
   let cover=Array(eds.length).fill(false);
   for(let t of centers){let bits=path.map(v=>49*d2(P,v,t)<=D2),runs=bits.reduce((k,v,i)=>k+(v&&(!i||!bits[i-1])?1:0),0),trans=bits.reduce((k,v,i)=>k+(i&&v!==bits[i-1]?1:0),0);assert(runs<=3&&trans<=4,"ball runs");out.ballQueries++;out.maxRuns=Math.max(out.maxRuns,runs);out.maxTransitions=Math.max(out.maxTransitions,trans);
      for(let i=0;i<eds.length;i++)if(bits[i]!==bits[i+1])cover[i]=true;
   }
   let ng=0;
   for(let k=0;k<eds.length;k++){let[a,b]=es[eds[k]],L2=d2(P,a,b),w=C.find(v=>v!==a&&v!==b&&d2(P,v,a)+d2(P,v,b)<=L2);if(w===undefined)continue;ng++;out.nonGabriel++;assert(9*L2>=D2,"chain smallness");out.scaleChecks++;assert(cover[k],"long edge ball crossing");out.transitionChecks++;}
   assert(ng<=4*centers.length&&ng<=900,"per chain count");out.maxNonGabPerChain=Math.max(out.maxNonGabPerChain,ng);
  }
 }
 assert(bsum===beta&&chsum<=3*beta,"global rank and chains");
}
for(let r=0;r<600;r++){let P=stock(5+rand(12),rand),B=prepare(P);out.stocks++;for(let mode=0;mode<6;mode++)check(P,sample(P,B,mode));}
console.log(JSON.stringify(out,null,2));