
function comp(P){return P.map(x=>x.a).reduce((a,b)=>a<b?a:b);}
function ranks(A){let n=A.length,b=Array(n).fill(1),g=Array(n).fill(1),H=[];for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++)if(A[i].d>A[j].d)b[i]=Math.max(b[i],1+b[j]);else g[i]=Math.max(g[i],1+g[j]);for(let i=0;i<n;i++)for(let q=0;q<g[i];q++)H[q]=Math.max(H[q]||0,b[i]);return {b,g,H,N:H.reduce((a,b)=>a+b,0)};}
function cells(H){return H.flatMap((w,q)=>Array.from({length:w},(_,p)=>[p+1,q+1]));}
function max(a,b){return a>b?a:b;}function min(a,b){return a<b?a:b;}
function ord(x,y){return x.a<y.a&&x.c<y.c;}
function layer(A,B){let P=[...A,...B];let M=P.filter(x=>!P.some(y=>ord(y,x)));if(M.length!==A.length||M.some(x=>!A.includes(x)))throw Error('ambient min');for(let k of ['a','c','d'])if(new Set(P.map(x=>x[k])).size!==P.length)throw Error('tie');for(let x of P)if(x.a+x.c+x.d!==0n)throw Error('sum');}
let Q={perms:0,ambientCases:0,insertions:0,checks:0,cloneOptions:0,cloneSuccess:0};
for(let n=1;n<=6;n++){let P=Array.from({length:n},(_,i)=>i);function dfs(k){if(k<n){for(let j=k;j<n;j++){[P[k],P[j]]=[P[j],P[k]];dfs(k+1);[P[k],P[j]]=[P[j],P[k]];}return;}
Q.perms++;let A=[],B=[],a=0n;for(let i=0;i<n;i++){let d=BigInt(P[i])*4n;if(i)a+=max(4n,A[i-1].d-d+4n);A.push({a,c:-a-d,d,id:i});}
for(let i=0;i+1<n;i+=2){let a=A[i].a+1n,c=A[i].c+1n;while([...A,...B].some(x=>x.a===a||x.c===c||x.d===-a-c)){c++;}B.push({a,c,d:-a-c,id:n+i});}
let originals=[...A,...B].map(x=>[x,x.a,x.c,x.d]),scale=1n,R=ranks(A),H=JSON.stringify(R.H);
layer(A,B);Q.ambientCases++;
while(R.N>A.length){let I=R.b.map((p,i)=>[p,R.g[i]]),M=new Set(I.map(z=>z.join())),D=cells(R.H),h=D.find(([p,q])=>!M.has(p+','+q)&&(p===1||M.has((p-1)+','+q))&&(q===1||M.has(p+','+(q-1))));if(!h)throw Error('minimal hole');let [p,q]=h,ia=-1,ib=A.length,L=null,U=null;
for(let i=0;i<A.length;i++){let [u,v]=I[i];if(u>=p&&v>=q)ia=i;if(u<=p&&v<=q)ib=Math.min(ib,i);if(u<=p&&v>=q)L=L===null?A[i].d:max(L,A[i].d);if(u>=p&&v<=q)U=U===null?A[i].d:min(U,A[i].d);}
if(ia<0||ib<=ia||L!==null&&U!==null&&L>=U)throw Error('interval');let done=false;
for(let i=ia;i<ib;i++){let lo=-A[i+1].a-A[i].c,hi=-A[i].a-A[i+1].c;if(L!==null)lo=max(lo,L);if(U!==null)hi=min(hi,U);if(lo>=hi)continue;
let F=BigInt(32*(A.length+B.length+2));for(let x of [...A,...B]){x.a*=F;x.c*=F;x.d*=F;}scale*=F;lo*=F;hi*=F;
let used=[...A,...B],d=(lo+hi)/2n;while(used.some(x=>x.d===d))d++;
let al=max(A[i].a,-d-A[i].c),ah=min(A[i+1].a,-d-A[i+1].c);if(al>=ah)throw Error('geometry');let a=(al+ah)/2n;while(used.some(x=>x.a===a||x.c===-a-d))a++;if(a<=al||a>=ah||d<=lo||d>=hi)throw Error('rational choice');
let x={a,c:-a-d,d,id:-1};A.splice(i+1,0,x);let S=ranks(A);if(JSON.stringify(S.H)!==H||S.b[i+1]!==p||S.g[i+1]!==q||R.b.some((v,j)=>v!==S.b[j+(j>i?1:0)]||R.g[j]!==S.g[j+(j>i?1:0)]))throw Error('ranks');R=S;layer(A,B);for(let [x,a,c,d] of originals){if(x.a!==a*scale||x.c!==c*scale||x.d!==d*scale)throw Error('original');Q.checks++;}Q.insertions++;done=true;break;}
if(!done)throw Error('no physical gap');}
}dfs(0);}
let P=[2,0,5,1,6,4,3],R=ranks(P.map(v=>({d:BigInt(v)})));if(R.N!==8)throw Error('clone setup');for(let i=0;i<P.length;i++)for(let a=0;a<2;a++)for(let d of [-1,1]){let S=P.map(v=>2*v);S.splice(i+a,0,2*P[i]+d);if(JSON.stringify(ranks(S.map(v=>({d:BigInt(v)}))).H)===JSON.stringify(R.H))Q.cloneSuccess++;Q.cloneOptions++;}if(Q.cloneSuccess)throw Error('clone');console.log(JSON.stringify(Q,null,2));
