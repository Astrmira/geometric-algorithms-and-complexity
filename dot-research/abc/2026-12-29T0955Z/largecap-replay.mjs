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

let maps=0,nontri=0,coreCases=0,emptyH=0,leafChecks=0,parallelChecks=0,pointwiseChecks=0,weightedChecks=0,defectChecks=0,capChecks=0,largeCaps=new Set(),records=[];
function inspect(F,name){F=orient(F);let G=graph(F),{E,V,adj}=G;ok(V.length-E.size+F.length===2&&[...E.values()].every(x=>x.length===2),"sphere");dual(F);maps++;let k=F.length,e=F.reduce((s,t)=>s+t.length-3,0);if(e)nontri++;
 let D=V.map(v=>adj.get(v).size),max=Math.max(...D);ok(D.every(d=>d>=3),"min degree");let W=D.reduce((s,d)=>s+d*(d-2),0)/2,H=new Set(V.filter(v=>adj.get(v).size>6)),L=V.filter(v=>!H.has(v)),m=H.size,l=L.length;
 let vis=new Set(),c=0;for(let x of L){if(vis.has(x))continue;c++;let Q=[x];vis.add(x);for(let i=0;i<Q.length;i++)for(let y of adj.get(Q[i]))if(!H.has(y)&&!vis.has(y)){vis.add(y);Q.push(y);}}
 let delta=0,eL=0,eH=0,M=0,Ba=0,Bb=0,Glo=0,leaves=0,I=0,stars=new Map();for(let v of V){let d=adj.get(v).size,a=[...adj.get(v)].filter(w=>H.has(w)),b=d-a.length;if(H.has(v)){eH+=a.length;M+=d-6;continue;}eL+=b;Ba+=Math.max(a.length-2,0);Bb+=Math.max(b-2,0);let g=(d-3)*(d-4);ok(g<=3*(Math.max(a.length-2,0)+Math.max(b-2,0)),"low pointwise");pointwiseChecks++;Glo+=g;if(b===0)I++;if(b===1){leaves++;leafChecks++;ok(a.length>=2,"leaf high attachment");if(a.length===2){let key=ek(...a);stars.set(key,(stars.get(key)||0)+1);}}}
 eH/=2;eL/=2;delta=eL-l+c;ok(delta>=0&&Bb===2*delta-2*c+2*I+leaves,"cycle rank identity");if(m){ok(M===k-2-delta-(5*m-eH-c)&&M+delta<=k-2,"component defect");defectChecks++;}else emptyH++;
 for(let n of stars.values()){ok(n<=2,"parallel high leaf");parallelChecks++;}ok(stars.size<=3*m&&[...stars.values()].reduce((a,b)=>a+b,0)<=6*m,"contracted leaf graph");ok(Ba<=2*m&&leaves<=8*m&&Bb<=2*delta+8*m&&Glo<=6*delta+30*m,"weighted low charge");weightedChecks++;
 for(let q=Math.max(42,max);q<=Math.max(42,max)+8;q++){let P=0;for(let v of H){let d=adj.get(v).size,y=d-6,h=q-6;P+=(q-d)*y;ok((36-(h-y)*y)*h<=36*y,"high pointwise pay");pointwiseChecks++;}if(m){ok((36*m-P)*(q-6)<=36*M,"high remaining pay");ok(2*W<=(q+8)*(k-2)-6+36*m-P,"paid variance");}
 ok((2*W+6)*(q-6)<=((q+8)*(q-6)+36)*(k-2),"large-cap bound");largeCaps.add(q);capChecks++;}
 records.push({name,k,max,W,m,delta,M,leaves,Glo});}
function pad(F){let P=dual(F),i=P.findIndex(t=>t.length===3);if(i<0)return null;let[a,b,c]=P[i],z=1+Math.max(...P.flat());P[i]=[a,b,z];P.push([b,c,z],[c,a,z]);return dual(P);}
for(let s=3;s<=80;s++){inspect(polePath(s),"path-"+s);inspect(bipyramid(s),"bipyramid-"+s);}
for(let m=4;m<=30;m++){let F=stack(bipyramid(m),10);inspect(F,"stack-"+m);for(let j=0;j<3;j++){let Q=remove(F);if(!Q)break;F=Q;inspect(F,"nontri-"+m+"-"+j);}}
for(let q of[12,13,14,17,20,23,24,25,30,36,41,42,48,64,72,80,100])for(let J of[1,2,3]){let F=build(q,J).F;inspect(F,"root-chain-"+q+"-"+J);coreCases++;let P=pad(F);if(P)inspect(P,"padded-root-"+q+"-"+J);}
console.log(JSON.stringify({maps,nontri,coreCases,emptyH,leafChecks,parallelChecks,pointwiseChecks,weightedChecks,defectChecks,capChecks,largeCaps:[...largeCaps].sort((a,b)=>a-b),cutChecks,branchChecks,matchChecks,records},null,2));