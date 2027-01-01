;if(!w.ok){c.noncompJ++;if(f){c.noncompF++;if(examples.length<20)examples.push({n,z,G,w});allFbad.push({n,z,G,w});}}}counts.push(c)}return{counts,examples,allFbad}}

function fullCap(n,G){let H=new Set(G.map(e=>ek(...e))),K=(a,b)=>H.has(ek(a,b)),cuts=[];for(let[a,b]of G){if(a>b)[a,b]=[b,a];let good=[];for(let k=a;k<b;k++){let ok=true;for(let i=a;i<=k;i++)for(let j=k+1;j<=b;j++)if(!K(i,j))ok=false;if(ok)good.push(k)}if(!good.length)return{ok:false,bad:[a,b]};cuts.push([a,b,good]);}return{ok:true,cuts}}

function gapCover(n,G){let H=new Set(G.map(e=>ek(...e))),E=G.map(e=>e.slice().sort((a,b)=>a-b)),options=[],byEdge=E.map(()=>[]),K=(a,b)=>H.has(ek(a,b));
 for(let k=0;k<n-1;k++){let R=[];for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let ok=true;for(let i=l;i<=k;i++)for(let j=k+1;j<=r;j++)if(!K(i,j))ok=false;if(ok)R.push({k,l,r})}for(let z of R)if(!R.some(q=>q!==z&&q.l<=z.l&&q.r>=z.r)){z.id=options.length;z.cover=E.map(([i,j],e)=>i>=z.l&&i<=k&&j>=k+1&&j<=z.r?e:-1).filter(e=>e>=0);options.push(z);for(let e of z.cover)byEdge[e].push(z.id)}}
 let selected=Array(n-1).fill(-1),covered=Array(E.length).fill(0),nodes=0;function rec(){nodes++;let e=-1,o=[];for(let i=0;i<E.length;i++)if(!covered[i]){let p=byEdge[i].filter(j=>selected[options[j].k]<0);if(!p.length)return false;if(e<0||p.length<o.length){e=i;o=p}}if(e<0)return true;for(let id of o){let z=options[id];selected[z.k]=id;for(let i of z.cover)covered[i]++;if(rec())return true;for(let i of z.cover)covered[i]--;selected[z.k]=-1;}return false}
 let ok=rec();return{ok,nodes,rect:ok?selected.filter(i=>i>=0).map(i=>options[i]):[],options}
}
function coverScan(max=7){let counts=[],bad=[];for(let n=2;n<=max;n++){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let c={n,J:0,F:0,Q:0,C:0,nodes:0,fail:0};for(let z=0;z<(1<<P.length);z++){let [p,j,f]=orderedGeneral(n,z,idx);if(!j)continue;c.J++;c.F+=+f;if(!f)continue;let G=P.filter((e,i)=>z>>i&1),q=fullCap(n,G);c.Q+=+q.ok;if(!q.ok)continue;let w=gapCover(n,G);c.C+=+w.ok;c.nodes+=w.nodes;c.fail+=+!w.ok;if(!w.ok&&bad.length<20)bad.push({n,z,G,w})}counts.push(c)}return{counts,bad}}

