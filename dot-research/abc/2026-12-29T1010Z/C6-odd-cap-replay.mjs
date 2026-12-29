// Node 18+. Exact cellular maps, duals, cofacial counts, connectivity and cyclic 3-cover color propagation.
const ok=(x,s)=>{if(!x)throw Error(s)},mod=(x,m)=>(x%m+m)%m,ek=(a,b)=>a<b?a+","+b:b+","+a,tk=t=>[...t].sort((x,y)=>x-y).join(",");
let cutChecks=0,pairChecks=0,mapChecks=0,coverFaces=0,coverEdges=0;
function edgeMap(F){let E=new Map();F.forEach((t,i)=>{ok(t.length>=3&&new Set(t).size===t.length,"face simple");for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],k=ek(a,b);if(!E.has(k))E.set(k,[]);E.get(k).push({a,b,i});}});return E}
function orient(F){let E=edgeMap(F),sign=Array(F.length).fill(0);sign[0]=1;let q=[0];for(let k=0;k<q.length;k++){let i=q[k],t=F[i];for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],e=E.get(ek(a,b));if(e.length===1)continue;ok(e.length===2,"edge manifold");let f=e.find(z=>z.i!==i),want=sign[i]*(f.a===a?-1:1);if(sign[f.i])ok(sign[f.i]===want,"orientation");else{sign[f.i]=want;q.push(f.i)}}}ok(q.length===F.length,"dual connected");return F.map((t,i)=>sign[i]>0?t.slice():t.slice().reverse())}
function graph(F){let E=edgeMap(F),V=[...new Set(F.flat())].sort((a,b)=>a-b),adj=new Map(V.map(v=>[v,new Set()]));for(let e of E.values()){let {a,b}=e[0];adj.get(a).add(b);adj.get(b).add(a);}return{E,V,adj}}
function connected(adj,omit){let V=[...adj.keys()].filter(x=>!omit.has(x));if(!V.length)return true;let q=[V[0]],S=new Set(q);for(let j=0;j<q.length;j++)for(let v of adj.get(q[j]))if(!omit.has(v)&&!S.has(v)){S.add(v);q.push(v)}return q.length===V.length}
function cycle(A){let k=[...A.keys()][0],cur=k,prev=null,O=[];do{O.push(cur);let n=[...A.get(cur)].find(v=>v!==prev);ok(n!==undefined,"cycle");prev=cur;cur=n;ok(O.length<=A.size,"cycle termination");}while(cur!==k);ok(O.length===A.size,"cycle all");return O}
function dual(F){let {E,V}=graph(F),D=[];for(let v of V){let S=new Map();for(let e of E.values()){if(e[0].a!==v&&e[0].b!==v)continue;ok(e.length===2,"dual closed");let[a,b]=e.map(x=>x.i);if(!S.has(a))S.set(a,new Set());if(!S.has(b))S.set(b,new Set());S.get(a).add(b);S.get(b).add(a);}ok([...S.values()].every(s=>s.size===2),"dual link");D.push(cycle(S))}return D}




