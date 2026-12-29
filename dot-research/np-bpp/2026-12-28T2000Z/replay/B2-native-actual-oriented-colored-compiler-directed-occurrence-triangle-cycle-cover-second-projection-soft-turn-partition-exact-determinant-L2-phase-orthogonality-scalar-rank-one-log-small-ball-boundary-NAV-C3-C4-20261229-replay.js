const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a;},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],pow=(a,k)=>{let z=R(1);while(k--)z=mul(z,a);return z;};
const C=(a,b=0n)=>[BigInt(a),BigInt(b)],ca=(a,b)=>[a[0]+b[0],a[1]+b[1]],cn=a=>[-a[0],-a[1]],cs=(a,b)=>ca(a,cn(b)),cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],cz=a=>!a[0]&&!a[1],ce=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function cd(a,b){let n=b[0]*b[0]+b[1]*b[1],p=cm(a,[b[0],-b[1]]);if(!n||p[0]%n||p[1]%n)throw Error('Bareiss nonexact');return [p[0]/n,p[1]/n];}
function det(M){let A=M.map(x=>x.map(y=>[...y])),p=C(1),sg=1;for(let k=0;k<A.length-1;k++){let i=k;while(i<A.length&&cz(A[i][k]))i++;if(i===A.length)return C(0);if(i!==k){[A[i],A[k]]=[A[k],A[i]];sg=-sg;}let z=A[k][k];for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++)A[i][j]=cd(cs(cm(z,A[i][j]),cm(A[i][k],A[k][j])),p);p=z;}let z=A[A.length-1][A.length-1];return sg<0?cn(z):z;}
function make(n,k){
 let rows=Array.from({length:n},(_,i)=>[i,(i+1)%n,(i+k)%n]),occ=Array.from({length:n},()=>[]),slot=Array.from({length:n},()=>[]);rows.forEach((a,r)=>a.forEach(v=>{let j=occ[v].length;occ[v].push(r);slot[r].push([v,j]);}));if(occ.some(a=>a.length!==3))throw Error('degree');
 let native=[],colors=[],mats=[],pay=Array.from({length:n},()=>[]);
 function row(color){let id=native.length;native.push([]);colors.push(color);return id;}
 for(let r=0;r<n;r++)for(let k=0;k<3;k++)pay[r].push(row(k));
 let groups=Array.from({length:n},()=>[Array.from({length:3},()=>({r:[]})),Array.from({length:3},()=>({r:[]}))]);
 for(let v=0;v<n;v++)for(let side=0;side<2;side++)for(let a=0;a<3;a++)for(let r=0;r<3;r++)groups[v][side][a].r.push(row((r+(side===0?1:2))%3));
 const mat=ids=>{let id=mats.length;mats.push(ids);ids.forEach(r=>native[r].push(id));return id;},cl=Array.from({length:n},()=>Array.from({length:3},()=>[]));
 for(let v=0;v<n;v++)for(let a=0;a<3;a++)for(let r=0;r<3;r++){let l=(a+(r===2?1:0))%3,u=(a+(r===1?1:0))%3;cl[v][a].push(mat([pay[occ[v][a]][r],groups[v][0][l].r[r],groups[v][1][u].r[r]]));}
 for(let v=0;v<n;v++)for(let side=0;side<2;side++)for(let a=0;a<3;a++){let g=groups[v][side][a];g.p=mat(g.r);g.q=mat(g.r);}
 let N=21*n,Cc=7*n;if(native.length!==N||mats.length!==N||native.some(a=>a.length!==3||new Set(a).size!==3)||mats.some(a=>new Set(a.map(r=>colors[r])).size!==3))throw Error('actual cubic/color');
 let Rset=new Set(native.map(a=>[...a].sort((x,y)=>x-y).join(',')));if(Rset.size!==N)throw Error('rows distinct');let seen=new Set([0]),Q=[0];for(let j=0;j<Q.length;j++){let v=Q[j];for(let a of v<N?native[v].map(e=>e+N):mats[v-N])if(!seen.has(a)){seen.add(a);Q.push(a);}}if(Q.length!==2*N)throw Error('conn');
 let D=colors.map((c,r)=>c===1?r:-1).filter(x=>x>=0);
 function test(M,cols){let ct=new Int8Array(N);for(let e of M)for(let r of mats[e])ct[r]++;return cols.every(c=>ct.every((x,r)=>colors[r]!==c||x===1));}
 function fw(y){let M=[];for(let v=0;v<n;v++)for(let a=0;a<3;a++)if(y[v][a])M.push(...cl[v][a]);else M.push(groups[v][0][a].q,groups[v][1][a].q);return M;}
 function gw(y){let M=[];for(let v=0;v<n;v++)for(let a=0;a<3;a++){if(y[v][a])M.push(cl[v][a][1]);M.push(y[v][(a+1)%3]?cl[v][a][0]:groups[v][0][a].q);M.push(y[v][(a+2)%3]?cl[v][a][2]:groups[v][1][a].q);}return M;}
 function rowword(B){let y=Array.from({length:n},()=>new Int8Array(3));for(let r=0;r<n;r++){let[v,a]=slot[r][B[r]];y[v][a]=1;}return y;}
 return{n,N,Cc,rows,occ,slot,mats,native,colors,cl,groups,fw,gw,test,rowword,D};
}
function run(n,k){
 let A=make(n,k),{rows,occ,slot,mats,colors,N,Cc,fw,gw,test,rowword}=A,hist=Array(n+1).fill(0),rowHist=Array(n+1).fill(0),keys=new Set(),swapped=0,minH=Infinity,examples=[],gcount=0;
 let seed=(0x971a06bc^n^k)>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
 let xi=Array.from({length:n},()=>Array.from({length:3},()=>{let a=BigInt(1+rand()%3),p=rand()%4;return [C(a),C(0n,a),C(-a),C(0n,-a)][p];}));
 let M=Array.from({length:n},()=>Array.from({length:n},()=>C(0)));
 for(let v=0;v<n;v++)for(let a=0;a<3;a++){let b=(a+2)%3;M[occ[v][a]][occ[v][b]]=ca(M[occ[v][a]][occ[v][b]],cm(xi[v][a],xi[v][b]));}
 let signed=C(0),roots=0n,moment1=R(1,4),lambda=R(1,16),l2=R(0),Z=R(0);
 for(let S=0;S<3**n;S++){let z=S,B=[];for(let r=0;r<n;r++){B.push(z%3);z=Math.floor(z/3);}let y=rowword(B),t=y.filter(a=>a[0]+a[1]+a[2]===1||a[0]+a[1]+a[2]===2).length;rowHist[t]++;
  let f=fw(y);if(f.length!==Cc||!A.test(f,[1,2]))throw Error('first face');let counts=new Int8Array(N);for(let e of f)for(let r of mats[e])counts[r]++;if(counts.filter(c=>c%2===0).length!==4*t)throw Error('face D');
  let g=gw(y),to=B.map((j,r)=>{let[v,a]=slot[r][j];return occ[v][(a+2)%3];}),ok=new Set(to).size===n;
  if(A.test(g,[0,1])!==ok)throw Error('second PM mapping');if(!ok)continue;gcount++;if(g.length!==Cc)throw Error('gsize');
  let incoming=Array(n).fill(-1);for(let r=0;r<n;r++)incoming[to[r]]=slot[r][B[r]][0];let turns=B.reduce((z,j,r)=>z+Number(slot[r][j][0]!==incoming[r]),0);if(turns!==t)throw Error('turn count');
  let key=[],m1=0,cycles=0,seen=new Set(),sg=1;for(let v=0;v<n;v++)for(let a=0;a<3;a++){let m=y[v][a]+y[v][(a+1)%3];key.push(m);if(m===1)m1++;let r=(m+(y[v][(a+1)%3]+y[v][(a+2)%3])-(y[v][(a+2)%3]+y[v][a]))/2;
  // m_a=b_a+b_{a+1}, invert b_a=(m_a+m_{a+2}−m_{a+1})/2, checked separately below.
  }
  for(let v=0;v<n;v++){let a=key.slice(3*v,3*v+3);for(let j=0;j<3;j++)if((a[j]+a[(j+2)%3]-a[(j+1)%3])/2!==y[v][j])throw Error('odd triangle inverse');}
  let K=key.join('');if(keys.has(K)||m1!==2*t)throw Error('nonorthogonal');keys.add(K);
  let val=C(1);for(let v=0;v<n;v++)for(let a=0;a<3;a++)for(let k=0;k<key[3*v+a];k++)val=cm(val,xi[v][a]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(to[i]>to[j])sg=-sg;signed=ca(signed,sg===1?val:cn(val));hist[t]++;Z=add(Z,pow(lambda,t));let w=R(1);for(let k of key)if(k===1)w=mul(w,moment1);if(!eq(w,pow(lambda,t)))throw Error('moment');l2=add(l2,w);
  let fMap=new Map(),gMap=new Map();for(let e of f)fMap.set(mats[e].find(r=>colors[r]===1),e);for(let e of g)gMap.set(mats[e].find(r=>colors[r]===1),e);let H=0;for(let[r,e]of fMap)if(gMap.get(r)!==e)H++;if(H!==4*t)throw Error('same-b agreement');
  if(t===0)roots++; // both actual target
 }
 let dd=det(M);if(!ce(dd,signed)||!eq(l2,Z))throw Error('det L2');
 text({n,k,N,Cc,rowChoices:3**n,rowHist,cycleCovers:gcount,turnHist:hist,distinctTurnMonomials:keys.size,rainbow:roots.toString(),L2AtLambda:lambda.join('/'),turnPartition:Z.join('/'),detEvaluation:dd.map(a=>a.toString()),allActualFaceCountsChecked:true,oddTriangleInjectivity:true});
}
run(6,2);run(6,3);run(9,3);