function compatibleRects(n,G,R,S){let H=new Set(G.map(e=>ek(...e))),has=(a,b)=>a!==b&&H.has(ek(a,b)),A=Array.from({length:R.k-R.l+1},(_,i)=>R.l+i),B=Array.from({length:R.r-R.k},(_,i)=>R.k+1+i),C=Array.from({length:S.k-S.l+1},(_,i)=>S.l+i),D=Array.from({length:S.r-S.k},(_,i)=>S.k+1+i),full=(X,Y)=>X.every(a=>Y.every(b=>has(a,b)));
 let same=full(A,D)&&full(C,B),op=full(A,C)&&full(B,D);
 if(same||op)return{ok:true,same,op};
 for(let a of A)for(let b of B)for(let c of C)for(let d of D)if(cross(a,b,c,d)&&!(C.includes(a)&&A.includes(c)||D.includes(b)&&B.includes(d)||D.includes(a)&&A.includes(d)||C.includes(b)&&B.includes(c)))return{ok:false,ends:[a,b,c,d],same,op};
 return{ok:true,same,op};
}
function rectCompatibleCover(n,G,ordinary=false){let H=new Set(G.map(e=>ek(...e))),E=G.map(e=>e.slice().sort((a,b)=>a-b)),options=[],byEdge=E.map(()=>[]),K=(a,b)=>H.has(ek(a,b));
 for(let k=0;k<n-1;k++)for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let ok=true;for(let i=l;i<=k;i++)for(let j=k+1;j<=r;j++)if(!K(i,j))ok=false;if(!ok)continue;let z={k,l,r,id:options.length};z.cover=E.map(([i,j],e)=>i>=l&&i<=k&&j>=k+1&&j<=r?e:-1).filter(e=>e>=0);options.push(z);for(let e of z.cover)byEdge[e].push(z.id)}
 let C=options.map((a,i)=>options.map((b,j)=>i===j?true:a.k!==b.k&&(ordinary||compatibleRects(n,G,a,b).ok))),selected=Array(n-1).fill(-1),covered=Array(E.length).fill(0),nodes=0;
 function rec(){nodes++;let e=-1,o=[];for(let i=0;i<E.length;i++)if(!covered[i]){let p=byEdge[i].filter(j=>selected[options[j].k]<0&&selected.every(id=>id<0||C[id][j]));if(!p.length)return false;if(e<0||p.length<o.length){e=i;o=p}}if(e<0)return true;for(let id of o){let z=options[id];selected[z.k]=id;for(let i of z.cover)covered[i]++;if(rec())return true;for(let i of z.cover)covered[i]--;selected[z.k]=-1;}return false}
 let ok=rec();return{ok,nodes,rect:ok?selected.filter(i=>i>=0).map(i=>options[i]):[],options,compatibility:C}
}
function compatScan(max=7){let counts=[],bad=[];for(let n=2;n<=max;n++){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let c={n,J:0,F:0,Q:0,C:0,R:0,nodes:0,fail:0};for(let z=0;z<(1<<P.length);z++){let [p,j,f]=orderedGeneral(n,z,idx);if(!j)continue;c.J++;c.F+=+f;if(!f)continue;let G=P.filter((e,i)=>z>>i&1),q=fullCap(n,G);c.Q+=+q.ok;if(!q.ok)continue;let w=gapCover(n,G);c.C+=+w.ok;if(!w.ok)continue;let t=rectCompatibleCover(n,G);c.R+=+t.ok;c.nodes+=t.nodes;c.fail+=+!t.ok;if(!t.ok&&bad.length<30)bad.push({n,z,G,t})}counts.push(c)}return{counts,bad}}

function fourCompatible(n,G,R,S){let {l,k,r}=R,{l:p,k:q,r:s}=S;if(k>q)return fourCompatible(n,G,S,R);ck(k<q);let f1=l<p&&p<=k,f2=q+1<=r&&r<s,f3=p<l&&r>s,ok=!(f1||f2||f3);
 let A=Array.from({length:k-l+1},(_,i)=>l+i),B=Array.from({length:r-k},(_,i)=>k+1+i),C=Array.from({length:q-p+1},(_,i)=>p+i),D=Array.from({length:s-q},(_,i)=>q+1+i),bad=null;for(let a of A)for(let b of B)for(let c of C)for(let d of D)if(cross(a,b,c,d)&&!(C.includes(a)&&A.includes(c)||D.includes(b)&&B.includes(d)||D.includes(a)&&A.includes(d)||C.includes(b)&&B.includes(c)))bad=[a,b,c,d];ck(ok===!bad,'interval forbidden patterns exactly four case');return{ok,f1,f2,f3,bad}}
