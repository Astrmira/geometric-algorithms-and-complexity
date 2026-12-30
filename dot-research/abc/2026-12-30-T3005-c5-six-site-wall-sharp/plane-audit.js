
function qa(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function qm(a,b){return rat(a[0]*b[0],a[1]*b[1]);}
function qscalar(a,k){return rat(a[0]*k,a[1]);}
function rationalMetricNearWall(rows,wall,state){
let [A,B,C]=wall.map(BigInt),lo=state.lo.map(BigInt),hi=state.hi&&state.hi.map(BigInt),t=hi?qm(qa(lo,hi),[1n,2n]):qa(lo,[1n,1n]),x=B?t:rat(-C,A),y=B?rat(-A*t[0]-C*t[1],B*t[1]):t,M=abs(A)>abs(B)?abs(A):abs(B),orient=BigInt(state.side),H=state.sign;
function sign(a,b,r){return bsg(r[0]*a[0]*b[1]+r[1]*b[0]*a[1]+r[2]*a[1]*b[1]);}
let X,Y,found=false;for(let k=0;k<=4096;k++){let d=M*(1n<<BigInt(k));X=qa(x,[orient*A,d]);Y=qa(y,[orient*B,d]);if(X[0]<=0n||Y[0]<=0n)continue;if(rows.every((r,i)=>sign(X,Y,r)===H[i])){found=true;break;}}assert(found,'wall side exact metric sample');
for(let k=0;k<=4096;k++){let d=1n<<BigInt(k),a=isqrt(X[0]*d*d/X[1]),b=isqrt(Y[0]*d*d/Y[1]);if(!a||!b)continue;let [x,y]=[rat(a,d),rat(b,d)];if(rows.every((r,i)=>sign(qm(x,x),qm(y,y),r)===H[i]))return [x,y];}throw Error('rational diagonal realization');
}
function diagonalChart(P,p,q){let A=homChart(P,p),[r,s]=q;return A.map(a=>{if(a.p)return a;let [n,d]=r,[m,e]=s,v=[a.x[0]*n*e,a.x[1]*m*d,a.x[2]*d*e],D=a.d*d*e,g=gcdv(v.concat(D));return {p:false,x:v.map(x=>x/g),d:D/g};});}
function diagonalStateAudit(P,p,rows,wall,state,actual=true){let q=rationalMetricNearWall(rows,wall,state),L=diagonalChart(P,p,q),C=sphericalCaps(sphereHomogeneous(L)),S=allSafeCounts(P.length+1,C.E[3]);assert(JSON.stringify(C.E[3])===JSON.stringify(state.triples)&&JSON.stringify(S.chartSafe)===JSON.stringify(state.chartSafe)&&S.safe===state.total,'independent diagonal arrangement cap masks');let power=0;if(actual){let A=physicalChart(L,state.p),B=generalCatalog(A.P,3),old=m=>A.labels.reduce((s,i,j)=>m>>j&1?s|1<<i:s,0),T=B.E[3].map(old).sort((a,b)=>a-b);assert(JSON.stringify(T)===JSON.stringify(C.E[3].filter(m=>!(m>>state.p&1))),'diagonal physical catalogue');power=B.power;}return {q:q.map(x=>x.map(String)),GP:C.GP,signs:C.tests,power,safe:state.min,total:state.total};}
