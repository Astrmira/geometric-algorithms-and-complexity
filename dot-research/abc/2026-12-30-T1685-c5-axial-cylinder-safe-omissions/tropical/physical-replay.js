
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0?1:x<0?-1:0,sgB=x=>x>0n?1:x<0n?-1:0,mask=A=>A.reduce((s,i)=>s|1<<i,0);
function* comb(n,k,l=0,A=[]){if(!k){yield A;return}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,i+1,[...A,i]);}
function makeConfig(rad,labels,alpha){
 let n=labels.length,place=[1];for(let m of rad)place.push(place.at(-1)*m);let dig=labels.map(j=>rad.map((m,p)=>Math.floor(j/place[p])%m));let Vcost=new Map,Vcoef=new Map;
 function diff(i,j){let a=dig[i],b=dig[j],p=a.findIndex((v,h)=>v!==b[h]);assert(p>=0,'duplicate tuple');return [place[p],b[p]-a[p]]}
 for(let J of comb(n,3)){let [i,j,k]=J,d1=diff(i,j),d2=diff(i,k),d3=diff(j,k),M=mask(J);Vcost.set(M,d1[0]+d2[0]+d3[0]);Vcoef.set(M,d1[1]*d2[1]*d3[1]);}
 let arow=[],lift=new Map,ties4=0,ties5=0,zeros=0;
 for(let F of comb(n,4)){let M=mask(F),cost=Infinity,L=[];for(let p=0;p<4;p++){let i=F[p],m=M^(1<<i),c=2*i+Vcost.get(m),coef=(p%2?1:-1)*Vcoef.get(m);if(c<cost){cost=c;L=[]}if(c===cost)L.push([i,coef]);}
  let s;if(L.length===1)s=sg(L[0][1]);else{ties4++;s=sgB(L.reduce((z,[i,v])=>z+BigInt(alpha[i])*BigInt(v),0n));}if(!s)return null;arow.push({F,M,s,cost,L});}
 for(let F of comb(n,5)){let M=mask(F),cost=Infinity,L=[];for(let p=0;p<5;p++)for(let q=p+1;q<5;q++){let i=F[p],j=F[q],m=M^(1<<i)^(1<<j),c=4*i+2*j+Vcost.get(m),coef=((p+q)%2?-1:1)*Vcoef.get(m);if(c<cost){cost=c;L=[]}if(c===cost)L.push([i,j,coef]);}
  let s;if(L.length===1)s=sg(L[0][2]);else{ties5++;s=sgB(L.reduce((z,[i,j,v])=>z+BigInt(alpha[i])**2n*BigInt(alpha[j])*BigInt(v),0n));}if(!s)return null;lift.set(M,s);}
 return {n,place,dig,Vcost,Vcoef,arow,lift,ties4,ties5};
}
function catalog(rad,labels,alpha,preF=null,pre5=null){
 let C=makeConfig(rad,labels,alpha);if(!C)return null;
 let {n,arow,lift,ties4,ties5}=C,trace=new Set,pair=new Set;
 for(let {F,M,s} of arow){let ins=0,ct=0;for(let i=0;i<n;i++)if(!(M>>i&1)){let d=lift.get(M|(1<<i))*(F.filter(j=>j>i).length%2?-1:1);if(d*s<0){ins|=1<<i;ct++;if(ct>3)break;}}
  if(ct>3)continue;for(let B=0;B<16;B++){let pc=0,m=ins;for(let j=0;j<4;j++)if(B>>j&1){pc++;m|=1<<F[j]};if(pc+ct===3)trace.add(m);else if(pc+ct===2)pair.add(m);}
 }
 let safe=0,witness=[];for(let F of comb(n,5)){let good=true;for(let i=0;i<3&&good;i++)for(let j=i+1;j<4&&good;j++)for(let k=j+1;k<5;k++)if(trace.has((1<<F[i])|(1<<F[j])|(1<<F[k]))){good=false;break;}if(good){safe++;if(witness.length<10)witness.push(F);}}
 return {rad,labels,alpha,n,ties4,ties5,b2:pair.size,b3:trace.size,safe,witness,trace:[...trace].sort((a,b)=>a-b)};
}

const bsg=z=>z>0n?1:z<0n?-1:0,abs=z=>z<0n?-z:z;
function det(M){M=M.map(a=>a.slice());let n=M.length,prev=1n,sgn=1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!M[j][k])j++;if(j===n)return 0n;if(j!==k){[M[k],M[j]]=[M[j],M[k]];sgn=-sgn;}let p=M[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let num=M[i][j]*p-M[i][k]*M[k][j];assert(num%prev===0n,'Bareiss');M[i][j]=num/prev;}M[i][k]=0n;}prev=p;}return sgn*M[n-1][n-1];}
const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return abs(a)},lcm=(a,b)=>a/gcd(a,b)*b;
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

function physical(rad,labels,alpha){let C=makeConfig(rad,labels,alpha),n=labels.length,M=C.place,m=Math.max(...rad),Q=10000n,D=10000n*BigInt(m)**3n*Q**2n;
let td=D**BigInt(2*M[rad.length-1]-1),tn=C.dig.map(d=>d.reduce((z,v,p)=>z+BigInt(v)*D**BigInt(2*(M[rad.length-1]-M[p])),0n));let wn=alpha.map(BigInt),wd=labels.map((_,i)=>Q*D**BigInt(4*(i+1)));let A=[],L=[];
for(let i=0;i<n;i++){let xN=2n*wn[i]*wd[i],xD=wn[i]**2n+wd[i]**2n,c=td**2n+tn[i]**2n,y=td**2n-tn[i]**2n,z=2n*td*tn[i];A.push([xD*c,xN*c,xD*y,xD*z]);L.push(A[i].map(x=>x*xD).concat((xD**2n+xN**2n)*c));}
let achecks=0,lchecks=0;for(let F of C.arow){assert(bsg(det(F.F.map(i=>A[i])))===F.s,'bad affine actual sign');achecks++;}
for(let F of comb(n,5)){assert(bsg(det(F.map(i=>L[i])))===C.lift.get(mask(F)),'bad lift actual sign');lchecks++;}
return {rad,labels,alpha,D:String(D),achecks,lchecks,ties4:C.ties4,ties5:C.ties5,catalog:catalog(rad,labels,alpha)};
}
let stocks=[[[3,3],[0,8,4,2,6,3,1,7,5],[10000,19342,11451,13212,18444,15012,16616,17412,18212]],[[4,5],[8,16,18,5,11,19,9,2,1,15,12,13,4,6,7,17],[12631,15738,14689,11036,13179,14494,10245,19120,19439,13490,15529,10836,10899,16854,14061,18504]]];console.log(JSON.stringify(stocks.map(a=>physical(...a))));