function fourRectCover(n,G,ordinary=false){let H=new Set(G.map(e=>ek(...e))),E=G.map(e=>e.slice().sort((a,b)=>a-b)),options=[],byEdge=E.map(()=>[]),K=(a,b)=>H.has(ek(a,b));
 for(let k=0;k<n-1;k++)for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let ok=true;for(let i=l;i<=k;i++)for(let j=k+1;j<=r;j++)if(!K(i,j))ok=false;if(!ok)continue;let z={k,l,r,id:options.length};z.cover=E.map(([i,j],e)=>i>=l&&i<=k&&j>=k+1&&j<=r?e:-1).filter(e=>e>=0);options.push(z);for(let e of z.cover)byEdge[e].push(z.id)}
 let C=options.map((a,i)=>options.map((b,j)=>i===j?true:a.k!==b.k&&(ordinary||fourCompatible(n,G,a,b).ok))),selected=Array(n-1).fill(-1),covered=Array(E.length).fill(0),nodes=0;
 function rec(){nodes++;let e=-1,o=[];for(let i=0;i<E.length;i++)if(!covered[i]){let p=byEdge[i].filter(j=>selected[options[j].k]<0&&selected.every(id=>id<0||C[id][j]));if(!p.length)return false;if(e<0||p.length<o.length){e=i;o=p}}if(e<0)return true;for(let id of o){let z=options[id];selected[z.k]=id;for(let i of z.cover)covered[i]++;if(rec())return true;for(let i of z.cover)covered[i]--;selected[z.k]=-1;}return false}
 let ok=rec();return{ok,nodes,rect:ok?selected.filter(i=>i>=0).map(i=>options[i]):[],options,compatibility:C}
}
function fourScan(max=7){let counts=[],bad=[];for(let n=2;n<=max;n++){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let c={n,J:0,F:0,Q:0,C:0,R:0,nodes:0,fail:0};for(let z=0;z<(1<<P.length);z++){let [p,j,f]=orderedGeneral(n,z,idx);if(!j)continue;c.J++;c.F+=+f;if(!f)continue;let G=P.filter((e,i)=>z>>i&1),q=fullCap(n,G);c.Q+=+q.ok;if(!q.ok)continue;let w=gapCover(n,G);c.C+=+w.ok;if(!w.ok)continue;let t=fourRectCover(n,G);c.R+=+t.ok;c.nodes+=t.nodes;c.fail+=+!t.ok;if(!t.ok&&bad.length<30)bad.push({n,z,G,t})}counts.push(c)}return{counts,bad}}
function layoutGeneric(n,E){let C=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j]))C.push([i,j]);
 for(let z=0;z<30;z++){let t=[BigInt(1+rnd(100))];for(let i=1;i<n;i++)t.push(t.at(-1)+BigInt(1+rnd(100000)));let L=E.map(()=>[]),seen=new Set,ok=true;for(let k=0;k<C.length;k++){let[i,j]=C[k],[a,b]=E[i],[c,f]=E[j],den=t[a]+t[b]-t[c]-t[f];if(!den){ok=false;break}let x=frac(t[a]*t[b]-t[c]*t[f],den),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key)){ok=false;break}seen.add(key);L[i].push({k,x});L[j].push({k,x})}if(!ok)continue;L=L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(v=>v.k));return{n,E,C,L,t:t.map(String)};}throw Error('layout')}
function tryGeneral(I,layouts=5){let d=I.n,n=d+1,E=[...I.G,...Array.from({length:d},(_,i)=>[i,d])].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),H=new Set(E.map(e=>ek(...e))),K=(a,b)=>H.has(ek(a,b)),tries=0,ambig=0;
 for(let z=0;z<layouts;z++){let X=layoutGeneric(n,E),opts=X.C.map(([i,j])=>{let[a,b]=E[i],[c,d]=E[j],p=K(a,d)&&K(c,b),m=K(a,c)&&K(b,d);ck(p||m);return p&&m?[0,1]:p?[0]:[1]}),S=opts.map(o=>o[0]),amb=[];for(let i=0;i<opts.length;i++)if(opts[i].length===2)amb.push(i);ambig=Math.max(ambig,amb.length);
  if(amb.length>25)continue;
  for(let k=0;k<(1<<amb.length);k++){for(let j=0;j<amb.length;j++)S[amb[j]]=k>>j&1;tries++;let G={...X,sign:S};if(directedCounterRotation(n,G,false,false).ok){let B=convertBase(n,G),q=auditBase(B);ck(!q.self.length&&q.H.length===E.length);let want=new Set(E.map(e=>ek(...e)));ck(q.H.every(e=>want.has(ek(...e))));return{ok:true,I,tries,ambig,X:{...X,sign:S.slice()},B,q}}}
 }return{ok:false,I,tries,ambig}
}