let state=0x430e79;function next(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state;}
let branchChecks=0,matchChecks=0;
function polePath(s){let F=[];for(let i=0;i<s-1;i++)F.push([s,i,i+1],[s+1,i+1,i]);F.push([s,s-1,s+1,0]);return F}
function poleMatching(s){let F=[];for(let i=0;i<s;i++){let j=mod(i+1,s);if(i%2===0)F.push([s,i,j],[s+1,j,i]);else F.push([s,i,s+1,j]);}return F}
function bipyramid(m){let F=[];for(let i=0;i<m;i++)F.push([m,i,mod(i+1,m)],[m+1,mod(i+1,m),i]);return F}
function stack(F,n){F=F.map(t=>t.slice());let v=1+Math.max(...F.flat());for(let j=0;j<n;j++){let i=next()%F.length,[a,b,c]=F[i];F[i]=[a,b,v];F.push([b,c,v],[c,a,v]);v++;}return F;}
function eligible(F){let {V,adj}=graph(F);if(V.some(v=>adj.get(v).size<3))return false;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){cutChecks++;if(!connected(adj,new Set([V[i],V[j]])))return false;}return true;}
function remove(F){let E=[...edgeMap(F).values()],offset=next()%E.length;for(let i=0;i<E.length;i++){let e=E[(i+offset)%E.length];if(e.length!==2)continue;let[a,b]=e.map(x=>x.i);if(F[a].length!==3||F[b].length!==3)continue;let u=e[0].a,v=e[0].b,x=F[a].find(w=>w!==u&&w!==v),y=F[b].find(w=>w!==u&&w!==v);if(x===y)continue;let R=F.filter((_,j)=>j!==a&&j!==b).concat([[u,x,v,y]]);if(eligible(R))return R;}return null;}
function build(q,J){let m=6*(J+1)+2,p0=m-2,p1=m-1,v=(i,j)=>mod(i,6)+6*j,F=[],core=[],n=m,target=new Map(),match=Array(m).fill(0),partial=0,T=0;
 for(let i=0;i<6;i++){core.push({t:[p0,v(i,0),v(i+1,0)],h:1,above:false,idx:i,label:-1});core.push({t:[p1,v(i,J),v(i+1,J)],h:1,above:true,idx:i,label:-1});}
 for(let j=0;j<J;j++)for(let i=0;i<6;i++){let c=mod(i+2*j,3);core.push({t:[v(i,j),v(i+1,j),v(i,j+1)],h:0,above:true,idx:i,label:c});core.push({t:[v(i+1,j),v(i,j+1),v(i+1,j+1)],h:1,above:false,idx:i,label:c+3});}
 function newv(d){let x=n++;target.set(x,d);T++;return x;}
 for(let C of core){let{t,h,above,idx,label}=C,ell=[0,0,0];
 if(q<=24){if(q%2===0){let s=(q-12)/2;if(label>=0&&label<s)ell=[1,1,1];}
 else{let s=(q-13)/2;if(s<=2){if(label>=3&&label<3+s)ell=[1,1,1];if(label>=0&&label<3&&idx%2===0){ok(ell[h]===0,"add match");ell[h]=1;match[t[h]]++;match[t[(h+1)%3]]++;partial++;}}
 else{if(label>=0&&label<s+1)ell=[1,1,1];if(label>=0&&label<3&&idx%2===0){ok(ell[h]===1,"remove match");ell[h]=0;match[t[h]]--;match[t[(h+1)%3]]--;partial++;}}}
 }else{let a=Math.floor((q-24)/4),r=(q-24)%4;ell=[1,1,1];ell[h]+=a;let plus=(above&&r>=2)||(above&&r===1&&idx%2===0)||(!above&&r===3&&idx%2===0);if(plus)ell[h]++;}
 let b=ell.filter(x=>x>0).length,root=newv(3+b);for(let e=0;e<3;e++){let u=t[e],w=t[(e+1)%3],prev=root;for(let j=0;j<ell[e];j++){let z=newv(j+1===ell[e]?3:4);F.push([u,prev,z],[w,z,prev]);prev=z;branchChecks++;}F.push([u,w,prev]);}}
 ok(core.length===2*m-4,"core triangles");let G=graph(F);ok([...target].every(([v,d])=>G.adj.get(v).size===d),"inserted degrees");
 for(let j=0;j<=J;j++)for(let i=0;i<6;i++){let x=v(i,j),d=G.adj.get(x).size;if(j>0&&j<J)ok(d===q,"interior q");else ok(d<=q,"endpoint cap");if(q%2===1&&q<=24){let expect=j===J?0:q<=17?1:-1;ok(match[x]===expect,"exact perfect matching endpoint incidence");matchChecks++;}}
 ok(G.adj.get(p0).size<=q&&G.adj.get(p1).size<=q,"pole cap");if(q%2===1&&q<=24)ok(partial===3*J,"number partial roots");
 ok(F.length===2*(m+T)-4,"face count");return{F,m,T,partial};}

