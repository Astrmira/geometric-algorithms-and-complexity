function types(max=3){let L=[];function gen(k,A){if(k===max+1){let m=A.reduce((x,p)=>x+(1<<max)>>0,0);m=A.reduce((x,p)=>x+(1<<(max-p.t)),0);L.push({A:[...A],m,key:A.map(p=>[p.e,p.d,p.t].join("")).join(".")||"-"});return}gen(k+1,A);for(let t=Math.max(1,k);t<=max;t++)for(let d=k;d<=t;d++)gen(k+1,[...A,{e:k,d,t}])}gen(0,[]);return L}
function feasibleRows(Rows,full=false,end=false,Dlocal=null,begin=false){
let n=Rows.reduce((s,r)=>s+r.length,0),found=null,P=[],R=[];
function check(){
 let E=P.map(p=>p.d+p.y),e=P.map(p=>p.e+p.y),y=P.map(p=>p.y),S=P.map(p=>p.d+p.y-p.t);
 let pref=[],suf=[];for(let j=0;j<n;j++)pref[j]=Math.max(j?pref[j-1]:-1,y[j]);for(let j=n-1;j>=0;j--)suf[j]=Math.min(j+1<n?suf[j+1]:100000,y[j]);
 let sign=Array.from({length:n},()=>Array.from({length:n},()=>new Int8Array(n)));
 function put(i,j,k,s){let v=sign[i][j][k];if(v&&v!==s)return false;sign[i][j][k]=s;return true}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(y[i]>=y[j]){if(e[j]<=e[i])return false;for(let h=0;h<i;h++)if(!put(h,i,j,1))return false}
 if(e[i]>=e[j]){if(y[i]>=y[j])return false;for(let k=j+1;k<n;k++)if(!put(i,j,k,1))return false}}
 for(let i=0;i<n;i++)if(y[i]<Rows.length-1&&e[i]>y[i]){let r=P.findIndex((p,j)=>j>i&&p.y===y[i]+1);if(r<0)return false;for(let h=0;h<i;h++)if(y[h]>=y[i]&&!put(h,i,r,-1))return false;for(let k=r+1;k<n;k++)if(!put(i,r,k,1))return false}
 // exact local constraint: all observed caps force edge i->j type2, j->k type1.
 function checkRanks(F1=null,F2=null,FL=null,FU=null){
 if(!F1){F1=Array.from({length:n},()=>Array(n).fill(false));F2=Array.from({length:n},()=>Array(n).fill(false));FL=Array.from({length:n},()=>Array.from({length:n},(_,j)=>y[j]));FU=Array.from({length:n},()=>[...e])}
 let typedChanged=false;function set1(i,j){if(F2[i][j])return false;if(!F1[i][j]){F1[i][j]=true;typedChanged=true}return true}function set2(i,j){if(F1[i][j])return false;if(!F2[i][j]){F2[i][j]=true;typedChanged=true}return true}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(FL[i][j]>FU[i][j])return false;if(FL[i][j]>y[j]&&!set2(i,j))return false;if(FU[i][j]<e[i]+1&&!set1(i,j))return false;if(F1[i][j]){if(y[j]<=y[i])return false;for(let k=j+1;k<n;k++)if(!put(i,j,k,1))return false}if(F2[i][j]){if(e[j]<=e[i])return false;for(let h=0;h<i;h++)if(!put(h,i,j,1))return false}}
 let changed=true;while(changed){changed=false;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
 let s=sign[i][j][k];if(!s){let canCap=e[j]>e[i]&&y[k]>y[j],canCup=e[k]>=y[i]+2&&(y[i]<y[j]||e[k]>=e[i]+2);if(!canCap&&!canCup)return false;if(!canCap||!canCup){s=canCap?-1:1;sign[i][j][k]=s;changed=true}}if(s===-1){
 if(e[j]<=e[i]||y[k]<=y[j])return false;
 for(let h=0;h<i;h++){if(!sign[h][i][j]){sign[h][i][j]=1;changed=true}else if(sign[h][i][j]!==1)return false}
 for(let l=k+1;l<n;l++){if(!sign[j][k][l]){sign[j][k][l]=1;changed=true}else if(sign[j][k][l]!==1)return false}
 }
 // cup constraints for length2 and forced type2 first
 if(s===1){let zz=y[i]+2;if(y[i]>=y[j]||Array.from({length:n-k-1},(_,l)=>k+1+l).some(l=>sign[i][j][l]===-1))zz=e[i]+2;if(e[k]<zz)return false}
 }
 // signotope condition 4 ordered triples at most one change; force by possible completion 
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){
 let Q=[[i,j,k],[i,j,l],[i,k,l],[j,k,l]],V=Q.map(a=>sign[a[0]][a[1]][a[2]]),opts=[];
 for(let s of [-1,1])for(let pos=1;pos<=4;pos++){let W=Array.from({length:4},(_,a)=>a<pos?s:-s);if(W.every((w,a)=>V[a]===0||V[a]===w)&&!(W[0]===-1&&W[3]===-1))opts.push(W)}
 if(!opts.length)return false;for(let a=0;a<4;a++)if(!V[a]&&opts.every(W=>W[a]===opts[0][a])){let [h,p,q]=Q[a];sign[h][p][q]=opts[0][a];changed=true}
 }
 } 
 // Check longest known cup/cap; maximal actual incoming-state lower bound via e_i for forced type2 edge.
 let U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0)),V=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++){
 let cu=Array.from({length:n},()=>Array(n).fill(0)),ca=Array.from({length:n},()=>Array(n).fill(0));
 for(let j=i+1;j<n;j++){cu[i][j]=ca[i][j]=1;for(let h=i+1;h<j;h++){for(let g=i;g<h;g++){if(sign[g][h][j]===1&&cu[g][h])cu[h][j]=Math.max(cu[h][j],cu[g][h]+1);if(sign[g][h][j]===-1&&ca[g][h])ca[h][j]=Math.max(ca[h][j],ca[g][h]+1)}}U[i][j]=Math.max(...cu.map(a=>a[j]));C[i][j]=Math.max(...ca.map(a=>a[j]));if(U[i][j]+C[i][j]-1>E[j]-S[i])return false}
 }
 if(Dlocal!==null)for(let i=0;i<n;i++)if(S[i]+Math.max(...C[i])>Dlocal)return false;
 for(let j=0;j<n;j++)for(let i=0;i<j;i++){let is2=y[i]>=y[j]||F2[i][j],is1=e[i]>=e[j]||F1[i][j];for(let k=j+1;k<n;k++)if(sign[i][j][k]===-1)is2=true;for(let h=0;h<i;h++)if(sign[h][i][j]===-1)is1=true;if(is1&&is2)return false;if(is1&&!set1(i,j))return false;if(is2&&!set2(i,j))return false;V[i][j]=Math.max(FL[i][j],y[j],y[i]+1,is2?e[i]+1:-100);for(let h=0;h<i;h++)V[i][j]=Math.max(V[i][j],V[h][i]+1-(sign[h][i][j]===1?0:P[i].t));if(V[i][j]>y[j]){if(is1||!set2(i,j))return false;V[i][j]=Math.max(V[i][j],e[i]+1)}if(V[i][j]>Math.min(FU[i][j],is1?y[j]:e[j]))return false}
 // Backward upper bound from selected outgoing terms. Omitted terms may only reduce actual state.
 let Ub=Array.from({length:n},()=>Array(n).fill(0));for(let j=n-1;j>=0;j--){let u0=E[j];for(let k=j+1;k<n;k++)u0=Math.min(u0,Ub[j][k]-1);if(u0<y[j])return false;for(let i=0;i<j;i++){let is1=e[i]>=e[j]||F1[i][j],is2=y[i]>=y[j]||F2[i][j];for(let h=0;h<i;h++)if(sign[h][i][j]===-1)is1=true;for(let k=j+1;k<n;k++)if(sign[i][j][k]===-1)is2=true;let v=Math.min(FU[i][j],is1?y[j]:e[j]);for(let k=j+1;k<n;k++)v=Math.min(v,Ub[j][k]-1+(sign[i][j][k]===1?0:P[j].t));if(v<y[j]||v<V[i][j])return false;if(v<e[i]+1){if(is2||!set1(i,j))return false;v=Math.min(v,y[j])}Ub[i][j]=v}}
 // Backward interval lower bound with boundary omitted rows conservatively treated.
 let L=Array.from({length:n},()=>Array(n).fill(0));for(let j=n-1;j>=0;j--){
 let base=E[j];if(!begin&&pref[j]<2)base=Math.min(base,y[j]);else if(!end&&y[j]+3>=Rows.length)base=Math.min(base,Rows.length-1);
 let singleton=base;for(let k=j+1;k<n;k++)singleton=Math.min(singleton,L[j][k]-1);if(singleton>y[j])return false;
 for(let i=0;i<j;i++){let v=base;for(let k=j+1;k<n;k++)v=Math.min(v,L[j][k]-1+(sign[i][j][k]===-1?P[j].t:0));L[i][j]=Math.max(v,y[j],V[i][j],FL[i][j]);let is1=e[i]>=e[j]||F1[i][j];for(let h=0;h<i;h++)if(sign[h][i][j]===-1)is1=true;if(L[i][j]>y[j]){if(is1||!set2(i,j))return false;L[i][j]=Math.max(L[i][j],e[i]+1)}if(L[i][j]>(is1?y[j]:e[j])||L[i][j]>Ub[i][j])return false}
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(L[i][j]>FL[i][j]){FL[i][j]=L[i][j];typedChanged=true}if(Ub[i][j]<FU[i][j]){FU[i][j]=Ub[i][j];typedChanged=true}}
 for(let j=0;j<n;j++)for(let a=0;a<j;a++)for(let b=a+1;b<j;b++){let s=sign[a][b][j];if(!s)continue;let lo=s===1?a:b,hi=s===1?b:a;if(FL[lo][j]>FU[hi][j])return false;if(FL[lo][j]>FL[hi][j]){FL[hi][j]=FL[lo][j];typedChanged=true}if(FU[hi][j]<FU[lo][j]){FU[lo][j]=FU[hi][j];typedChanged=true}if(F2[lo][j]&&!set2(hi,j))return false;if(F1[hi][j]&&!set1(lo,j))return false}
 for(let j=0;j<n;j++){if(begin&&(end||suf[j]<=Rows.length-3)){let mx=y[j];for(let i=0;i<j;i++)mx=Math.max(mx,FU[i][j]);if(mx<e[j])return false;let best=-1;for(let h=0;h<j;h++){let ok=true;for(let i=0;i<j;i++)if(i!==h){let s=i<h?sign[i][h][j]:-sign[h][i][j];if(s!==1){ok=false;break}}if(ok){best=h;break}}if(best>=0&&FL[best][j]<e[j]){FL[best][j]=e[j];typedChanged=true}}
 if((begin||pref[j]>=2)&&(end||y[j]<=Rows.length-2)&&E[j]>y[j]){let cand=[];for(let k=j+1;k<n;k++)if(FL[j][k]<=y[j]+1)cand.push(k);if(!cand.length)return false;if(cand.length===1&&FU[j][cand[0]]>y[j]+1){FU[j][cand[0]]=y[j]+1;typedChanged=true}}}
 if(typedChanged)return checkRanks(F1,F2,FL,FU);return true }
 if(!checkRanks())return false;
 if(full){ // exact exhaustive signs with necessary checks. copy state for branch
 function dfs(){let a;outer:for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!sign[i][j][k]){a=[i,j,k];break outer}if(!a)return true;let save=sign.map(M=>M.map(R=>new Int8Array(R)));for(let s of [1,-1]){let [i,j,k]=a;sign[i][j][k]=s;if(checkRanks()&&dfs())return true;sign=save.map(M=>M.map(R=>new Int8Array(R)))}return false}
 if(!dfs())return false;
 }
 found={P:P.map(p=>[p.y,p.e,p.d,p.t]),sign:sign.map(M=>M.map(R=>Array.from(R)))};return true
}
let C=Rows.map(()=>0);
function inter(){if(P.length===n)return check();for(let r=0;r<Rows.length;r++){let p=Rows[r][C[r]];if(!p)continue;if(end&&r===Rows.length-1&&P.length!==n-1)continue;if(P.some(q=>q.y>=r&&q.e+q.y>=p.e+r))continue;P.push({...p,y:r});C[r]++;if(inter())return true;C[r]--;P.pop()}return false}
inter();return found
}
const ck=(b,s)=>{if(!b)throw Error(s||"ck")};let T=types(),L=T.map(v=>v.A.filter(p=>p.t<=2)),hi=T.map(v=>v.A.filter(p=>p.t===3).length),m=T.map((v,i)=>v.m-hi[i]),prop=T.map((v,i)=>L[i].length===3&&L[i].every((p,j)=>p.e===j)&&L[i][1].d===L[i][1].t),top=i=>T[i].A.slice(0,-1).every(p=>p.d<p.t),key=I=>I.join(",");
function step(i,d,h){if(hi[i]+h>1)return null;let nd=d+m[i]-8,nh=h+hi[i];if(!(nd===0||nd===2)||nd+nh<=0)return null;if(m[i]===10){if(d!==0||!prop[i])return null}else if(m[i]===8){if(prop[i]!== (d===2))return null}else if(m[i]===6){if(d!==2||prop[i])return null}else return null;return{d:nd,h:nh}}
let allow=T.map((_,i)=>i).filter(i=>[0,2].some(d=>[0,1].some(h=>step(i,d,h)))),allowed=new Set(allow),G=T.map(()=>[]),S={states:T.length,allowed:allow.length,pairChecks:0,pairEdges:0,tripleChecks:0,tailSequences:0,safeTerminals:0,tailChecks:0,starts:0,reachable:0,transitions:0};
for(let i of allow)for(let j of allow){S.pairChecks++;if(feasibleRows([T[i].A,T[j].A],true,false,null,false)){G[i].push(j);S.pairEdges++}}
let bad=new Set();for(let I of [[66,59,64],[66,59,74],[66,82,98],[66,83,58],[66,83,80],[66,98,64],[66,98,74],[67,58,64],[67,58,74],[67,80,64],[67,80,74],[75,64,64],[75,64,74],[75,66,58],[75,66,80],[75,74,64],[75,74,74],[66,59,66],[59,66,58],[66,82,59],[82,59,64],[66,82,82],[82,82,98],[66,82,83],[82,83,58],[66,98,66],[67,58,66],[67,80,66],[75,64,66],[75,66,82],[66,82,58],[75,74,66]]){ck(I.every(i=>allowed.has(i)));S.tripleChecks++;ck(!feasibleRows(I.map(i=>T[i].A),true,false,null,false),"Admitted bad triple "+I);bad.add(key(I))}
let opts=[0,1,2].map(a=>T.map((v,i)=>i).filter(i=>hi[i]===0&&T[i].A.every((p,j)=>p.d-p.t<=-a-1-(j<T[i].A.length-1)))),final=[1,2].map(t=>T.findIndex(v=>v.key==="00"+t)),tail=[];
function gen(a,p,m0){for(let t=Math.max(1,a);t<=2;t++)tail.push({p:p.concat(final[t-1]),m:m0+T[final[t-1]].m});if(a===2)return;for(let i of opts[a])gen(a+1,p.concat(i),m0+T[i].m)}
gen(0,[],0);tail=tail.filter(q=>q.m===8);S.tailSequences=tail.length;let safe=new Set();for(let I of [[66,98],[67,58],[67,80],[75,64],[75,74]]){let J=I.filter(i=>i>=0);ck(J.every(i=>allowed.has(i)));for(let q of tail){S.tailChecks++;ck(!feasibleRows(J.concat(q.p).map(i=>T[i].A),true,true,J.length,false),"Unsafe tail "+I)}safe.add(key(I));S.safeTerminals++}
let Q=[],seen=new Set();for(let i of allow){let q=step(i,0,0);if(q)Q.push({p:[i],...q})}S.starts=Q.length;
for(let a=0;a<Q.length;a++){let {p,d,h}=Q[a],i=p.at(-1),j=p.at(-2)??-1;ck(!top(i)||d!==0||h!==1||safe.has(key([j,i])),"Unverified terminal "+JSON.stringify({p,d,h}));for(let k of G[i]){let q=step(k,d,h);if(!q||j>=0&&bad.has(key([j,i,k])))continue;S.transitions++;let x=key([i,k,q.d,q.h]);if(seen.has(x))continue;seen.add(x);Q.push({p:p.concat(k),...q})}}
S.reachable=Q.length;console.log(JSON.stringify(S,null,2));