function chordSignSearch(n,X,H,cap=200000){let {E,C,L}=X,N=2*n,inc=[];for(let i=0;i<E.length;i++){let m=new Map;for(let k of L[i]){m.set(k,N);N+=2;}inc.push(m)}let O=Array.from({length:N},()=>[]);const a=(u,v)=>O[u].push(v);
 for(let i=0;i<E.length;i++){let[u,v]=E[i],S=L[i].map(k=>inc[i].get(k));let F=[2*u,...S,2*v+1],R=[2*v,...S.slice().reverse().map(j=>j+1),2*u+1];for(let k=1;k<F.length;k++){a(F[k-1],F[k]);a(R[k-1],R[k]);}}
 let opts=C.map(([i,j])=>{let[a,b]=E[i],[c,d]=E[j],p=H.has(ek(a,d))&&H.has(ek(c,b)),m=H.has(ek(a,c))&&H.has(ek(b,d));ck(p||m);return p&&m?[0,1]:p?[0]:[1]});let S=Array(C.length).fill(-1),nodes=0,validChecks=0;
 function set(k,b){ck(S[k]===-1);S[k]=b;let[i,j]=C[k],u=inc[i].get(k),v=inc[j].get(k)^b;for(let r=0;r<2;r++){a(u^r,v^r);a(v^r,u^r)}}
 function del(k){let b=S[k];ck(b>=0);let[i,j]=C[k],u=inc[i].get(k),v=inc[j].get(k)^b;for(let r=0;r<2;r++){ck(O[u^r].pop()===(v^r));ck(O[v^r].pop()===(u^r))}S[k]=-1;}
 let seen=new Int32Array(N),stamp=0,Q=new Int32Array(N);
 function valid(){validChecks++;for(let a=0;a<n;a++){stamp++;let t=0,h=0;Q[t++]=2*a;seen[2*a]=stamp;while(h<t){let u=Q[h++];for(let v of O[u])if(seen[v]!==stamp){if(v<2*n&&v%2===1){let b=v>>1;if(a===b||!H.has(ek(a,b)))return false}seen[v]=stamp;Q[t++]=v}}}return true}
 for(let k=0;k<C.length;k++)if(opts[k].length===1)set(k,opts[k][0]);if(!valid())return{ok:false,nodes,validChecks};
 function rec(){nodes++;if(nodes>cap)return false;let k=-1,choice=null,stack=[];for(;;){let forced=false;k=-1;choice=null;for(let i=0;i<S.length;i++)if(S[i]<0){let good=[];for(let b of opts[i]){set(i,b);if(valid())good.push(b);del(i)}if(!good.length){for(let j=stack.length-1;j>=0;j--)del(stack[j]);return false;}if(good.length===1){set(i,good[0]);stack.push(i);forced=true;break;}if(k<0){k=i;choice=good}}
 if(!forced)break}
 if(k<0)return true;
 for(let b of choice){set(k,b);if(rec())return true;del(k)}for(let j=stack.length-1;j>=0;j--)del(stack[j]);return false}
 let ok=rec();return{ok,nodes,validChecks,sign:ok?S:undefined,capHit:nodes>cap}
}
function tryFast(d,G,layouts=3){let n=d+1,E=[...G,...Array.from({length:d},(_,i)=>[i,d])].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),H=new Set(E.map(e=>ek(...e))),nodes=0,checks=0,capHit=false;for(let i=0;i<layouts;i++){let X=layoutGeneric(n,E),q=chordSignSearch(n,X,H);nodes+=q.nodes;checks+=q.validChecks;capHit||=!!q.capHit;if(!q.ok)continue;let Z={...X,sign:q.sign},B=convertBase(n,Z),r=auditBase(B);ck(!r.self.length&&JSON.stringify(r.H)===JSON.stringify(E));return{ok:true,layout:i+1,nodes,checks,Z,r}}
 return{ok:false,nodes,checks,capHit}}
function fastScan(n=6){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let stats={n,J:0,F:0,R:0,actual:0,checks:0,nodes:0,paid:0,darts:0,layouts:{},capHit:0},bad=[];for(let z=0;z<(1<<P.length);z++){let[p,j,f]=orderedGeneral(n,z,idx);stats.J+=+j;stats.F+=+f;if(!j||!f)continue;let G=P.filter((e,i)=>z>>i&1);if(!fourRectCover(n,G).ok)continue;stats.R++;let q=tryFast(n,G,5);stats.checks+=q.checks;stats.nodes+=q.nodes;stats.capHit+=+!!q.capHit;if(!q.ok){bad.push({z,G,q});continue}stats.actual++;stats.paid+=q.r.paid;stats.darts+=q.r.darts;stats.layouts[q.layout]=(stats.layouts[q.layout]||0)+1}return{stats,bad}}

