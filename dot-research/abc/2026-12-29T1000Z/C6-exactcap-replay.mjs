// Node 18+. Exact cellular maps, duals, cofacial counts, connectivity and cyclic 3-cover color propagation.
const ok=(x,s)=>{if(!x)throw Error(s)},mod=(x,m)=>(x%m+m)%m,ek=(a,b)=>a<b?a+","+b:b+","+a,tk=t=>[...t].sort((x,y)=>x-y).join(",");
let cutChecks=0,pairChecks=0,mapChecks=0,coverFaces=0,coverEdges=0;
function edgeMap(F){let E=new Map();F.forEach((t,i)=>{ok(t.length>=3&&new Set(t).size===t.length,"face simple");for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],k=ek(a,b);if(!E.has(k))E.set(k,[]);E.get(k).push({a,b,i});}});return E}
function orient(F){let E=edgeMap(F),sign=Array(F.length).fill(0);sign[0]=1;let q=[0];for(let k=0;k<q.length;k++){let i=q[k],t=F[i];for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],e=E.get(ek(a,b));if(e.length===1)continue;ok(e.length===2,"edge manifold");let f=e.find(z=>z.i!==i),want=sign[i]*(f.a===a?-1:1);if(sign[f.i])ok(sign[f.i]===want,"orientation");else{sign[f.i]=want;q.push(f.i)}}}ok(q.length===F.length,"dual connected");return F.map((t,i)=>sign[i]>0?t.slice():t.slice().reverse())}
function graph(F){let E=edgeMap(F),V=[...new Set(F.flat())].sort((a,b)=>a-b),adj=new Map(V.map(v=>[v,new Set()]));for(let e of E.values()){let {a,b}=e[0];adj.get(a).add(b);adj.get(b).add(a);}return{E,V,adj}}
function connected(adj,omit){let V=[...adj.keys()].filter(x=>!omit.has(x));if(!V.length)return true;let q=[V[0]],S=new Set(q);for(let j=0;j<q.length;j++)for(let v of adj.get(q[j]))if(!omit.has(v)&&!S.has(v)){S.add(v);q.push(v)}return q.length===V.length}
function cycle(A){let k=[...A.keys()][0],cur=k,prev=null,O=[];do{O.push(cur);let n=[...A.get(cur)].find(v=>v!==prev);ok(n!==undefined,"cycle");prev=cur;cur=n;ok(O.length<=A.size,"cycle termination");}while(cur!==k);ok(O.length===A.size,"cycle all");return O}
function dual(F){let {E,V}=graph(F),D=[];for(let v of V){let S=new Map();for(let e of E.values()){if(e[0].a!==v&&e[0].b!==v)continue;ok(e.length===2,"dual closed");let[a,b]=e.map(x=>x.i);if(!S.has(a))S.set(a,new Set());if(!S.has(b))S.set(b,new Set());S.get(a).add(b);S.get(b).add(a);}ok([...S.values()].every(s=>s.size===2),"dual link");D.push(cycle(S))}return D}




let state=0x710386;function next(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state;}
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

