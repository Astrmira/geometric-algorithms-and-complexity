
function solve(n){
 let N=(1<<n)-1,c=new Int8Array(n),aord=new Int8Array(n),pa=new Int8Array(4),t=n-8,S={n,cNodes:0,cLeaves:0,cRank3:0,cRobust0:0,cBank:0,cDAG:0,dNodes:0,dLeaves:0,dHeights:0,dRobust:0,dArc:0,dOverlap:0,dAdj:0,dStrong:0,dJ:0,found:null};
 if(t<2||t>5)throw Error("n");
 let pop=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
 function lowbit(x){return 31-Math.clz32(x&-x);}
 function robust(seq,len,k=2){
  let E=new Int8Array(n),F=new Int8Array(n),L=new Int8Array(len+1);
  for(let i=0;i<n;i++){let a=1;for(let j=0;j<i;j++)if(seq[j]<seq[i])a=Math.max(a,E[j]+1);E[i]=a;}
  for(let i=n-1;i>=0;i--){let a=1;for(let j=i+1;j<n;j++)if(seq[j]>seq[i])a=Math.max(a,F[j]+1);F[i]=a;}
  for(let i=0;i<n;i++)if(E[i]+F[i]===len+1)L[E[i]]++;
  for(let j=1;j<=len;j++)if(L[j]<k)return false;return true;
 }
 function arcs(seq,orderInput,orderOutput){
  let L=new Uint8Array(n*n),D=new Uint8Array(n),A=[];
  for(let a=0;a<n;a++){for(let i=a;i<n;i++){let x=seq[i],v=1;for(let j=a;j<i;j++)if(seq[j]<x)v=Math.max(v,D[j]+1);D[i]=v;L[a*n+x]=Math.max(L[a*n+x],v);}for(let b=1;b<n;b++)L[a*n+b]=Math.max(L[a*n+b],L[a*n+b-1]);}
  let f=(a,b)=>a>=n||b<0?0:L[a*n+b];
  for(let a=0;a<n;a++)for(let b=0;b<n;b++){let z=f(a,b)-f(a+1,b)-f(a,b-1)+f(a+1,b-1);if(z){if(z!==1)throw Error("mixed");A.push([orderInput[a],orderOutput[b]]);}}return A;
 }
 function local(I,r,C){let q=(r+1)%3,src=0,snk=0;for(let i=0;i<C.length;i++)for(let j=0;j<C.length;j++){let x=C[i],y=C[j];if(I[r][x]<I[r][y]&&I[q][x]<I[q][y]){src|=1<<x;snk|=1<<y;}}return pop(src)>=2&&pop(snk)>=2;}
 function finish(v2,v3){
  S.cLeaves++;
  if(!robust(aord,3,2))return;S.cRobust0++;
  let seq0=new Int8Array(n),aa=Array.from({length:n},(_,i)=>i);for(let i=0;i<n;i++)seq0[i]=c[i];let E0=arcs(seq0,aa,aord);
  let fo=E0.findIndex(e=>e[1]===aord[0]),fi=E0.findIndex(e=>e[0]===n-1);if(fo===fi||fo<0||fi<0||E0.some(e=>e[0]===0||e[1]===aord[n-1]))return;
  let m2=(c[E0[fi][1]]===v2&&v3-v2>=3),m3=(v3-v2>=2&&v3<=n-3&&robust(aord,3,3));if(!m2&&!m3)return;S.cBank++;
  let pred=new Int32Array(n),us=E0[fo][0];for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(c[x]<c[y]||y<=us)pred[x]|=1<<y;pred[0]|=N^1;
// No-coherent chirality: c pattern 312 forbids d order k,i,j.
let bans=aa.map(()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(c[j]<c[k]&&c[k]<c[i])bans[i].push([1<<k,1<<j]);
  // m=2 has rank-one high-c suffix at v3; m=3 has rank two there.
  if(!m3)for(let i=v3;i<n;i++)for(let j=i+1;j<n;j++)pred[aord[i]]|=1<<aord[j];
  let done=0;while(done!==N){let old=done;for(let x=0;x<n;x++)if(!(done>>x&1)&&!(pred[x]&~done))done|=1<<x;if(old===done)return;}S.cDAG++;
  let d=new Int8Array(n),dord=new Int8Array(n),s1=new Int8Array(n),s2=new Int8Array(n),t1=new Int8Array(4),t2=new Int8Array(6),th=new Int8Array(3),ts=new Int8Array(4);
  function df(mask,k,l1,l2,lh,ls,maxc,loops){
   S.dNodes++;
   if(k===n){
    S.dLeaves++;if(l1!==3||l2!==t||loops!==2||ls!==3)return;S.dHeights++;
    for(let i=0;i<n;i++)s1[i]=c[dord[i]];
    if(!robust(s1,3,3)||!robust(dord,t,2))return;S.dRobust++;
    let seqG=new Int8Array(n),seqH=new Int8Array(n);for(let i=0;i<n;i++){seqG[i]=d[aord[i]];seqH[i]=dord[i];}
    let E1=arcs(seqG,aord,dord),E2=arcs(seqH,dord,aa),I1=E1.findIndex(e=>e[0]===aord[n-1]),O1=E1.findIndex(e=>e[1]===dord[0]),Q=E2.findIndex(e=>e[0]===0&&e[1]===0);
    if(Q<0||I1<0||O1<0||I1===O1||E1.length!==3||E2.length!==t)throw Error("bank");S.dArc++;
    let M=[];for(let i=0;i<E0.length;i++)if(i!==fo)for(let j=0;j<E1.length;j++)if(j!==I1&&c[E0[i][1]]<=c[E1[j][0]])M.push([i,j]);
    if(M.length===2){if(!m2||M.some(p=>p[0]!==fi))return;}else if(M.length===3){if(!m3||new Set(M.map(p=>p[0])).size!==2||new Set(M.map(p=>p[1])).size!==2)return;}else return;S.dOverlap++;
    if(E0.some(f=>E1.some(g=>f[1]===g[0]))||E1.some(g=>g[1]===0))return;S.dAdj++;
    let I=[aa,c,d],gMin=Math.min(...M.map(([i,j])=>c[E1[j][0]]));if(!local(I,0,aa.filter(x=>c[x]<=gMin)))return;
    if(M.length===3&&!local(I,1,aa.filter(x=>c[x]>=v3)))return;S.dStrong++;
    let J=0,equal=false;
    for(let f of E0)for(let g of E1)for(let h of E2){if(h[1]>f[0]||c[f[1]]>c[g[0]]||d[g[1]]>d[h[0]])continue;
     let src=false,tgt=false;for(let x=0;x<n;x++){if(x>=h[1]&&c[x]>=c[f[1]]&&d[x]>=d[g[1]])src=true;if(x<=f[0]&&c[x]<=c[g[0]]&&d[x]<=d[h[0]])tgt=true;}
     if(src&&tgt){J++;if(f[1]===g[0]||g[1]===h[0]||h[1]===f[0])equal=true;}
    }
    if(J===n-1&&!equal){S.dJ++;S.found={I:I.map(A=>Array.from(A)),E:[E0,E1,E2],J,M};}return;
   }
   let available=N^mask;while(available){let x=lowbit(available);available^=1<<x;if(pred[x]&~mask)continue;if(bans[x].some(([a,b])=>(mask&a)&&!(mask&b)))continue;if(l1===3&&x>dord[k-1])continue;if(k===0&&c[x]===n-1)continue;
    let a=0,b=0;while(a<l1&&t1[a]<c[x])a++;while(b<l2&&t2[b]<x)b++;
    let m1=l1+(a===l1),m2d=l2+(b===l2),L=loops+(c[x]>maxc);if(m1>3||m2d>t||L>2||k===n-1&&m1>l1)continue;
    let h=-1,sh=lh,o3=0;if(c[x]>=v3){h=0;while(h<lh&&th[h]<c[x])h++;sh=lh+(h===lh);if(sh>2||!m3&&sh>1)continue;o3=th[h];th[h]=c[x];}
    let j=-1,s=ls,o4=0;if(c[x]>v2){j=0;while(j<ls&&ts[j]<c[x])j++;s=ls+(j===ls);o4=ts[j];ts[j]=c[x];}
    let o1=t1[a],o2=t2[b];t1[a]=c[x];t2[b]=x;d[x]=k;dord[k]=x;
    df(mask|(1<<x),k+1,m1,m2d,sh,s,Math.max(maxc,c[x]),L);t1[a]=o1;t2[b]=o2;if(h>=0)th[h]=o3;if(j>=0)ts[j]=o4;if(S.found)return;
   }
  }
  df(0,0,0,0,0,0,-1,0);
 }
 function cf(mask,k,len,mx,loops,sm,ec,v2,v3){S.cNodes++;if(k===n){if(len===3&&loops===2)finish(v2,v3);return;}let available=N^mask;while(available){let x=lowbit(available);available^=1<<x;
   if(k===0&&x===0||k===n-1&&x===n-1)continue;let j=0;while(j<len&&pa[j]<x)j++;if(j===3)continue;let l=len+(j===len),L=loops+(x>mx);if(L>2)continue;if(k===n-1&&l>len)continue;
   let z2=v2,z3=v3;if(len===1&&l===2)z2=k;if(len===2&&l===3){if(ec<2||pop(sm)<2||k-z2<2){S.cRank3++;continue;}z3=k;}
   let o=pa[j];pa[j]=x;c[x]=k;aord[k]=x;let small=mask&((1<<x)-1);cf(mask|(1<<x),k+1,l,Math.max(mx,x),L,sm|small,ec+(small!==0),z2,z3);pa[j]=o;if(S.found)return;
  }}
 cf(0,0,0,-1,0,0,0,-1,-1);return S;
}

let args=process.argv.slice(2).map(Number);console.log(JSON.stringify((args.length?args:[10,11]).map(solve),null,2));
