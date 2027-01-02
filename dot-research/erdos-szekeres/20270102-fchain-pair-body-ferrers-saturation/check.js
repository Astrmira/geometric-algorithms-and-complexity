
function ranks(P){let n=P.length,b=Array(n).fill(1),g=Array(n).fill(1),H=[];for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++)if(P[i]>P[j])b[i]=Math.max(b[i],1+b[j]);else g[i]=Math.max(g[i],1+g[j]);for(let i=0;i<n;i++)for(let q=0;q<g[i];q++)H[q]=Math.max(H[q]||0,b[i]);return {b,g,H,N:H.reduce((a,b)=>a+b,0)};}
function cells(H){return H.flatMap((w,q)=>Array.from({length:w},(_,p)=>[p+1,q+1]));}
function less(a,b,t){return t===0?a[0]>=b[0]&&a[1]>=b[1]&&(a[0]!==b[0]||a[1]!==b[1]):a[0]<=b[0]&&a[1]>=b[1]&&(a[0]!==b[0]||a[1]!==b[1]);}
function order(C,t,seq){let n=C.length,P=C.map((a,i)=>new Set(C.map((b,j)=>less(b,a,t)?j:-1).filter(j=>j>=0)));for(let i=1;i<seq.length;i++)P[seq[i]].add(seq[i-1]);let M=new Set,O=[];while(O.length<n){let j=P.findIndex((A,i)=>!M.has(i)&&[...A].every(x=>M.has(x)));if(j<0)throw Error('cycle');M.add(j);O.push(j);}return O;}
function count(C,t){let n=C.length,P=C.map(a=>C.reduce((z,b,j)=>z+(less(b,a,t)?2**j:0),0)),F=Array(1<<n).fill(0);F[0]=1;for(let m=0;m<1<<n;m++)if(F[m])for(let i=0;i<n;i++)if(!(m>>i&1)&&(P[i]&m)===P[i])F[m|1<<i]+=F[m];return F.at(-1);}
function shapes(n,k=n){if(!n)return [[]];let A=[];for(let w=Math.min(n,k);w>=1;w--)for(let t of shapes(n-w,w))A.push([w,...t]);return A;}
let Q={rows:[],completions:0,addedCells:0,orderChecks:0};
for(let n=1;n<=8;n++){let P=Array.from({length:n},(_,i)=>i),tight=0,total=0;function dfs(k){if(k<n){for(let j=k;j<n;j++){[P[k],P[j]]=[P[j],P[k]];dfs(k+1);[P[k],P[j]]=[P[j],P[k]];}return;}
 total++;let R=ranks(P),C=cells(R.H),I=R.b.map((v,i)=>C.findIndex(([p,q])=>p===v&&q===R.g[i]));if(new Set(I).size!==n)throw Error('rank code duplicate');
 let outA=new Map(I.map((v,i)=>[v,i])),outD=new Map(I.map((v,i)=>[v,P[i]]));for(let x of I)for(let y of I){if(less(C[x],C[y],0)&&outA.get(x)>=outA.get(y)||less(C[x],C[y],1)&&outD.get(x)>=outD.get(y))throw Error('extension order');Q.orderChecks++;}
 if(R.N===n)tight++;
 if(n<=7){let A=order(C,0,I),dOrder=I.slice().sort((x,y)=>outD.get(x)-outD.get(y)),D=order(C,1,dOrder),seq=A.map(x=>D.indexOf(x)),K=ranks(seq);
 if(K.N!==C.length||A.some((x,j)=>K.b[j]!==C[x][0]||K.g[j]!==C[x][1]))throw Error('completion rank');let I0=A.filter(x=>outA.has(x));if(I0.some((x,j)=>x!==I[j]))throw Error('old a');let I1=D.filter(x=>outD.has(x));if(I1.some((x,j)=>x!==dOrder[j]))throw Error('old d');Q.completions++;Q.addedCells+=C.length-n;}
}
dfs(0);let product=shapes(n).reduce((s,H)=>{let C=cells(H);return s+count(C,0)*count(C,1);},0);if(product!==tight)throw Error('shape census');Q.rows.push({n,total,tight,shapeProduct:product});}
console.log(JSON.stringify(Q,null,2));