let maps=0,nontri=0,coreCases=0,smallH=0,subsets=0,thresholdSubsets=0,regions=0,goodDisks=0,emptyDisks=0,singletons=0,twoVertex=0,goodLeafChecks=0,badLeafChecks=0,neighborChecks=0,componentCharges=0,capChecks=0,pointwiseChecks=0,largeCaps=new Set(),records=[];
function inspectSubset(F,G,H,threshold){let {V,adj}=G,m=H.size,L=V.filter(v=>!H.has(v)),l=L.length,k=F.length;if(m<3){smallH++;return null;}subsets++;if(threshold)thresholdSubsets++;
 let par=Array.from({length:k},(_,i)=>i);function rt(x){while(par[x]!==x){par[x]=par[par[x]];x=par[x];}return x;}function unite(x,y){x=rt(x);y=rt(y);if(x!==y)par[x]=y;}
 let boundary=[],eH=0;for(let E of G.E.values()){let {a,b}=E[0];ok(E.length===2,"closed sphere edge");if(H.has(a)&&H.has(b)){eH++;boundary.push(E);}else unite(E[0].i,E[1].i);}
 let D=new Map(),loc=new Map();function region(i){let r=rt(i);if(!D.has(r))D.set(r,{edges:[],high:new Set(),comps:[],good:false});return D.get(r);}
 for(let i=0;i<k;i++){let R=region(i);for(let v of F[i])if(H.has(v))R.high.add(v);else {if(loc.has(v))ok(loc.get(v)===rt(i),"low vertex belongs to one face region");loc.set(v,rt(i));}}
 for(let E of boundary){for(let x of E)region(x.i).edges.push(ek(x.a,x.b));}
 let gcount=0;for(let R of D.values()){let B=new Set(R.edges),Vb=new Set([...B].flatMap(s=>s.split(",").map(Number)));R.good=R.edges.length===3&&B.size===3&&Vb.size===3&&R.high.size===3&&[...Vb].every(v=>R.high.has(v));if(R.good)gcount++;}regions+=D.size;goodDisks+=gcount;
 let vis=new Set(),K=[],delta=0,eL=0,asum=0,bsum=0,gcost=0,S=0,M=0;
 for(let x of H)S+=adj.get(x).size;
 for(let x of L){let a=[...adj.get(x)].filter(v=>H.has(v)).length,b=adj.get(x).size-a;asum+=Math.max(a-2,0);bsum+=Math.max(b-2,0);if(threshold){let d=a+b,g=(d-3)*(d-4);ok(g<=3*(Math.max(a-2,0)+Math.max(b-2,0)),"low chord");pointwiseChecks++;gcost+=g;}eL+=b;}
 eL/=2;
 for(let v of L){if(vis.has(v))continue;let R=D.get(loc.get(v)),Q=[v],N=new Set(),lambda=0,ec=0;vis.add(v);for(let j=0;j<Q.length;j++){let x=Q[j],b=0;ok(loc.get(x)===loc.get(v),"component lies in region");for(let y of adj.get(x)){if(H.has(y))N.add(y);else{b++;if(!vis.has(y)){vis.add(y);Q.push(y);}}}ec+=b;if(b===1){lambda++;ok(adj.get(x).size-b>=2,"leaf needs 2 high neighbors");}}
 let s=N.size;ok(s>=3,"3-conn component boundary");neighborChecks+=s;ec/=2;let d=ec-Q.length+1;ok(d>=0,"cycle rank");delta+=d;if(Q.length===1){singletons++;ok(lambda===0,"singleton");}else if(Q.length===2){twoVertex++;ok(lambda===2,"two-vertex component");}
 if(Q.length>=3){let non=Q.filter(x=>[...adj.get(x)].filter(y=>!H.has(y)).length>1),W=new Set(non);ok(non.length>0&&connected(new Map(non.map(x=>[x,new Set([...adj.get(x)].filter(y=>W.has(y)))])),new Set()),"nonleaf contraction connected");}
 ok(lambda<=2*s-2,"general fan bound");if(R.good){ok(s===3&&[...N].every(x=>R.high.has(x))&&lambda<=3,"triangle disk dummy");goodLeafChecks++;}else badLeafChecks++;
 let C={Q,s,d,lambda,good:R.good};R.comps.push(C);K.push(C);}
 let c=K.length,De=3*m-6-eH,Dc=2*m-4-c;ok(De>=0&&Dc>=0&&gcount>=2*m-4-2*De,"good disk lower");let empty=0;for(let R of D.values())if(R.good){ok(R.comps.length<=1,"at most one comp per good triangle");if(R.comps.length===0)empty++;}
 emptyDisks+=empty;ok(empty<=Dc,"fake component occupancy");let bad=K.filter(z=>!z.good).reduce((a,z)=>a+z.s-2,0);ok(asum<=2*m-4&&K.reduce((a,z)=>a+z.s-2,0)<=2*m-4&&bad<=2*De+Dc,"boundary budgets");ok(delta===eL-l+c&&bsum===K.filter(z=>z.Q.length>1).reduce((a,z)=>a+2*z.d-2+z.lambda,0),"cycle and branching identity");ok(bsum<=2*delta+2*m-4+2*De+Dc,"refined branch charge");ok(S===k-2+m+l+eH-eL,"Euler component identity");componentCharges++;
 if(threshold){M=S-6*m;ok(k-2-M===delta+De+Dc+10&&gcost<=12*m-24+6*delta+6*De+3*Dc,"low g charge");return{m,M,delta,De,Dc};}return null;}
function inspect(F,name){F=orient(F);let G=graph(F),{E,V,adj}=G;ok(V.length-E.size+F.length===2&&[...E.values()].every(x=>x.length===2),"sphere");dual(F);maps++;let k=F.length,ex=F.reduce((s,t)=>s+t.length-3,0);if(ex)nontri++;
 let D=V.map(v=>adj.get(v).size),max=Math.max(...D),W=D.reduce((s,d)=>s+d*(d-2),0)/2,H=new Set(V.filter(v=>adj.get(v).size>6)),R=inspectSubset(F,G,H,true);for(let i=0;i<5;i++)inspectSubset(F,G,new Set(V.filter(v=>next()%3===0)),false);
 for(let q=Math.max(24,max);q<=Math.max(24,max)+8;q++){if(R){let P=0,h=q-6;for(let v of H){let d=adj.get(v).size,y=d-6;P+=(q-d)*y;ok((18-(h-y)*y)*h<=18*y,"pointwise pay");pointwiseChecks++;}ok((18*R.m-P)*(q-6)<=18*R.M,"high slack");ok(2*W<=(q+8)*(k-2)-6+18*R.m-P,"paid variance");ok((2*W+6)*(q-6)<=((q+8)*(q-6)+18)*(k-2),"exact-coefficient bound");}
 else ok(W<=12*(k-2)+q*(q-2),"small m bound");largeCaps.add(q);capChecks++;}
 records.push({name,k,max,W,m:H.size});}
function pad(F){let P=dual(F),i=P.findIndex(t=>t.length===3);if(i<0)return null;let[a,b,c]=P[i],z=1+Math.max(...P.flat());P[i]=[a,b,z];P.push([b,c,z],[c,a,z]);return dual(P);}
for(let s=3;s<=60;s++){inspect(polePath(s),"path-"+s);inspect(bipyramid(s),"bipyramid-"+s);}
for(let m=4;m<=25;m++){let F=stack(bipyramid(m),8);inspect(F,"stack-"+m);for(let j=0;j<3;j++){let Q=remove(F);if(!Q)break;F=Q;inspect(F,"nontri-"+m+"-"+j);}}
for(let q of[12,13,14,17,20,23,24,25,30,36,41,42,48,64,72,80,100])for(let J of[1,2,3]){let F=build(q,J).F;inspect(F,"root-chain-"+q+"-"+J);coreCases++;let P=pad(F);if(P)inspect(P,"padded-root-"+q+"-"+J);}
console.log(JSON.stringify({maps,nontri,coreCases,smallH,subsets,thresholdSubsets,regions,goodDisks,emptyDisks,singletons,twoVertex,goodLeafChecks,badLeafChecks,neighborChecks,componentCharges,capChecks,pointwiseChecks,largeCaps:[...largeCaps].sort((a,b)=>a-b),cutChecks,branchChecks,matchChecks,records},null,2));