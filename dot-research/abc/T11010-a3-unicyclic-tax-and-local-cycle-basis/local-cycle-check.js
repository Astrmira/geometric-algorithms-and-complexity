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

let out={stocks:0,graphs:0,graphCycles:0,nonGabriel:0,witnessPaths:0,shortCycleVertices:0,shortCycleEdges:0,basis:0,dependent:0,coverChecks:0,scaleChecks:0,componentChecks:0,maxBeta:0};
function check(P,E){let n=P.length,m=E.length,beta=m-n+1;out.graphs++;out.graphCycles+=beta;out.maxBeta=Math.max(out.maxBeta,beta);
let id=Array.from({length:n},()=>Array(n).fill(-1)),adj=Array.from({length:n},()=>[]);for(let i=0;i<m;i++){let[a,b]=E[i];id[a][b]=id[b][a]=i;adj[a].push(b);adj[b].push(a);}
let ss=[];for(let i=0;i<m;i++){let[s,u]=E[i],L=d2(P,s,u),a=P.findIndex((_,v)=>v!==s&&v!==u&&d2(P,s,v)+d2(P,u,v)<=L);if(a<0)continue;out.nonGabriel++;
function walk(target){let p=[a];while(p[p.length-1]!==target){let v=p[p.length-1],w=adj[v].find(w=>d2(P,w,target)<d2(P,v,target));assert(w!==undefined,"nav path");assert(id[v][w]!==i&&d2(P,w,target)<L,"small path");p.push(w);assert(p.length<=n,"finite path");}out.witnessPaths++;return p;}
let p=walk(s),q=walk(u),adj2=Array.from({length:n},()=>[]);for(let a of[p,q])for(let j=1;j<a.length;j++){adj2[a[j-1]].push(a[j]);adj2[a[j]].push(a[j-1]);}
let pred=Array(n).fill(-1),queue=[s];pred[s]=s;while(queue.length){let v=queue.shift();for(let w of adj2[v])if(pred[w]<0){pred[w]=v;queue.push(w);}}
assert(pred[u]>=0,"union connect");let path=[u];while(path[path.length-1]!==s)path.push(pred[path[path.length-1]]);
let v=1n<<BigInt(i);for(let j=1;j<path.length;j++){let x=path[j-1],y=path[j];assert(id[x][y]>=0&&id[x][y]!==i,"path edge");v|=1n<<BigInt(id[x][y]);assert(d2(P,x,y)<4*L,"local edge");out.shortCycleEdges++;}
assert(path.every(x=>d2(P,x,s)<L||d2(P,x,u)<L),"union");
for(let x of path)for(let y of path){assert(d2(P,x,y)<=9*L,"local diameter");out.shortCycleVertices++;}
ss.push({i,L,v,path});}
ss.sort((a,b)=>a.L-b.L||a.i-b.i);
let basis=new Map(),ret=[],union=0n,loops=0;
for(let S of ss){let w=S.v;while(w){let b=w.toString(2).length-1;if(!basis.has(b)){basis.set(b,w);ret.push(S);union|=S.v;out.basis++;break;}w^=basis.get(b);}if(!w)out.dependent++;
assert(ret.length<=beta,"rank");assert(union>>BigInt(S.i)&1n,"covered e");out.coverChecks++;
for(let T of ss.slice(0,++loops))if(T.L<=S.L)assert((T.v&~union)===0n,"covered whole cycle");
for(let T of ret)assert(T.L<=S.L,"scale");out.scaleChecks+=ret.length;
let p=Array.from({length:n},(_,i)=>i);function root(i){while(p[i]!==i)i=p[i];return i;}
for(let i=0;i<m;i++)if((union>>BigInt(i))&1n){let[a,b]=E[i];p[root(a)]=root(b);}
for(let a=0;a<n;a++)for(let b=0;b<a;b++)if(root(a)===root(b)){assert(d2(P,a,b)<=9*beta*beta*S.L,"component scale");out.componentChecks++;}
}
}
let special=[{P:[[0,0],[2,1],[2,0],[0,1]],E:[[0,1],[1,2],[2,3],[3,0]]},{P:[[21,7],[27,29],[13,26],[12,27],[10,2],[11,20],[22,5]],E:[[2,3],[0,6],[2,5],[0,4],[1,2],[5,6],[0,3]]}];for(let{P,E}of special){out.stocks++;check(P,E);}
for(let r=0;r<500;r++){let P=stock(5+rand(10),rand),B=prepare(P);out.stocks++;for(let mode=0;mode<6;mode++)check(P,sample(P,B,mode));}
console.log(JSON.stringify(out,null,2));