function purePair(R,S){let {l,k,r}=R,{l:p,k:q,r:s}=S;if(k>q)return purePair(S,R);return k<q&&!(l<p&&p<=k||q+1<=r&&r<s||p<l&&r>s)}
function pureCover(n,G){let H=new Set(G.map(e=>ek(...e))),E=G,options=[],byEdge=E.map(()=>[]),K=(a,b)=>H.has(ek(a,b));
 for(let k=0;k<n-1;k++)for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let ok=true;for(let i=l;i<=k;i++)for(let j=k+1;j<=r;j++)if(!K(i,j))ok=false;if(!ok)continue;let z={k,l,r,id:options.length};z.cover=E.map(([i,j],e)=>i>=l&&i<=k&&j>=k+1&&j<=r?e:-1).filter(e=>e>=0);options.push(z);for(let e of z.cover)byEdge[e].push(z.id)}
 let C=options.map((a,i)=>options.map((b,j)=>i===j?true:purePair(a,b))),selected=Array(n-1).fill(-1),covered=Array(E.length).fill(0),nodes=0;
 function rec(){nodes++;let e=-1,o=[];for(let i=0;i<E.length;i++)if(!covered[i]){let p=byEdge[i].filter(j=>selected[options[j].k]<0&&selected.every(id=>id<0||C[id][j]));if(!p.length)return false;if(e<0||p.length<o.length){e=i;o=p}}if(e<0)return true;for(let id of o){let z=options[id];selected[z.k]=id;for(let i of z.cover)covered[i]++;if(rec())return true;for(let i of z.cover)covered[i]--;selected[z.k]=-1;}return false}
 let ok=rec();return{ok,nodes,rect:ok?selected.filter(i=>i>=0).map(i=>options[i]):[]}
}
function hasModule(n,G){let H=Array.from({length:n},()=>0);for(let[a,b]of G){H[a]|=1<<b;H[b]|=1<<a}for(let l=0;l<n;l++)for(let r=l+1;r<n;r++){if(l===0&&r===n-1)continue;let mask=((1<<(r-l+1))-1)<<l,ok=true;for(let a=0;a<n;a++)if(!(mask>>a&1)){let q=H[a]&mask;if(q!==0&&q!==mask){ok=false;break}}if(ok)return[l,r];}return null}
function naturalScan(n=8,layouts=5){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let all=(1<<P.length)-1,stats={n,posets:0,J:0,F:0,R:0,nonprime:0,prime:0,actualPrime:0,checks:0,nodes:0,paid:0,darts:0,layouts:{},capHit:0,coverNodes:0},bad=[],pred=[];
 function rec(j,z){if(j===n){stats.posets++;let Gmask=all^z,[p,J,F]=orderedGeneral(n,Gmask,idx);ck(p);stats.J+=+J;stats.F+=+F;if(!J||!F)return;let G=P.filter((e,i)=>Gmask>>i&1),q=pureCover(n,G);stats.coverNodes+=q.nodes;if(!q.ok)return;stats.R++;if(hasModule(n,G)){stats.nonprime++;return}stats.prime++;let r=tryFast(n,G,layouts);stats.checks+=r.checks;stats.nodes+=r.nodes;stats.capHit+=+!!r.capHit;if(!r.ok){bad.push({z:Gmask,G,q:r,rect:q.rect});return}stats.actualPrime++;stats.paid+=r.r.paid;stats.darts+=r.r.darts;stats.layouts[r.layout]=(stats.layouts[r.layout]||0)+1;return}
  for(let a=0;a<(1<<j);a++){let ok=true;for(let i=0;i<j;i++)if((a>>i&1)&&((pred[i]&a)!==pred[i])){ok=false;break}if(!ok)continue;let y=z;for(let i=0;i<j;i++)if(a>>i&1)y|=1<<idx[i][j];pred[j]=a;rec(j+1,y);}
 }
 rec(0,0);return{stats,bad}
}

