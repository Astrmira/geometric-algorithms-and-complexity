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
 for(let i=0;i<n;i++)if(y[i]<Rows.length-1&&e[i]>y[i]){let r=P.findIndex((p,j)=>j>i&&p.y===y[i]+1);if(r<0)continue;let off=P[r].e;let prefix=true;for(let k=0;k<off;k++)if(!Rows[y[i]+1].some(p=>p.e===k)){prefix=false;break}if(!prefix)continue;for(let h=0;h<i;h++)if(y[h]>=y[i]&&!put(h,i,r,-1))return false;for(let k=r+1;k<n;k++)if(!put(i,r,k,1))return false}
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
 let L=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){L[i][j]=Math.max(y[j],V[i][j],FL[i][j]);if(L[i][j]>Ub[i][j])return false;}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(L[i][j]>FL[i][j]){FL[i][j]=L[i][j];typedChanged=true}if(Ub[i][j]<FU[i][j]){FU[i][j]=Ub[i][j];typedChanged=true}}
 for(let j=0;j<n;j++)for(let a=0;a<j;a++)for(let b=a+1;b<j;b++){let s=sign[a][b][j];if(!s)continue;let lo=s===1?a:b,hi=s===1?b:a;if(FL[lo][j]>FU[hi][j])return false;if(FL[lo][j]>FL[hi][j]){FL[hi][j]=FL[lo][j];typedChanged=true}if(FU[hi][j]<FU[lo][j]){FU[lo][j]=FU[hi][j];typedChanged=true}if(F2[lo][j]&&!set2(hi,j))return false;if(F1[hi][j]&&!set1(lo,j))return false}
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
let T=types(2),prop=T.map(v=>v.A.length===3&&v.A.every((p,j)=>p.e===j)&&v.A[1].d===v.A[1].t),neutral=i=>T[i].m===4&&!prop[i],nontight=i=>neutral(i)&&T[i].A[0].t===1&&T[i].A[0].e===0&&T[i].A[0].d===0,top=i=>T[i].A.slice(0,-1).every(p=>p.d<p.t),allow=T.map((v,i)=>i).filter(i=>T[i].m>=1&&T[i].m<=5&&(T[i].m!==5||prop[i])),key=I=>I.join(",");const ck=(b,s)=>{if(!b)throw Error(s||"ck")};let G=T.map(()=>[]),S={states:T.length,allowed:allow.length,pairs:0,edges:0,triples:0,starts:1,reachable:0,trans:0,gatePaths:0,tailCandidates:0,tailChecks:0};for(let i of allow)for(let j of allow){if(prop[i]&&(T[j].m>4||T[j].m===4&&!prop[j]))continue;S.pairs++;if(feasibleRows([T[i].A,T[j].A],true,false,null,false)){G[i].push(j);S.edges++}}
let bad=new Set(["18,34,10","18,34,13","18,37,10","18,37,13","19,2,10","19,2,13","19,5,10","19,5,13","19,16,10","19,16,13","19,33,10","19,33,13","19,38,10","19,38,13","18,35,9","18,35,14","19,3,9","19,3,14","19,17,9","19,17,14","22,34,10","22,34,13","22,37,10","22,37,13","23,2,10","23,2,13","23,5,10","23,5,13","23,16,10","23,16,13","23,33,10","23,33,13","23,38,10","23,38,13","19,39,9","19,39,14","18,34,11","18,35,15","18,37,11","19,2,11","19,3,15","19,5,11","19,16,11","19,17,15","22,35,9","22,35,14","23,3,9","23,3,14","23,17,9","23,17,14","23,39,9","23,39,14","19,33,11","19,38,11","19,39,15","22,34,11","22,35,15","22,37,11","23,2,11","23,3,15","23,5,11","23,16,11","23,17,15","23,33,11","23,38,11","23,39,15"]);for(let K of bad){let I=K.split(",").map(Number);S.triples++;ck(!feasibleRows(I.map(i=>T[i].A),true,false,null,false),"triple "+K)}
let opts=[0,1].map(a=>T.map((v,i)=>i).filter(i=>T[i].A.every((p,j)=>p.d-p.t<=-a-1-(j<T[i].A.length-1)))),final=[1,2].map(t=>T.findIndex(v=>v.key==="00"+t)),tail=[];function gen(a,p,m){for(let t=Math.max(1,a);t<=2;t++)tail.push({p:p.concat(final[t-1]),m:m+T[final[t-1]].m,end:true});if(a===2){tail.push({p,m,end:false});return}for(let i of opts[a])gen(a+1,p.concat(i),m+T[i].m)}gen(0,[],0);tail=tail.filter(q=>q.m<=4);S.tailCandidates=tail.length;
function gate(p){if(p.length<3)return false;let R=T[p[1]].A,A=T[p[2]].A;if(!R.some(q=>q.e<=1))return false;if(A.some(q=>q.e===0&&q.d===0))return true;if(A.some(q=>q.e===0)&&A.some(q=>q.e===1&&q.d===1))return true;if(p.length>=4&&R.some(q=>q.e===1)&&A.some(q=>q.e===0)&&T[p[3]].A.some(q=>q.e===0&&q.d===0))return true;return false}
let i0=T.findIndex(v=>v.key==="001.111.222"),Q=[{p:[i0],d:1}],seen=new Set();for(let a=0;a<Q.length;a++){let {p,d}=Q[a],i=p.at(-1),j=p.at(-2)??-1;ck(!nontight(i)||d>0,"unsafe regular "+JSON.stringify({p,d}));if(p.length>1&&top(i)&&!prop[i]&&d<=0){for(let q of tail)if(q.m+d>=3&&!gate(p.concat(q.p))){S.tailChecks++;let J=p.slice(-2);ck(!feasibleRows(J.concat(q.p).map(i=>T[i].A),true,q.end,J.length,false),"unsafe tail "+JSON.stringify({p,d,q}));}}for(let k of G[i]){let nd=d+T[k].m-4;if(nd< -1||nd>1||j>=0&&bad.has(key([j,i,k])))continue;if(p.length===1&&(!T[k].A.every(p=>p.e!==0||p.d>=1)||T[k].A.some(p=>p.e===0)&&!T[k].A.every(p=>p.e!==1||p.d>=2)))continue;let next=p.concat(k);if(gate(next)){S.gatePaths++;continue}S.trans++;let v=key(next.slice(0,4).concat(next.slice(-2),nd));if(seen.has(v))continue;seen.add(v);Q.push({p:next,d:nd})}}S.reachable=Q.length;console.log(JSON.stringify(S,null,2));