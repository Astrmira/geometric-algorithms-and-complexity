function orient(P,a,b,c){return (P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function crossing(P,a,b,c,d){return a!==c&&a!==d&&b!==c&&b!==d&&orient(P,a,b,c)*orient(P,a,b,d)<0&&orient(P,c,d,a)*orient(P,c,d,b)<0;}
function d2(P,a,b){return(P[a][0]-P[b][0])**2+(P[a][1]-P[b][1])**2;}
function seedRand(seed0){let seed=seed0;return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
function stock(n,rand){let P=[];while(P.length<n){let q=[rand(41)-20,rand(41)-20],k=P.length;if(P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!orient(P,a,b,k))ok=false;if(!ok)P.pop();}return P;}

const rand=seedRand(900175);
function comp(n,es){let p=Array.from({length:n},(_,i)=>i);function root(i){while(p[i]!==i)i=p[i];return i;}for(let [a,b]of es){a=root(a);b=root(b);p[a]=b;}return p.map(root);}
function prepare(P){const n=P.length,E=[],rows=[];let all=0n;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}
const cover=E.map(e=>rows.reduce((m,[s,t],k)=>e.includes(s)&&d2(P,e[0]===s?e[1]:e[0],t)<d2(P,s,t)?m|1n<<BigInt(k):m,0n));return {E,rows,all,cover};}
function sample(P,B,mode){let order=B.E.map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=rand(i+1);[order[i],order[j]]=[order[j],order[i]];}
if(mode===0)order.sort((i,j)=>d2(P,...B.E[j])-d2(P,...B.E[i]));
if(mode===1)order.sort((i,j)=>d2(P,...B.E[i])-d2(P,...B.E[j]));
let F=order.slice();for(let e of order){let m=F.filter(f=>f!==e).reduce((q,f)=>q|B.cover[f],0n);if(m===B.all)F=F.filter(f=>f!==e);}
return F.map(i=>B.E[i]);}



const A=(q,s)=>{if(!q)throw Error(s||"assert")},key=(a,b)=>a<b?a+","+b:b+","+a;
const Z=x=>BigInt(x),vec=(a,b)=>[Z(a[0])-Z(b[0]),Z(a[1])-Z(b[1])],crossV=(a,b)=>a[0]*b[1]-a[1]*b[0],sg=a=>a>0n?1:a<0n?-1:0,oriB=(a,b,c)=>sg(crossV(vec(b,a),vec(c,a))),sqB=(a,b)=>{let u=vec(a,b);return u[0]*u[0]+u[1]*u[1]},lt=(a,b)=>a<b;
function first(P,base,s,h){let v=vec(P[h],P[s]),best;for(let e of base)if(crossing(P,s,h,...e)){let w=vec(P[e[1]],P[e[0]]),num=crossV(vec(P[e[0]],P[s]),w),den=crossV(v,w);if(den<0n){den=-den;num=-num;}A(num>0n&&num<den,"proper param");if(!best||num*best.den<best.num*den)best={e,num,den,p:[Z(P[s][0])*den+v[0]*num,Z(P[s][1])*den+v[1]*num]};}return best}
function visible(P,E,s,h){return !E.some(e=>crossing(P,s,h,...e));}
function sweep(P,E,s,hit,w){let {p,den}=hit,Q=P.map(x=>x.map(v=>Z(v)*den)),X=Q[s],W=Q[w],g=oriB(X,p,W);A(g,"wedge strict");let best=-1;for(let i=0;i<Q.length;i++)if(i!==s&&[oriB(X,p,Q[i]),oriB(p,W,Q[i]),oriB(W,X,Q[i])].every(x=>!x||x===g)){if(best<0||g*oriB(X,Q[i],Q[best])>0||!oriB(X,Q[i],Q[best])&&sqB(X,Q[i])<sqB(X,Q[best]))best=i;}
A(best>=0&&visible(P,E,s,best),"sweep visible");return best}
function lenAdd(a,b,c){a=Z(a);b=Z(b);c=Z(c);return a<=b+c||(a-b-c)*(a-b-c)<=4n*b*c;}
const out={stocks:0,graphs:0,bridges:0,tieGraphs:0,unpaidRows:0,globalCandidates:0,firstP0Blockers:0,firstBlockerBridge:0,firstBlockerInternal:0,gateTransfers:0,gateSourceTargetSideA:0,gateSourceTargetSideB:0,gateVisible:0,gateBlocked:0,gateBlockerBridge:0,gateBlockerInternal:0,gateVoronoiTests:0,gateInsideEndpointTests:0,gateShortChecks:0,globalBudgetChecks:0,maxSquaredGateRatio:0,blockedExamples:[],bridgedExamples:[]};
function check(P,G){const n=P.length,B=prepare(P),all=G.reduce((s,e)=>s|B.cover[B.E.findIndex(f=>key(...f)===key(...e))],0n);A(all===B.all,"nav");
let bridges=G.filter((e,i)=>new Set(comp(n,G.filter((_,j)=>i!==j))).size>1),BC=bridges.map(e=>({e,part:comp(n,G.filter(f=>f!==e))})),internal=G.filter(e=>!bridges.includes(e)),part=comp(n,internal),base=bridges.concat(internal.filter(([a,b])=>!P.some((_,w)=>w!==a&&w!==b&&part[w]===part[a]&&d2(P,w,a)+d2(P,w,b)<=d2(P,a,b))));
let F=B.E.filter(([a,b])=>!P.some((_,w)=>w!==a&&d2(P,a,w)<d2(P,a,b))||!P.some((_,w)=>w!==b&&d2(P,b,w)<d2(P,a,b))),Fkeys=new Set(F.map(e=>key(...e)));
A(F.every(e=>base.some(f=>key(...f)===key(...e))),"F retention");
out.graphs++;out.bridges+=bridges.length;if(P.some((_,s)=>F.filter(e=>e.includes(s)).filter(e=>!P.some((_,w)=>w!==s&&d2(P,s,w)<d2(P,...e))).length>1))out.tieGraphs++;
let budget=G.filter(e=>!Fkeys.has(key(...e))).reduce((a,e)=>a+Math.ceil(Math.sqrt(d2(P,...e))),0);
for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t&&!base.some(e=>e.includes(s)&&d2(P,e.find(v=>v!==s),t)<d2(P,s,t))){out.unpaidRows++;
let helpers=P.map((_,h)=>h).filter(h=>h!==s&&d2(P,h,t)<d2(P,s,t)&&visible(P,F,s,h));A(helpers.length,"global helper");let R2=Math.min(...helpers.map(h=>d2(P,s,h))),best;
for(let h0 of helpers){let h=h0;out.globalCandidates++;let hit=first(P,base,s,h);
if(hit){A(!Fkeys.has(key(...hit.e)),"forced crossed");out.firstP0Blockers++;out[bridges.includes(hit.e)?"firstBlockerBridge":"firstBlockerInternal"]++;
let w=hit.e.find(w=>d2(P,w,t)<d2(P,s,t));A(w!==undefined,"base admissible inheritance");let y=sweep(P,base,s,hit,w);A(d2(P,y,t)<d2(P,s,t)&&lenAdd(d2(P,s,y),d2(P,s,h),d2(P,...hit.e)),"first contact bound");h=y;}
let v=h;
if(part[h]!==part[s]){
out.gateTransfers++;let ex=BC.filter(o=>o.e.some(a=>part[a]===part[s])&&o.part[s]!==o.part[h]);A(ex.length===1,"gate unique");let o=ex[0],p=o.e.find(a=>part[a]===part[s]),b=o.e.find(a=>a!==p);A(p!==s&&d2(P,p,t)<d2(P,s,t)&&d2(P,p,h)<d2(P,s,h)&&d2(P,s,p)<d2(P,s,b)&&d2(P,s,b)<=d2(P,s,h),"gate dominance and inward length");out[o.part[t]===o.part[s]?"gateSourceTargetSideA":"gateSourceTargetSideB"]++;
for(let a=0;a<n;a++)if(a!==p&&o.part[a]===o.part[s]){A(d2(P,p,h)<d2(P,a,h),"strict gate Voronoi A");out.gateVoronoiTests++;}
let gh=first(P,base,s,p);v=p;
if(!gh){out.gateVisible++;}else{
out.gateBlocked++;let f=gh.e,isBridge=bridges.includes(f);out[isBridge?"gateBlockerBridge":"gateBlockerInternal"]++;A(f!==o.e&&f.some(a=>part[a]===part[s])&&(!isBridge||f.every(a=>o.part[a]===o.part[s]))&&(!isBridge?f.every(a=>part[a]===part[s]):true),"blocker scope");
A(!crossing(P,p,h,...f),"gate ray avoids blocker");let tr=orient(P,s,p,h);A(tr!==0,"nondeg gate triangle");let inside=w=>[orient(P,s,p,w),orient(P,p,h,w),orient(P,h,s,w)].every(z=>z*tr>0);let W=f.filter(inside);A(W.length===1&&part[W[0]]===part[s],"gate inside endpoint");out.gateInsideEndpointTests++;v=sweep(P,base,s,gh,W[0]);
let rec={P,G,s,t,h0,h,p,b,f,w:W[0],v};if(out.blockedExamples.length<6)out.blockedExamples.push(rec);if(isBridge&&out.bridgedExamples.length<3)out.bridgedExamples.push(rec);
}
A(part[v]===part[s]&&visible(P,base,s,v)&&d2(P,v,t)<d2(P,s,t)&&d2(P,s,v)<d2(P,s,h),"gate internal visible strictly shorter");out.gateShortChecks++;out.maxSquaredGateRatio=Math.max(out.maxSquaredGateRatio,d2(P,s,v)/d2(P,s,h));}
A(part[v]===part[s]&&visible(P,base,s,v)&&d2(P,v,t)<d2(P,s,t),"global converted row");if(d2(P,s,h0)===R2){A(lenAdd(d2(P,s,v),R2,budget*budget),"global budget");out.globalBudgetChecks++;best=v;}
}
A(best!==undefined,"shortest helper transferred");let PH=P.map((_,h)=>h).filter(h=>h!==s&&d2(P,h,t)<d2(P,s,t)&&visible(P,base,s,h)),r0=Math.min(...PH.map(h=>d2(P,s,h)));A(PH.filter(h=>d2(P,s,h)===r0).every(h=>part[h]===part[s]),"all shortest base-visible internal");out.shortestInternalRows=(out.shortestInternalRows||0)+1;
}}
for(let z=0;z<600;z++){let P=stock(5+z%9,rand),B=prepare(P);out.stocks++;for(let mode=0;mode<4;mode++){let G=sample(P,B,mode%3);if(mode===3){let left=B.E.filter(e=>!G.some(f=>key(...f)===key(...e)));if(left.length)G.push(left[rand(left.length)]);}check(P,G);}}
console.log(JSON.stringify(out,null,2));