function constructPureCover(d,G,cover,prefs=[],sufs=[],detail=false){
 let E=new Map,hidden=[],F=[],V=new Set,expectedDesc=new Map,serial=0,counts={splits:0,leaves:0,grid:0,hinges:0,scaffolds:0,admissiblePrefixes:0,admissibleSuffixes:0,maxGrid:0},old=Array.from({length:d},(_,i)=>'o'+i),x='x';
 for(let v of old)V.add(v);V.add(x);
 const key=(a,b)=>a<b?a+'|'+b:b+'|'+a;
 const h=(l,r)=>{let v='v'+serial++;hidden.push(v);V.add(v);expectedDesc.set(v,[l,r]);return v};
 const add=(a,b,type)=>{ck(a!==b&&V.has(a)&&V.has(b)&&!E.has(key(a,b)),'edge unique '+[a,b,type]);E.set(key(a,b),{a,b,type});};
 const pos=(a,b)=>add(a,b,'P'),hinge=(a,b,on)=>{add(a,b,on?'H':'S');if(on)counts.hinges++;else counts.scaffolds++};
 const uniq=A=>[...new Set(A)];
 function solve(l,r,rect,P,S){
  P=uniq([...P,r]).sort((a,b)=>b-a);S=uniq([...S,l]).sort((a,b)=>a-b);ck(P.every(b=>b>=l&&b<=r)&&S.every(a=>a>=l&&a<=r));
  for(let b of P){ck(rect.every(z=>!(z.k+1<=b&&b<z.r)),'prefix admissible '+JSON.stringify({l,r,b,rect}));counts.admissiblePrefixes++}
  for(let a of S){ck(rect.every(z=>!(z.l<a&&a<=z.k)),'suffix admissible '+JSON.stringify({l,r,a,rect}));counts.admissibleSuffixes++}
  ck(rect.every(z=>l<=z.l&&z.l<=z.k&&z.k<z.r&&z.r<=r));
  if(l===r){counts.leaves++;ck(rect.length===0);let root=h(l,r),p=h(l,r),s=h(l,r),v=old[l];pos(root,p);pos(root,s);pos(p,v);pos(s,v);F.push([root,s,v,p]);return{l,r,root,left:[root,p,v],right:[root,s,v],bound:[root,p,v,s],pref:new Map([[r,p]]),suf:new Map([[l,s]])};}
  counts.splits++;let C=rect.length?rect.reduce((a,b)=>b.r-b.l>a.r-a.l?b:a):null,k=C?C.k:Math.floor((l+r)/2),aa=C?C.l:k,bb=C?C.r:k+1;
  ck(rect.every(z=>z.k===k||z.k<k&&(z.r<=k||aa<=z.l&&z.r<=bb)||z.k>k&&(z.l>k||aa<=z.l&&z.r<=bb)),'max span exact cross support');
  let Lrec=rect.filter(z=>z.k<k).map(z=>({l:z.l,k:z.k,r:Math.min(z.r,k)})),Rrec=rect.filter(z=>z.k>k).map(z=>({l:Math.max(z.l,k+1),k:z.k,r:z.r}));
  let left=solve(l,k,Lrec,P.filter(b=>b<=k),[...S.filter(a=>a<=k),aa]),right=solve(k+1,r,Rrec,[...P.filter(b=>b>=k+1),bb],S.filter(a=>a>=k+1));
  ck(S.filter(a=>a<=k).every(a=>a<=aa));ck(P.filter(b=>b>=k+1).every(b=>b>=bb));
  let Lkeys=[...left.suf.keys()].sort((a,b)=>a-b),Rkeys=[...right.pref.keys()].sort((a,b)=>b-a);
  ck(Lkeys.at(-1)===aa&&Rkeys.at(-1)===bb&&Lkeys[0]===l&&Rkeys[0]===r);
  let Li=[left.root,...Lkeys.map(a=>left.suf.get(a))],Rj=[right.root,...Rkeys.map(b=>right.pref.get(b))],ss=Li.length-1,tt=Rj.length-1;
  ck(ss>=1&&tt>=1);let IL=Li.map(v=>left.right.indexOf(v)),IR=Rj.map(v=>right.left.indexOf(v));ck(IL.every((z,i)=>z>=0&&(!i||IL[i-1]<z))&&IR.every((z,i)=>z>=0&&(!i||IR[i-1]<z)),'ordered boundary exposed gates');
  let U=Array.from({length:ss+1},(_,i)=>Array.from({length:tt+1},(_,j)=>h(expectedDesc.get(Li[i])[0],expectedDesc.get(Rj[j])[1])));
  counts.grid+=(ss+1)*(tt+1);counts.maxGrid=Math.max(counts.maxGrid,(ss+1)*(tt+1));
  for(let i=0;i<=ss;i++)for(let j=0;j<=tt;j++){pos(U[i][j],i<ss?U[i+1][j]:Rj[j]);pos(U[i][j],j<tt?U[i][j+1]:Li[i]);}
  hinge(Li[ss],Rj[tt],!!C);
  for(let i=0;i<ss;i++)for(let j=0;j<tt;j++)F.push([U[i][j],U[i+1][j],U[i+1][j+1],U[i][j+1]]);
  for(let i=0;i<ss;i++)F.push([U[i][tt],U[i+1][tt],...left.right.slice(IL[i],IL[i+1]+1).reverse()]);
  for(let j=0;j<tt;j++)F.push([U[ss][j],...right.left.slice(IR[j],IR[j+1]+1),U[ss][j+1]]);
  F.push([U[ss][tt],Rj[tt],Li[ss]]);
  let root=U[0][0],gp=U[0].concat(left.root),gs=U.map(A=>A[0]).concat(right.root),leftPath=gp.concat(left.left.slice(1)),rightPath=gs.concat(right.right.slice(1)),iL=left.bound.indexOf(Li[ss]),iR=right.bound.indexOf(Rj[tt]);ck(iL>0&&iR>0);
  let bound=gp.concat(left.bound.slice(1,iL+1),right.bound.slice(iR),right.root,gs.slice(1,-1).reverse());ck(new Set(bound).size===bound.length,'simple parent boundary');ck(bound.slice(0,leftPath.length).join()===leftPath.join()&&[bound[0],...bound.slice(-(rightPath.length-1)).reverse()].join()===rightPath.join(),'actual exposed boundary paths');ck(leftPath.slice(1).every(v=>!rightPath.includes(v)),'parent positive outer paths disjoint away from root');let olds=bound.filter(v=>old.includes(v));ck(olds.join()===old.slice(l,r+1).join(),'old boundary order');
  let pref=new Map,suf=new Map;for(let b of P){if(b<=k)pref.set(b,left.pref.get(b));else{let j=Rj.indexOf(right.pref.get(b));ck(j>=1);pref.set(b,U[0][j]);}}
  for(let a of S){if(a>=k+1)suf.set(a,right.suf.get(a));else{let i=Li.indexOf(left.suf.get(a));ck(i>=1);suf.set(a,U[i][0]);}}
  ck(pref.get(r)===U[0][1]&&suf.get(l)===U[1][0]);
  let ip=[...pref.values()].map(v=>leftPath.indexOf(v)),is=[...suf.values()].map(v=>rightPath.indexOf(v));ck(ip.every((z,i)=>z>0&&(!i||ip[i-1]<z))&&is.every((z,i)=>z>0&&(!i||is[i-1]<z)),'parent exposed gate order');
  return{l,r,root,left:leftPath,right:rightPath,bound,pref,suf};
 }
 if(d===0)return null;let Q=solve(0,d-1,cover,prefs,sufs),root=Q.root;
 pos(x,root);let outer=[root,x,...Q.bound],O=old.concat(x),ring=[];for(let i=0;i<O.length;i++){let a=O[i],b=O[(i+1)%O.length],v='bd:'+i;V.add(v);add(a,v,'R');add(v,b,'R');ring.push(a,v);let j=outer.indexOf(a),z=[a];ck(j>=0);do{j=(j+1)%outer.length;z.push(outer[j]);ck(z.length<=outer.length+1)}while(outer[j]!==b);ck(z.slice(1,-1).every(v=>!O.includes(v)));F.push(z.concat(v));}
 F.push(ring);let next=new Map([...V].map(v=>[v,new Map()])),darts=new Set;
 for(let A of F){ck(A.length>=3);for(let i=0;i<A.length;i++){let u=A[i],v=A[(i+1)%A.length],w=A[(i+2)%A.length],z=u+'>'+v;ck(E.has(key(u,v))&&!darts.has(z)&&!next.get(v).has(u),'face directed dart '+z);darts.add(z);next.get(v).set(u,w);}}
 ck(darts.size===2*E.size&&V.size-E.size+F.length===2,'contracted plane Euler');
 let rot={};for(let v of V){let M=next.get(v),a=[...M.keys()][0],u=a,A=[];ck(a!==undefined);do{A.push(u);u=M.get(u);ck(u!==undefined&&A.length<=M.size)}while(u!==a);ck(A.length===M.size,'one cyclic rotation');rot[v]=A.filter(w=>E.get(key(v,w)).type!=='S');}
 let hset=new Set(hidden),sgn=(a,b)=>{let e=E.get(key(a,b));if(e.type==='H')return '-';ck(e.type==='P');return e.a===a?'+':'-';},port=(a,b)=>hset.has(a)?a+sgn(a,b):a;
 let match=hidden.map(v=>[v+'+',v+'-']),comp=[...E.values()].filter(e=>e.type==='P'||e.type==='H').map(({a,b})=>[port(a,b),port(b,a)]),R={};
 for(let v of V)if(!hset.has(v))R[v]=rot[v].map(w=>port(w,v));else{let A=rot[v];for(let bit of ['+','-']){let i=A.findIndex((w,i)=>sgn(v,w)===bit&&sgn(v,A[(i+A.length-1)%A.length])!==bit);ck(i>=0,'both polarity blocks '+v);let B=A.slice(i).concat(A.slice(0,i)),L=B.filter(w=>sgn(v,w)===bit);ck(B.slice(0,L.length).every(w=>sgn(v,w)===bit),'bimodal actual contracted '+v);R[v+bit]=L.map(w=>port(w,v)).concat(v+(bit==='+'?'-':'+'));}}
 let q=physicalAudit(comp,match,R,O,ring),want=[...G,...Array.from({length:d},(_,i)=>[i,d])].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(want),'exact universal center support');
 let adj=new Map([...V].map(v=>[v,[]]));for(let e of E.values())if(e.type==='P')adj.get(e.a).push(e.b);let checkCount=0;for(let v of hidden){let Q=[v],S=new Set(Q);for(let u of Q)for(let a of adj.get(u))if(!S.has(a)){S.add(a);Q.push(a)}let A=old.map((a,i)=>S.has(a)?i:-1).filter(i=>i>=0),[l,r]=expectedDesc.get(v);ck(A.length===r-l+1&&A[0]===l&&A.at(-1)===r,'actual descendants exact '+v);checkCount+=A.length;}
 counts.descChecks=checkCount;counts.paid=q.paid;counts.darts=q.darts;counts.edges=q.H.length;counts.ground=d;counts.contractedDarts=darts.size;ck(q.paid<=d*d+4*d-2,'quadratic construction bound');return{q,counts,...(detail?{G,cover,prefs,sufs,physical:{old:O,comp,match,rot:R,ring},contracted:{E:[...E.values()],faces:F,expectedDesc:[...expectedDesc],outer:Q.bound}}:{})};
}
function coverConstruct(n,G){let R=pureCover(n,G);ck(R.ok);return constructPureCover(n,G,R.rect)}
function sampleConstruct(N=1000){let st={stocks:0,old:0,paid:0,darts:0,hinges:0,descChecks:0,nonbip:0,prime:0,maxPaid:0,maxGrid:0},examples=[],seen=new Set,tries=0;
 while(st.stocks<N&&tries<500000){tries++;let n=2+rnd(18),R=[];for(let k=0;k<n-1;k++)if(rnd(101)<65){let options=[];for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let z={l,k,r};if(R.every(q=>purePair(q,z)))options.push(z)}if(options.length)R.push(options[rnd(options.length)])}let H=new Map;for(let z of R)for(let a=z.l;a<=z.k;a++)for(let b=z.k+1;b<=z.r;b++)H.set(ek(a,b),[a,b]);let G=[...H.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),key=JSON.stringify([n,G,R]);if(seen.has(key))continue;seen.add(key);let q=constructPureCover(n,G,R);st.stocks++;st.old+=n+1;st.paid+=q.q.paid;st.darts+=q.q.darts;st.hinges+=q.counts.hinges;st.descChecks+=q.counts.descChecks;st.nonbip+=+!bipColor(n,G);st.prime+=+!hasModule(n,G);st.maxPaid=Math.max(st.maxPaid,q.q.paid);st.maxGrid=Math.max(st.maxGrid,q.counts.maxGrid);if(examples.length<3&&n>=7)examples.push({n,G,R,q});}
 return{st,tries,examples}}