let maps=0,nontri=0,coreCases=0,subsets=0,treeDisks=0,oddIncidenceChecks=0,hardZero=0,hardOne2=0,hardOne5=0,globalChecks=0,capChecks=0,smallH=0,explicitCases=0,records=[];
function diskParity(F,G,H,threshold){let {V,adj}=G,m=H.size,L=V.filter(v=>!H.has(v)),l=L.length,k=F.length;if(m<3){smallH++;return null;}subsets++;
 let par=Array.from({length:k},(_,i)=>i);function rt(x){while(par[x]!==x){par[x]=par[par[x]];x=par[x];}return x;}function unite(x,y){x=rt(x);y=rt(y);if(x!==y)par[x]=y;}
 let boundary=[],eH=0;for(let E of G.E.values()){let {a,b}=E[0];if(H.has(a)&&H.has(b)){eH++;boundary.push(E);}else unite(E[0].i,E[1].i);}
 let D=new Map(),loc=new Map();function region(i){let r=rt(i);if(!D.has(r))D.set(r,{edges:[],high:new Set(),comps:[],good:false,E:0});return D.get(r);}
 for(let i=0;i<k;i++){let R=region(i);R.E+=F[i].length-3;for(let v of F[i])if(H.has(v))R.high.add(v);else {if(loc.has(v))ok(loc.get(v)===rt(i),"low vertex one region");loc.set(v,rt(i));}}
 for(let E of boundary)for(let x of E)region(x.i).edges.push(ek(x.a,x.b));
 let gcount=0;for(let R of D.values()){let B=new Set(R.edges),Vb=new Set([...B].flatMap(s=>s.split(",").map(Number)));R.good=R.edges.length===3&&B.size===3&&Vb.size===3&&R.high.size===3&&[...Vb].every(v=>R.high.has(v));if(R.good)gcount++;}
 let vis=new Set(),K=[],delta=0,Bsum=0,evenCornerSum=0,oddMarkedBound=0;
 for(let v of L){if(vis.has(v))continue;let R=D.get(loc.get(v)),Q=[v],N=new Map();vis.add(v);let ec=0,B=0,lambda=0,n6=0,n3=0,low=true;for(let j=0;j<Q.length;j++){let x=Q[j],b=0;for(let y of adj.get(x)){if(H.has(y))N.set(y,(N.get(y)||0)+1);else{b++;if(!vis.has(y)){vis.add(y);Q.push(y);}}}ec+=b;if(b===1)lambda++;let d=adj.get(x).size;if(d>6)low=false;else B+=(d-3)*(6-d);if(d===6)n6++;if(d===3)n3++;}
 let s=N.size;ok(s>=3,"3conn boundary");ec/=2;let dc=ec-Q.length+1;delta+=dc;R.comps.push(Q);K.push({Q,s,dc});
 if(R.good&&dc===0&&low){treeDisks++;ok(s===3&&lambda<=3,"good tree");let A=[...N.values()],As=A.reduce((a,b)=>a+b,0),even=A.filter(a=>a%2===0).length,ex=R.E;ok(As===2*Q.length+1-ex,"disk edge defect");ok(even<=B+2*ex,"local parity");oddIncidenceChecks+=3;evenCornerSum+=even;Bsum+=B;
 if(B===0&&ex===0){hardZero++;ok(even===0,"zero defect parity");ok(Q.length===1||Q.length===4,"root star profile");}
 if(B===0&&ex===1){ok(even===1&&Q.length===3*n6+2&&n6<=1,"one excess parity");if(n6===0){hardOne2++;ok(Q.length===2&&lambda===2,"two leaves");}else{hardOne5++;ok(Q.length===5&&lambda===3,"five root branches");}}}
 }
 let c=K.length,De=3*m-6-eH,Dc=2*m-4-c,empty=[...D.values()].filter(R=>R.good&&!R.comps.length).length;ok(De>=0&&Dc>=0&&gcount>=2*m-4-2*De&&empty<=Dc&&[...D.values()].every(R=>!R.good||R.comps.length<=1),"good disk count");
 if(threshold){let B=L.reduce((s,v)=>{let d=adj.get(v).size;return s+(d-3)*(6-d);},0),E=F.reduce((s,t)=>s+t.length-3,0),odd=[...H].filter(v=>adj.get(v).size%2).length,marked=new Set();for(let R of D.values())if(!R.good||!R.comps.length){for(let v of R.high)marked.add(v);}
 else {let Q=R.comps[0],edges=Q.reduce((s,x)=>s+[...adj.get(x)].filter(v=>!H.has(v)).length,0)/2;if(edges!==Q.length-1)for(let v of R.high)marked.add(v);}
 let evenUnmarked=0;for(let v of H)if(!marked.has(v)){let highdeg=[...adj.get(v)].filter(w=>H.has(w)).length,faces=0,even=0;for(let R of D.values())if(R.good&&R.high.has(v)){ok(R.comps.length===1,"unmarked good occupied");faces++;let a=R.comps[0].filter(x=>adj.get(v).has(x)).length;if(a%2===0)even++;}
 ok(highdeg===faces,"incident good disks");if(adj.get(v).size%2){ok(even>0,"odd high must have even corner");evenUnmarked++;}}
 ok(marked.size<=6*De+3*Dc+3*delta&&evenUnmarked<=evenCornerSum&&odd<=6*De+3*Dc+3*delta+B+2*E,"global parity charge");let M=[...H].reduce((s,x)=>s+adj.get(x).size-6,0),DM=k-2-M;ok(DM===delta+De+Dc+10,"defect");globalChecks++;return{m,M,DM,B,E,odd};}
 return null;}
