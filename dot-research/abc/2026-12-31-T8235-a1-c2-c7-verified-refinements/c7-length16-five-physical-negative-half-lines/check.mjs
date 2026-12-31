function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}



function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n);for(let k=0,v=1n;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i];}return r;}));}
function cofactors(S){let n=S.length-1,A=Array.from({length:n},(_,i)=>S.slice(0,n).map(r=>r[i]).concat(-S[n][i])),d=1n;
for(let k=0;k<n;k++){let r=k;while(r<n&&!A[r][k])r++;if(r===n)return null;if(r!==k)[A[r],A[k]]=[A[k],A[r]];let p=A[k][k],R=A[k];for(let i=0;i<n;i++)if(i!==k){let P=A[i],q=P[k];for(let j=0;j<=n;j++){let u=P[j]*p-R[j]*q;P[j]=u/d;if(P[j]*d!==u)throw Error("nonexact fraction free");}}d=p;}
let y=A.map(r=>r[n]).concat(d);for(let k=0;k<n;k++)if(y.reduce((a,v,i)=>a+v*S[i][k],0n)!==0n)throw Error("bad nullspace");return y;}
function balanced(v,B){let p=[];while(v){let r=v%B;if(r>B/2n)r-=B;if(r<-(B/2n))r+=B;p.push(r);v=(v-r)/B;}return p;}
function ev(p,x){return p.reduceRight((s,v)=>s*x+v,0n)}
function cut(p){let a=p.slice();while(a.length&&!a[0])a.shift();if(!a.length)throw Error("zero");while(ev(a,1n)===0n){let v=0n,q=Array(a.length-1);for(let i=a.length-1;i>=1;i--){v+=a[i];q[i-1]=v}a=q;}return a;}
function shifted(p,x){let a=[];for(let z of p.slice().reverse()){let b=Array(a.length+1).fill(0n);for(let i=0;i<a.length;i++){b[i]+=x*a[i];b[i+1]+=a[i]}b[0]+=z;a=b;}return a;}
function exp(n,b){let e=0;while(n>1&&n%b===0){e++;n/=b;}if(n!==1)throw Error("not power");return e;}
let R=[{"w":"0123143545060265","t":[0,8,8200,8204,8460,8716,8780,9292,9420,11468,11472,11984,11988,11996,12004,16100],"I":[73,12,55,8,57,7,13,83,86,20,26,58,89,54,46,3,52,61,39,66,33,65,6,95,0]},{"w":"0123143405065264","t":[0,531441,532170,532413,532414,532495,591544,5374513,5394196,6988519,6988546,6995107,6995116,6995119,6997306,7174453],"I":[2,39,0,6,94,54,74,83,19,13,45,37,33,7,26,65,64,95,71,61,4,88,44,86,49]},{"w":"0123143452060564","t":[0,27,19710,21897,22626,22707,22708,4805677,5337118,5337127,5337370,5337373,5343934,5402983,5580130,7174453],"I":[58,14,19,39,92,33,50,6,93,42,65,8,26,66,4,31,88,7,89,83,61,86,77,95,0]},{"w":"0123453514060265","t":[0,531441,532170,532413,538974,539055,598104,2192427,2192428,2369575,2371762,2371789,2371792,2371801,2391484,7174453],"I":[52,66,73,0,77,1,55,13,45,40,83,88,34,89,2,95,19,46,6,27,65,56,7,86,21]},{"w":"0123134254060563","t":[0,16384,17408,17664,18176,22272,22288,24336,24340,24341,24373,32565,32693,32701,32703,32767],"I":[31,26,64,13,77,65,34,94,19,15,56,58,88,6,45,38,52,7,89,83,66,40,95,87,0]}],B=1n<<448n,fact=1n;for(let i=2n;i<=24n;i++)fact*=i;
if(fact*3375n**24n>=B/2n)throw Error("bound");
let out=[];
for(let[q,r]of R.entries()){let base=q===0||q===4?2:3,E=r.t.slice(1).map((x,i)=>exp(x-r.t[i],base)),t=[0n];for(let e of E)t.push(t.at(-1)+B**BigInt(e));
let A=rows([...r.w].map(Number),t),S=r.I.map(i=>A[i]),y=cofactors(S);if(!y)throw Error("rank");let D=bareiss(S.slice(0,-1));if(D!==y.at(-1)&&D!==-y.at(-1))throw Error("not signed cofactor; independent last determinant");let p=y.map(v=>balanced(v,B));let s=ev(p[0],BigInt(base))>0n?1n:-1n;p=p.map(v=>cut(v.map(x=>x*s)));let lead=p.map(v=>v.at(-1)>0n?1:-1),passes=null,tries=[];
for(let t=base;t<=32;t++){let Z=p.map(v=>shifted(v,BigInt(t))),n=Z.filter(v=>v[0]<=0n||v.some(x=>x<0n)).length;tries.push([t,n]);if(!n){passes={threshold:t,coefficients:Z.reduce((a,b)=>a+b.length,0)};break;}}
let result={w:r.w,base,E,lead,passes,tries,maxdeg:Math.max(...p.map(q=>q.length-1))};out.push(result);console.log(JSON.stringify({...result,independent_last_minor:true,all_comparison_identities_exact:true}));
}