function allAdmissible(n,R){return{P:Array.from({length:n},(_,b)=>b).filter(b=>R.every(z=>!(z.k+1<=b&&b<z.r))),S:Array.from({length:n},(_,a)=>a).filter(a=>R.every(z=>!(z.l<a&&a<=z.k)))}}
function stressConstruct(N=600){let st={stocks:0,old:0,paid:0,darts:0,hinges:0,descChecks:0,requests:0,maxPaid:0,maxGrid:0,maxN:0},tries=0;while(st.stocks<N){tries++;let n=2+rnd(44),R=[];for(let k=0;k<n-1;k++)if(rnd(101)<68){let options=[];for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let z={l,k,r};if(R.every(q=>purePair(q,z)))options.push(z)}if(options.length)R.push(options[rnd(options.length)])}
 let H=new Map;for(let z of R)for(let a=z.l;a<=z.k;a++)for(let b=z.k+1;b<=z.r;b++)H.set(ek(a,b),[a,b]);let G=[...H.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),{P,S}=allAdmissible(n,R),q=constructPureCover(n,G,R,P,S);st.stocks++;st.old+=n+1;st.paid+=q.q.paid;st.darts+=q.q.darts;st.hinges+=q.counts.hinges;st.descChecks+=q.counts.descChecks;st.requests+=P.length+S.length;st.maxPaid=Math.max(st.maxPaid,q.q.paid);st.maxGrid=Math.max(st.maxGrid,q.counts.maxGrid);st.maxN=Math.max(st.maxN,n)}
 return{st,tries}}
function extremeConstruct(){let A=[];for(let n of [1,2,3,5,10,20,40,70])for(let full of [false,true]){let R=full?Array.from({length:n-1},(_,k)=>({l:0,k,r:n-1})):[],G=[];if(full)for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)G.push([a,b]);let {P,S}=allAdmissible(n