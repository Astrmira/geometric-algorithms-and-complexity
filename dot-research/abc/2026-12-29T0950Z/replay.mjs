// Node 18+. Exact cellular maps, duals, cofacial counts, connectivity and cyclic 3-cover color propagation.
const ok=(x,s)=>{if(!x)throw Error(s)},mod=(x,m)=>(x%m+m)%m,ek=(a,b)=>a<b?a+","+b:b+","+a,tk=t=>[...t].sort((x,y)=>x-y).join(",");
let cutChecks=0,pairChecks=0,mapChecks=0,coverFaces=0,coverEdges=0;
function edgeMap(F){let E=new Map();F.forEach((t,i)=>{ok(t.length>=3&&new Set(t).size===t.length,"face simple");for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],k=ek(a,b);if(!E.has(k))E.set(k,[]);E.get(k).push({a,b,i});}});return E}
function orient(F){let E=edgeMap(F),sign=Array(F.length).fill(0);sign[0]=1;let q=[0];for(let k=0;k<q.length;k++){let i=q[k],t=F[i];for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],e=E.get(ek(a,b));if(e.length===1)continue;ok(e.length===2,"edge manifold");let f=e.find(z=>z.i!==i),want=sign[i]*(f.a===a?-1:1);if(sign[f.i])ok(sign[f.i]===want,"orientation");else{sign[f.i]=want;q.push(f.i)}}}ok(q.length===F.length,"dual connected");return F.map((t,i)=>sign[i]>0?t.slice():t.slice().reverse())}
function graph(F){let E=edgeMap(F),V=[...new Set(F.flat())].sort((a,b)=>a-b),adj=new Map(V.map(v=>[v,new Set()]));for(let e of E.values()){let {a,b}=e[0];adj.get(a).add(b);adj.get(b).add(a);}return{E,V,adj}}
function connected(adj,omit){let V=[...adj.keys()].filter(x=>!omit.has(x));if(!V.length)return true;let q=[V[0]],S=new Set(q);for(let j=0;j<q.length;j++)for(let v of adj.get(q[j]))if(!omit.has(v)&&!S.has(v)){S.add(v);q.push(v)}return q.length===V.length}
function cycle(A){let k=[...A.keys()][0],cur=k,prev=null,O=[];do{O.push(cur);let n=[...A.get(cur)].find(v=>v!==prev);ok(n!==undefined,"cycle");prev=cur;cur=n;ok(O.length<=A.size,"cycle termination");}while(cur!==k);ok(O.length===A.size,"cycle all");return O}
function dual(F){let {E,V}=graph(F),D=[];for(let v of V){let S=new Map();for(let e of E.values()){if(e[0].a!==v&&e[0].b!==v)continue;ok(e.length===2,"dual closed");let[a,b]=e.map(x=>x.i);if(!S.has(a))S.set(a,new Set());if(!S.has(b))S.set(b,new Set());S.get(a).add(b);S.get(b).add(a);}ok([...S.values()].every(s=>s.size===2),"dual link");D.push(cycle(S))}return D}




let degreeChecks=0,paddingChecks=0,branchChecks=0,componentChecks=0,componentNeighbors=0,matchChecks=0,incrementChecks=0,coreCases=0,nontriCases=0,records=[];
function comp(F,G,H){let m=H.size,{V,adj}=G,L=V.filter(v=>!H.has(v)),remaining=new Set(L),components=[];while(remaining.size){let root=[...remaining][0],Q=[root],N=new Set();remaining.delete(root);for(let i=0;i<Q.length;i++)for(let w of adj.get(Q[i])){if(H.has(w))N.add(w);else if(remaining.has(w)){remaining.delete(w);Q.push(w);}}components.push({Q,N});}
 let c=components.length,eH=0,eL=0,S=0;for(let v of H){S+=adj.get(v).size;eH+=[...adj.get(v)].filter(x=>H.has(x)).length;}eH/=2;for(let v of L)eL+=[...adj.get(v)].filter(x=>!H.has(x)).length;eL/=2;
 let k=F.length;ok(S===k-2+m+L.length+eH-eL&&eL>=L.length-c,"component incidence identity");if(m>=3){ok(components.every(z=>z.N.size>=3),"three distinct neighbors");componentNeighbors+=components.reduce((s,x)=>s+x.N.size,0);ok(components.reduce((s,x)=>s+x.N.size,0)<=2*(m+c)-4&&c<=2*m-4&&eH<=3*m-6,"component plane contraction");}else ok(c<=1,"small vertex deletion");ok(S<=k-2+6*m,"component upper");componentChecks++;}
let state=0x386710;function next(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state;}
function inspect(F,q,brute=false,comps=true){F=orient(F);let G=graph(F),{E,V,adj}=G;ok(V.length-E.size+F.length===2&&[...E.values()].every(x=>x.length===2),"sphere");dual(F);mapChecks++;if(F.some(x=>x.length>3))nontriCases++;
 let D=V.map(x=>adj.get(x).size);ok(D.every(d=>d>=3&&d<=q),"degree cap");degreeChecks+=D.length;
 if(brute)for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){ok(connected(adj,new Set([V[i],V[j]])),"3-connected");cutChecks++;}
 let W=0;for(let i=0;i<F.length;i++){let S=new Set(F[i]);for(let j=i+1;j<F.length;j++){if(F[j].some(x=>S.has(x)))W++;pairChecks++;}}ok(2*W===D.reduce((s,d)=>s+d*(d-2),0),"direct W");let k=F.length;ok(2*W<=(q+9)*(k-2)-12,"unified upper");
 if(comps){for(let t=3;t<=Math.min(q,15);t++)comp(F,G,new Set(V.filter(v=>adj.get(v).size>t)));for(let i=0;i<5;i++)comp(F,G,new Set(V.filter(v=>next()%3===0)));}
 return{k,W};}
function pad(F){let P=dual(F),i=P.findIndex(t=>t.length===3);ok(i>=0,"primal triangle");let[a,b,c]=P[i],z=1+Math.max(...P.flat());P[i]=[a,b,z];P.push([b,c,z],[c,a,z]);return dual(P);}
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
for(let q of [...Array.from({length:13},(_,i)=>i+12),25,26,27,28,33,40,53,72]){let prev=null;for(let J of[1,2,3,4]){if(q>=40&&J>2)continue;let{F,m,T,partial}=build(q,J),R=inspect(F,q,J===1&&q<=15);coreCases++;let numer=q<=24?(q+9)*(q-6)-(q%2): (q+8)*(q-6)+18;if(prev){ok(R.k-prev.k===6*(q-6)&&2*(R.W-prev.W)*(q-6)===numer*(R.k-prev.k),"fixed coefficient increments");incrementChecks++;}
 prev=R;records.push({q,J,m,T,partial,...R});if(J===1){let P=F;for(let j=1;j<=3;j++){P=pad(P);let p=inspect(P,q,false,j===1);ok(p.k===R.k+j&&p.W===R.W+3*j,"triangle padding");paddingChecks++;}}}}
console.log(JSON.stringify({coreCases,nontriCases,degreeChecks,branchChecks,matchChecks,incrementChecks,paddingChecks,componentChecks,componentNeighbors,mapChecks,cutChecks,pairChecks,records},null,2));