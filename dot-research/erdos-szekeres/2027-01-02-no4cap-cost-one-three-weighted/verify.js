function types(max=3){let L=[];function gen(k,A){if(k===max+1){let m=A.reduce((x,p)=>x+(1<<max)>>0,0);m=A.reduce((x,p)=>x+(1<<(max-p.t)),0);L.push({A:[...A],m,key:A.map(p=>[p.e,p.d,p.t].join("")).join(".")||"-"});return}gen(k+1,A);for(let t=Math.max(1,k);t<=max;t++)for(let d=k;d<=t;d++)gen(k+1,[...A,{e:k,d,t}])}gen(0,[]);return L}
function feasibleRows(Rows,full=false){
let n=Rows.reduce((s,r)=>s+r.length,0),found=null,P=[],R=[];
function check(){
 let E=P.map(p=>p.d+p.y),e=P.map(p=>p.e+p.y),y=P.map(p=>p.y),S=P.map(p=>p.d+p.y-p.t);
 let sign=Array.from({length:n},()=>Array.from({length:n},()=>new Int8Array(n)));
 function put(i,j,k,s){let v=sign[i][j][k];if(v&&v!==s)return false;sign[i][j][k]=s;return true}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(y[i]>=y[j]){if(e[j]<=e[i])return false;for(let h=0;h<i;h++)if(!put(h,i,j,1))return false}
 if(e[i]>=e[j]){if(y[i]>=y[j])return false;for(let k=j+1;k<n;k++)if(!put(i,j,k,1))return false}}
 for(let i=0;i<n;i++)if(y[i]<Rows.length-1&&e[i]>y[i]){let r=P.findIndex((p,j)=>j>i&&p.y===y[i]+1);if(r<0)return false;for(let h=0;h<i;h++)if(y[h]>=y[i]&&!put(h,i,r,-1))return false;for(let k=r+1;k<n;k++)if(!put(i,r,k,1))return false}
 // exact local constraint: all observed caps force edge i->j type2, j->k type1.
 function checkRanks(){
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
 for(let j=0;j<n;j++)for(let i=0;i<j;i++){let is2=y[i]>=y[j],is1=e[i]>=e[j];for(let k=j+1;k<n;k++)if(sign[i][j][k]===-1)is2=true;for(let h=0;h<i;h++)if(sign[h][i][j]===-1)is1=true;if(is1&&is2)return false;V[i][j]=Math.max(y[j],y[i]+1,is2?e[i]+1:-100);for(let h=0;h<i;h++)V[i][j]=Math.max(V[i][j],V[h][i]+1-(sign[h][i][j]===1?0:P[i].t));if(V[i][j]>(is1?y[j]:e[j]))return false}
 // Backward interval lower bound with boundary omitted rows conservatively treated.
 let L=Array.from({length:n},()=>Array(n).fill(0));for(let j=n-1;j>=0;j--){
 let base=E[j];if(y[j]<2)base=Math.min(base,y[j]);else if(y[j]+3>=Rows.length)base=Math.min(base,Rows.length-1);
 let singleton=base;for(let k=j+1;k<n;k++)singleton=Math.min(singleton,L[j][k]-1);if(singleton>y[j])return false;
 for(let i=0;i<j;i++){let v=base;for(let k=j+1;k<n;k++)v=Math.min(v,L[j][k]-1+(sign[i][j][k]===-1?P[j].t:0));L[i][j]=Math.max(v,y[j],V[i][j]);let is1=e[i]>=e[j];for(let h=0;h<i;h++)if(sign[h][i][j]===-1)is1=true;if(L[i][j]>(is1?y[j]:e[j]))return false}
 }
 return true }
 if(!checkRanks())return false;
 if(full){ // exact exhaustive signs with necessary checks. copy state for branch
 function dfs(){let a;outer:for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!sign[i][j][k]){a=[i,j,k];break outer}if(!a)return true;let save=sign.map(M=>M.map(R=>new Int8Array(R)));for(let s of [1,-1]){let [i,j,k]=a;sign[i][j][k]=s;if(checkRanks()&&dfs())return true;sign=save.map(M=>M.map(R=>new Int8Array(R)))}return false}
 if(!dfs())return false;
 }
 found={P:P.map(p=>[p.y,p.e,p.d,p.t]),sign:sign.map(M=>M.map(R=>Array.from(R)))};return true
}
let C=Rows.map(()=>0);
function inter(){if(P.length===n)return check();for(let r=0;r<Rows.length;r++){let p=Rows[r][C[r]];if(!p)continue;if(P.some(q=>q.y>=r&&q.e+q.y>=p.e+r))continue;P.push({...p,y:r});C[r]++;if(inter())return true;C[r]--;P.pop()}return false}
inter();return found
}
function feasibleEndRows(Rows,full=false,end=false,Dlocal=null){
let n=Rows.reduce((s,r)=>s+r.length,0),found=null,P=[],R=[];
function check(){
 let E=P.map(p=>p.d+p.y),e=P.map(p=>p.e+p.y),y=P.map(p=>p.y),S=P.map(p=>p.d+p.y-p.t);
 let sign=Array.from({length:n},()=>Array.from({length:n},()=>new Int8Array(n)));
 function put(i,j,k,s){let v=sign[i][j][k];if(v&&v!==s)return false;sign[i][j][k]=s;return true}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(y[i]>=y[j]){if(e[j]<=e[i])return false;for(let h=0;h<i;h++)if(!put(h,i,j,1))return false}
 if(e[i]>=e[j]){if(y[i]>=y[j])return false;for(let k=j+1;k<n;k++)if(!put(i,j,k,1))return false}}
 for(let i=0;i<n;i++)if(y[i]<Rows.length-1&&e[i]>y[i]){let r=P.findIndex((p,j)=>j>i&&p.y===y[i]+1);if(r<0)return false;for(let h=0;h<i;h++)if(y[h]>=y[i]&&!put(h,i,r,-1))return false;for(let k=r+1;k<n;k++)if(!put(i,r,k,1))return false}
 // exact local constraint: all observed caps force edge i->j type2, j->k type1.
 function checkRanks(){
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
 for(let j=0;j<n;j++)for(let i=0;i<j;i++){let is2=y[i]>=y[j],is1=e[i]>=e[j];for(let k=j+1;k<n;k++)if(sign[i][j][k]===-1)is2=true;for(let h=0;h<i;h++)if(sign[h][i][j]===-1)is1=true;if(is1&&is2)return false;V[i][j]=Math.max(y[j],y[i]+1,is2?e[i]+1:-100);for(let h=0;h<i;h++)V[i][j]=Math.max(V[i][j],V[h][i]+1-(sign[h][i][j]===1?0:P[i].t));if(V[i][j]>(is1?y[j]:e[j]))return false}
 // Backward interval lower bound with boundary omitted rows conservatively treated.
 let L=Array.from({length:n},()=>Array(n).fill(0));for(let j=n-1;j>=0;j--){
 let base=E[j];if(y[j]<2)base=Math.min(base,y[j]);else if(!end&&y[j]+3>=Rows.length)base=Math.min(base,Rows.length-1);
 let singleton=base;for(let k=j+1;k<n;k++)singleton=Math.min(singleton,L[j][k]-1);if(singleton>y[j])return false;
 for(let i=0;i<j;i++){let v=base;for(let k=j+1;k<n;k++)v=Math.min(v,L[j][k]-1+(sign[i][j][k]===-1?P[j].t:0));L[i][j]=Math.max(v,y[j],V[i][j]);let is1=e[i]>=e[j];for(let h=0;h<i;h++)if(sign[h][i][j]===-1)is1=true;if(L[i][j]>(is1?y[j]:e[j]))return false}
 }
 return true }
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
const ck=(b,s)=>{if(!b)throw Error(s||"ck")};let T=types(),allowed=T.map((v,i)=>i).filter(i=>T[i].A.every(p=>p.t!==2)),allow=new Set(allowed),bad=[[69,103,64],[71,103,64],[65,65,95],[65,103,64],[70,101,64],[70,103,64],[71,61,64],[71,63,64],[71,97,64],[71,102,64],[71,103,93],[71,103,101],[69,103,65],[69,103,68],[69,103,69],[71,103,65],[71,103,68],[71,103,69],[65,103,65],[65,103,68],[65,103,69],[70,101,65],[70,101,68],[70,101,69],[70,103,65],[70,103,68],[70,103,69],[71,61,65],[71,61,68],[71,61,69],[71,63,65],[71,63,68],[71,63,69],[71,97,65],[71,97,68],[71,97,69],[71,102,65],[71,102,68],[71,102,69],[71,103,70],[71,103,71],[71,103,95],[71,103,103],[71,105,65],[71,111,103],[71,103,121],[103,121,121],[121,121,400],[71,103,127],[127,13,103],[13,103,64],[69,103,121],[103,121,127],[127,15,103],[15,103,64],[70,101,121],[121,121,407],[121,407,103],[407,103,64],[70,101,125],[101,125,401],[125,401,65],[401,65,65],[71,13,121],[13,121,121],[121,121,463],[121,463,103],[463,103,64],[71,15,121],[15,121,127],[127,117,103],[71,61,121],[127,119,103],[119,103,64],[71,61,125],[61,125,457],[125,457,65],[457,65,65],[71,103,126],[103,126,401],[126,401,65],[401,65,70],[65,103,121],[103,121,126],[121,126,457],[126,457,65],[457,65,70],[71,63,121],[63,121,121],[121,121,401],[121,401,65],[401,65,71],[71,97,121],[121,121,457],[121,457,65],[457,65,71],[71,102,121],[127,9,65],[9,65,65],[71,105,121],[105,121,127],[127,113,65],[113,65,65],[71,110,121],[110,121,127],[127,117,121],[117,121,121],[121,121,456],[71,119,121],[119,121,127],[127,119,121],[119,121,126],[121,126,400],[65,71,145],[71,145,121],[145,121,127],[121,127,145],[127,145,121],[145,121,126],[121,126,456],[65,71,148],[71,148,121],[148,121,127],[121,127,148],[127,148,121],[65,71,150],[71,150,121],[150,121,127],[121,127,150],[127,150,121],[71,153,121],[153,121,127],[127,153,121],[65,71,156],[71,156,121],[156,121,127],[127,153,125],[153,125,404],[125,404,101],[71,158,121],[158,121,127],[121,127,156],[127,156,125],[156,125,406],[125,406,101],[71,161,121],[161,121,127],[127,158,125],[158,125,460],[125,460,101],[65,71,164],[71,164,121],[164,121,127],[127,161,125],[161,125,462],[125,462,101],[71,166,121],[166,121,127],[127,166,121],[65,71,513],[71,513,121],[513,121,127],[121,127,513],[127,513,121],[65,71,516],[71,516,121],[516,121,127],[121,127,516],[127,516,121],[65,71,518],[71,518,121],[518,121,127],[121,127,518],[127,518,121],[70,101,120],[127,13,120],[13,120,121],[71,15,120],[15,120,121],[127,15,120],[71,61,120],[127,117,120],[117,120,121],[71,63,120],[63,120,121],[127,119,120],[119,120,121],[71,97,120],[127,153,120],[153,120,121],[71,102,120],[127,158,120],[158,120,121],[71,105,120],[105,120,121],[127,159,401],[159,401,65],[401,65,95],[65,95,64],[71,110,120],[110,120,121],[127,161,120],[161,120,121],[71,166,120],[166,120,121],[127,161,121],[161,121,121],[121,121,404],[121,404,101],[65,127,164],[127,164,120],[164,120,121],[121,127,164],[71,63,125],[63,125,145],[125,145,120],[145,120,121],[127,166,125],[166,125,117],[125,117,103],[71,97,125],[97,125,148],[125,148,120],[148,120,121],[127,159,457],[159,457,65],[457,65,95],[65,95,68],[95,68,101]],safe=[[70,101,1],[71,61,1],[71,97,1],[71,102,1]],G=T.map(()=>[]),S={states:T.length,allowed:allowed.length,pairChecks:0,pairEdges:0,tripleChecks:0,tailSequences:0,safeTerminals:0,tailChecks:0,starts:0,reachable:0,transitions:0,maxDebt:0};
for(let i of allowed)for(let j of allowed){S.pairChecks++;if(feasibleRows([T[i].A,T[j].A],true)){G[i].push(j);S.pairEdges++}}
let bad3=new Set();for(let I of bad){ck(I.length===3&&I.every(i=>allow.has(i)));S.tripleChecks++;ck(!feasibleRows(I.map(i=>T[i].A),true),"Bad triple actually admitted: "+I);bad3.add(I.join(","))}
let opts=[0,1,2,3].map(a=>allowed.filter(i=>T[i].A.every((p,j)=>p.d-p.t<=-a-1-(j<T[i].A.length-1)))),final=[1,2,3].map(t=>T.findIndex(v=>v.key==="00"+t)),tails=[];
function gen(a,p,m){for(let t=Math.max(1,a);t<=3;t++)if(allow.has(final[t-1]))tails.push({p:p.concat(final[t-1]),m:m+T[final[t-1]].m});if(a===3)return;for(let i of opts[a])gen(a+1,p.concat(i),m+T[i].m)}
gen(0,[],0);tails=tails.filter(q=>q.m<=8);S.tailSequences=tails.length;let safeTop=new Set();for(let [a,i,b]of safe){let I=a<0?[i]:[a,i];ck(I.every(j=>allow.has(j)));for(let q of tails.filter(q=>q.m+b>8)){S.tailChecks++;ck(!feasibleEndRows(I.concat(q.p).map(j=>T[j].A),true,true,I.length),"Unsafe terminal: "+[a,i,b]);}safeTop.add([a,i,b].join(","));S.safeTerminals++}
const top=i=>T[i].A.slice(0,-1).every(p=>p.d<p.t),heads=i=>T[i].A.filter(p=>p.t===1).length,key=I=>I.join(","),analytic=(a,b,c)=>!(heads(a)===2&&T[a].A.length>2&&heads(b)===2&&heads(c)===2);
let Q=allowed.filter(i=>T[i].m>8).map(i=>({p:[i],b:T[i].m-8})),seen=new Set();S.starts=Q.length;for(let h=0;h<Q.length;h++){let {p,b}=Q[h],i=p.at(-1),a=p.at(-2)??-1;S.maxDebt=Math.max(S.maxDebt,b);ck(b<=8,"overflow "+JSON.stringify(p));ck(!top(i)||safeTop.has(key([a,i,b])),"unverified terminal "+JSON.stringify({p,b}));for(let j of G[i]){let c=b+T[j].m-8;if(c<=0)continue;if(a>=0&&(!analytic(a,i,j)||bad3.has(key([a,i,j]))))continue;S.transitions++;let k=key([i,j,c]);if(seen.has(k))continue;seen.add(k);Q.push({p:p.concat(j),b:c})}}
S.reachable=Q.length;console.log(JSON.stringify(S,null,2));
