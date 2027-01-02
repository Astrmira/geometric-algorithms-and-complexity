
function solve(n){
 let N=(1<<n)-1, c=new Int8Array(n), aord=new Int8Array(n), pa=new Int8Array(5), S={n,cNodes:0,cLeaves:0,cRank3:0,cHighStrip:0,cRobust0:0,cDAG:0,dNodes:0,dLeaves:0,dHeights:0,dRobust:0,dArc:0,dOverlap:0,dAdj:0,dLocal:0,dJ:0,localKeys:[],found:null};
 let pop=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
 function lowbit(x){return 31-Math.clz32(x&-x);}
 function robust(seq, len){
  let E=new Int8Array(n),F=new Int8Array(n),L=new Int8Array(len+1);
  for(let i=0;i<n;i++){let a=1;for(let j=0;j<i;j++)if(seq[j]<seq[i])a=Math.max(a,E[j]+1);E[i]=a;}
  for(let i=n-1;i>=0;i--){let a=1;for(let j=i+1;j<n;j++)if(seq[j]>seq[i])a=Math.max(a,F[j]+1);F[i]=a;}
  for(let i=0;i<n;i++)if(E[i]+F[i]===len+1)L[E[i]]++;
  for(let j=1;j<=len;j++)if(L[j]<2)return false;return true;
 }
 function arcs(seq, orderInput, orderOutput){let L=new Uint8Array(n*n),D=new Uint8Array(n),A=[];
  for(let a=0;a<n;a++){
   for(let i=a;i<n;i++){let x=seq[i],v=1;for(let j=a;j<i;j++)if(seq[j]<x)v=Math.max(v,D[j]+1);D[i]=v;L[a*n+x]=Math.max(L[a*n+x],v);}
   for(let b=1;b<n;b++)L[a*n+b]=Math.max(L[a*n+b],L[a*n+b-1]);
  }
  let f=(a,b)=>a>=n||b<0?0:L[a*n+b];
  for(let a=0;a<n;a++)for(let b=0;b<n;b++){let z=f(a,b)-f(a+1,b)-f(a,b-1)+f(a+1,b-1);if(z){if(z!==1)throw Error("mixed");A.push([orderInput[a],orderOutput[b]]);}}
  return A;
 }
 function local(I,r,C){let q=(r+1)%3,src=0,snk=0;for(let i=0;i<C.length;i++)for(let j=0;j<C.length;j++){let x=C[i],y=C[j];if(I[r][x]<I[r][y]&&I[q][x]<I[q][y]){src|=1<<x;snk|=1<<y;}}return pop(src)>=2&&pop(snk)>=2;}
 function finish(len,v2,v3){
  S.cLeaves++;
  if(n===11&&len!==4)return;let t=n-1-len-2;if(t<2||t>4)return;
  let sl=new Int8Array(5),l=0,sm=0,ec=0,seen=0,u2=-1,u3=-1;
  for(let x=n-1;x>=0;x--){
   let y=n-1-c[x],j=0;while(j<l&&sl[j]<y)j++;
   if(j===2&&l===2){u3=x;if(ec<2||pop(sm)<2||u2-u3<2)return;break;}
   if(j===1&&l===1)u2=x;
   if(j){sm|=seen&((1<<y)-1);ec++;}
   seen|=1<<y;sl[j]=y;if(j===l)l++;
  }
  if(u3<0)return;S.cHighStrip++;
  if(!robust(aord,len))return;S.cRobust0++;
  let seq0=new Int8Array(n),aa=Array.from({length:n},(_,i)=>i);
  for(let i=0;i<n;i++)seq0[i]=c[i];let E0=arcs(seq0,aa,aord);
  let p=aord[n-1],q=0,fo=E0.findIndex(e=>e[1]===aord[0]),fi=E0.findIndex(e=>e[0]===n-1);
  if(fo<0||fi<0||fo===fi||E0.some(e=>e[0]===q||e[1]===p))return;
  // Necessary reversed comparisons from pair consistency and rank-one corner strips.
  let pred=new Int32Array(n);
  for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(c[x]<c[y]||y<=u3)pred[x]|=1<<y;
  for(let i=v3;i<n;i++)for(let j=i+1;j<n;j++)pred[aord[i]]|=1<<aord[j];
  for(let x=0;x<n;x++)if(x!==p)pred[x]|=1<<p;pred[q]|=N^(1<<q);
  // Fast cycle prune.
  let done=0;while(done!==N){let old=done;for(let x=0;x<n;x++)if(!(done>>x&1)&&!(pred[x]&~done))done|=1<<x;if(old===done)return;}
  S.cDAG++;
  let d=new Int8Array(n),dord=new Int8Array(n),seq1=new Int8Array(n),seq2=new Int8Array(n),t1=new Int8Array(5),t2=new Int8Array(5);
  function df(mask,k,l1,l2){
   S.dNodes++;if(k===n){S.dLeaves++;if(l1+l2!==n-1-len||Math.min(l1,l2)!==2||Math.max(l1,l2)!==t)return;S.dHeights++;
    // Global height preservation of both outer roles.
    for(let i=0;i<n;i++)seq1[i]=c[dord[i]];
    if(!robust(seq1,l1)||!robust(dord,l2))return;S.dRobust++;
    let seqG=new Int8Array(n),seqH=new Int8Array(n);
    for(let i=0;i<n;i++){seqG[i]=d[aord[i]];seqH[i]=dord[i];}
    let E1=arcs(seqG,aord,dord),E2=arcs(seqH,dord,aa),P=E1.findIndex(e=>e[0]===p&&e[1]===p),Q=E2.findIndex(e=>e[0]===q&&e[1]===q);
    if(P<0||Q<0||E1.length!==l1||E2.length!==l2)throw Error("bank");
    if(E1.some((e,j)=>j!==P&&e[0]===e[1])||E2.some((e,j)=>j!==Q&&e[0]===e[1]))throw Error("universal");
    S.dArc++;
    let M0=[],M2=[];for(let i=0;i<E0.length;i++)if(i!==fo)for(let j=0;j<E1.length;j++)if(j!==P&&c[E0[i][1]]<=c[E1[j][0]])M0.push([i,j]);
    for(let i=0;i<E2.length;i++)if(i!==Q)for(let j=0;j<E0.length;j++)if(j!==fi&&E2[i][1]<=E0[j][0])M2.push([i,j]);
    if(M0.length!==1||M2.length!==1)return;S.dOverlap++;
    // Minimum-counter no counted equality, all pairs of these consecutive banks extend via the universal third anchor.
    if(E0.some(f=>E1.some(g=>f[1]===g[0]))||E2.some(h=>E0.some(f=>h[1]===f[0])))return;S.dAdj++;
    let [[F,G]]=M0,[[H,B]]=M2,I=[aa,c,d],v=c[E1[G][0]],u=E2[H][1],w=c[E0[F][1]],z=E0[B][0];
    if(!local(I,0,aa.filter(x=>c[x]<=v))||!local(I,1,aa.filter(x=>c[x]>=w))||!local(I,0,aa.filter(x=>x>=u))||!local(I,2,aa.filter(x=>x<=z)))return;S.dLocal++;S.localKeys.push(Array.from(c).join(',')+'|'+Array.from(d).join(','));
    let J=0,equal=false;
    for(let f of E0)for(let g of E1)for(let h of E2){if(h[1]>f[0]||c[f[1]]>c[g[0]]||d[g[1]]>d[h[0]])continue;
     let src=false,tgt=false;for(let x=0;x<n;x++){if(x>=h[1]&&c[x]>=c[f[1]]&&d[x]>=d[g[1]])src=true;if(x<=f[0]&&c[x]<=c[g[0]]&&d[x]<=d[h[0]])tgt=true;}
     if(src&&tgt){J++;if(f[1]===g[0]||g[1]===h[0]||h[1]===f[0])equal=true;}
    }
    if(J===n-1&&!equal){S.dJ++;S.found={I:I.map(A=>Array.from(A)),E:[E0,E1,E2],J};}
    return;
   }
   let available=N^mask;while(available){let x=lowbit(available);available^=1<<x;if(pred[x]&~mask)continue;
    let a=0,b=0;while(a<l1&&t1[a]<c[x])a++;while(b<l2&&t2[b]<x)b++;
    let m1=l1+(a===l1),m2=l2+(b===l2);
    if(Math.max(m1,m2)>t||(m1>2&&m2>2))continue;
    let o1=t1[a],o2=t2[b];t1[a]=c[x];t2[b]=x;d[x]=k;dord[k]=x;
    df(mask|(1<<x),k+1,m1,m2);t1[a]=o1;t2[b]=o2;if(S.found)return;
   }
  }
  df(0,0,0,0);
 }
 function cf(mask,k,len,mx,loops,sm,ec,v2,v3){
  S.cNodes++;if(k===n){if(len>=3&&loops>=2&&loops<len)finish(len,v2,v3);return;}
  let available=N^mask;while(available){let x=lowbit(available);available^=1<<x;
   if(k===0&&x===0||k===n-1&&x===n-1)continue;
   let j=0;while(j<len&&pa[j]<x)j++;if(j===4)continue;let l=len+(j===len),L=loops+(x>mx);if(L>3)continue;
   if(k===n-1&&l>len)continue; // c-max root cannot be critical output.
   let z2=v2,z3=v3;
   if(len===1&&l===2)z2=k;
   if(len===2&&l===3){if(ec<2||pop(sm)<2||k-z2<2){S.cRank3++;continue;}z3=k;}
   let o=pa[j];pa[j]=x;c[x]=k;aord[k]=x;
   let small=mask&((1<<x)-1);cf(mask|(1<<x),k+1,l,Math.max(mx,x),L,sm|small,ec+(small!==0),z2,z3);pa[j]=o;if(S.found)return;
  }
 }
 cf(0,0,0,-1,0,0,0,-1,-1);return S;
}

let args=process.argv.slice(2).map(Number); console.log(JSON.stringify((args.length?args:[8,9,10,11]).map(solve),null,2));