function inspect(F,name,aux=null){F=orient(F);let G=graph(F),{E,V,adj}=G;ok(V.length-E.size+F.length===2&&[...E.values()].every(x=>x.length===2),"sphere");dual(F);maps++;let k=F.length,ex=F.reduce((s,t)=>s+t.length-3,0);if(ex)nontri++;
 let D=V.map(v=>adj.get(v).size),max=Math.max(...D),W=D.reduce((s,d)=>s+d*(d-2),0)/2,H=new Set(V.filter(v=>adj.get(v).size>6)),R=diskParity(F,G,H,true);for(let i=0;i<4;i++)diskParity(F,G,new Set(V.filter(v=>next()%3===0)),false);if(aux){diskParity(F,G,new Set(aux),false);explicitCases++;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){ok(connected(adj,new Set([V[i],V[j]])),"explicit 3conn");cutChecks++;}}
 let q0=Math.max(13,max);if(q0%2===0)q0++;for(let q=q0;q<=q0+8;q+=2){if(R){let P=[...H].reduce((s,v)=>s+(q-adj.get(v).size)*(adj.get(v).size-6),0);ok(2*W===(q+9)*(k-2)-12-(2*R.E+(q-3)*R.DM+P+R.B),"exact odd loss");ok(R.m<=P+R.B+2*R.E+6*R.DM,"odd vertex payment");ok((2*W+12)*(q-6)<=((q+9)*(q-6)-1)*(k-2),"odd cap parity upper");}
 else ok(W<=6*k+(q-3)*(q-6),"small high case");capChecks++;}
 records.push({name,k,max,W,m:H.size});}
function pad(F){let P=dual(F),i=P.findIndex(t=>t.length===3);if(i<0)return null;let[a,b,c]=P[i],z=1+Math.max(...P.flat());P[i]=[a,b,z];P.push([b,c,z],[c,a,z]);return dual(P);}
let ext=[[0,3,1],[1,3,2],[0,2,3]];
inspect(ext.concat([[0,1,4],[1,5,4],[1,2,5],[2,0,4,5]]),"explicit E1 two-leaf tree",[0,1,2,3]);
inspect(ext.concat([[0,4,5,6],[1,5,4],[1,6,5],[0,1,6],[1,4,7],[2,7,4],[1,2,7],[2,4,8],[0,8,4],[2,0,8]]),"explicit E1 five-node root tree",[0,1,2,3]);
for(let s=3;s<=45;s++){inspect(polePath(s),"path-"+s);inspect(bipyramid(s),"bipyramid-"+s);}
for(let m=4;m<=22;m++){let F=stack(bipyramid(m),8);inspect(F,"stack-"+m);for(let j=0;j<3;j++){let Q=remove(F);if(!Q)break;F=Q;inspect(F,"nontri-"+m+"-"+j);}}
for(let q of[12,13,14,15,16,17,18,19,20,21,22,23,24,25,27,30,42,64])for(let J of[1,2,3]){let F=build(q,J).F;inspect(F,"root-chain-"+q+"-"+J);coreCases++;let P=pad(F);if(P)inspect(P,"padded-root-"+q+"-"+J);}
console.log(JSON.stringify({maps,nontri,coreCases,subsets,treeDisks,oddIncidenceChecks,hardZero,hardOne2,hardOne5,globalChecks,capChecks,smallH,explicitCases,cutChecks,branchChecks,matchChecks,records},null,2));