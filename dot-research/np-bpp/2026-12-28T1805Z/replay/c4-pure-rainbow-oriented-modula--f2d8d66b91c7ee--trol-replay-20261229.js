(function run(){function ok(v,m){if(!v)throw Error(m)}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let r=a%b;a=b;b=r}return a}
const Z=[0n,1n],O=[1n,1n];
function rat(a,b=1n){if(!b)throw Error('zero denominator');if(!a)return Z;if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
function add(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function neg(a){return[-a[0],a[1]]}
function sub(a,b){return add(a,neg(b))}
function mul(a,b){if(!a[0]||!b[0])return Z;return rat(a[0]*b[0],a[1]*b[1])}
function div(a,b){return rat(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0}
let stats={calls:0,pivots:0,feasible:0,infeasible:0,farkasChecks:0,primalChecks:0,maxPivots:0};
function phase(A,b){let m=A.length,n=A[0]?.length||0;A=A.map((R,i)=>R.map(v=>b[i]<0?-v:v));b=b.map(v=>Math.abs(v));
let D=A.map((R,i)=>[...R.map(v=>rat(BigInt(v))),...Array.from({length:m},(_,j)=>i===j?O:Z),rat(BigInt(b[i]))]),B=Array.from({length:m},(_,i)=>n+i),q=n+m,piv=0;stats.calls++;
for(;;){let basis=new Set(B),art=B.map((v,i)=>v>=n?i:-1).filter(i=>i>=0),rc=null,j=-1;
for(let z=0;z<q;z++)if(!basis.has(z)){let c=z>=n?O:Z;for(let i of art)c=sub(c,D[i][z]);if(c[0]<0n){j=z;rc=c;break}}
if(j<0){let obj=Z;for(let i of art)obj=add(obj,D[i][q]);stats.maxPivots=Math.max(stats.maxPivots,piv);
if(obj[0]===0n){let x=Array(n).fill(Z);for(let i=0;i<m;i++)if(B[i]<n)x[B[i]]=D[i][q];if(x.some(v=>v[0]<0n))throw Error('negative primal');for(let i=0;i<m;i++){let a=Z;for(let j=0;j<n;j++)if(A[i][j])a=add(a,mul(rat(BigInt(A[i][j])),x[j]));if(cmp(a,rat(BigInt(b[i]))))throw Error('primal certificate')}stats.feasible++;stats.primalChecks++;return{ok:true,x,piv}}
if(obj[0]<0n)throw Error('negative phase1');let y=Array.from({length:m},(_,j)=>art.reduce((s,i)=>add(s,D[i][n+j]),Z)),r=Z;for(let i=0;i<m;i++)r=add(r,mul(y[i],rat(BigInt(b[i]))));if(r[0]<=0n)throw Error('Farkas rhs');for(let j=0;j<n;j++){let v=Z;for(let i=0;i<m;i++)if(A[i][j])v=add(v,mul(y[i],rat(BigInt(A[i][j]))));if(v[0]>0n)throw Error('Farkas column')}stats.infeasible++;stats.farkasChecks++;return{ok:false,y,piv}}
let i=-1,best=null;for(let k=0;k<m;k++)if(D[k][j][0]>0n){let z=div(D[k][q],D[k][j]);if(i<0||cmp(z,best)<0||cmp(z,best)===0&&B[k]<B[i]){i=k;best=z}}if(i<0)throw Error('phase1 unbounded');let p=D[i][j];D[i]=D[i].map(a=>div(a,p));for(let k=0;k<m;k++)if(k!==i&&D[k][j][0]!==0n){let a=D[k][j];D[k]=D[k].map((z,l)=>sub(z,mul(a,D[i][l])))}B[i]=j;piv++;stats.pivots++;if(piv>10000)throw Error('Bland limit')}
}

const E4=[];for(let s=0;s<3;s++)for(let i=0;i<4;i++)E4.push([i,(i+s)%4]);const C4=[0,0,0,1,1,1,2,2,2,3,3,3],Cstrict=[0,0,1,1,1,2,0,3,3,3,2,2],E6=[[0,3],[1,2],[2,5],[3,4],[4,0],[5,1],[0,0],[1,4],[2,3],[3,1],[4,2],[5,5],[0,4],[1,1],[2,0],[3,3],[4,5],[5,2]],C6=[5,4,1,0,4,4,1,2,0,2,2,0,3,5,3,3,5,1];
function pms(n,E,forbid=[]){let A=Array.from({length:n},()=>[]),out=[];E.forEach(([l,r],i)=>{if(!forbid.includes(i))A[l].push([r,i])});function go(j,U,M){if(j===n){out.push(M);return}for(let[r,i]of A[j])if(!(U>>r&1))go(j+1,U|1<<r,M.concat(i))}go(0,0,[]);return out}
function verify(n,E,C){let d=Array(2*n).fill(0),col=Array.from({length:n},()=>[]),adj=d.map(()=>[]),S=new Set;for(let i=0;i<E.length;i++){let[l,r]=E[i];d[l]++;d[n+r]++;col[C[i]].push([l,r]);adj[l].push(n+r);adj[n+r].push(l);S.add(l+','+r)}ok(S.size===E.length&&d.every(x=>x===3)&&col.every(x=>x.length===3&&new Set(x.map(y=>y[0])).size===3&&new Set(x.map(y=>y[1])).size===3),'proper');let U=new Set([0]),Q=[0];for(let v of Q)for(let y of adj[v])if(!U.has(y)){U.add(y);Q.push(y)}ok(U.size===2*n,'connected')}
function solve(n,E,A,b0,t,amb,forbid,req,fix0=[]){
 let k=t.length,vars=[],alpha=[],constants=Array(k).fill(0);for(let i=0;i<k;i++){let s=amb[i];if(fix0.includes(i)){alpha.push([]);continue}if(s){if(req.includes(i))constants[i]=s;alpha.push([[vars.length,s]]);vars.push('a'+i)}else{alpha.push([[vars.length,1],[vars.length+1,-1]]);vars.push('a+'+i,'a-'+i)}}
 let pot=[];for(let v=0;v<2*n;v++){pot.push([[vars.length,1],[vars.length+1,-1]]);vars.push('p+'+v,'p-'+v)}
 let ids=E.map((_,i)=>i).filter(i=>!forbid.includes(i)),base=vars.length,m=ids.length+1,R=[],b=[];
 function row(){return Array(base+m).fill(0)}
 for(let j=0;j<ids.length;j++){let e=ids[j],[l,r]=E[e],q=row();for(let [h,z]of pot[l].concat(pot[n+r]))q[h]+=z;let c=0;for(let i=0;i<k;i++){for(let[h,z]of alpha[i])q[h]-=A[i][e]*z;c+=A[i][e]*constants[i]}q[base+j]=-1;R.push(q);b.push(c)}
 let q=row(),c=0;for(let i=0;i<k;i++){for(let[h,z]of alpha[i])q[h]+=(t[i]-b0[i])*z;c+=(t[i]-b0[i])*constants[i]}for(let v of pot)for(let[h,z]of v)q[h]-=z;q[base+m-1]=-1;R.push(q);b.push(-c);let r=phase(R,b);if(!r.ok)return{ok:false,piv:r.piv};let x=r.x,aa=alpha.map((L,i)=>L.reduce((s,[h,z])=>add(s,mul(rat(BigInt(z)),x[h])),rat(BigInt(constants[i])))),P=pot.map(L=>L.reduce((s,[h,z])=>add(s,mul(rat(BigInt(z)),x[h])),Z));
 for(let i=0;i<k;i++)if(amb[i])ok(cmp(mul(aa[i],rat(BigInt(amb[i]))),req.includes(i)?O:Z)>=0,'sign certificate');for(let e of ids){let[l,r]=E[e],s=aa.reduce((z,v,i)=>add(z,mul(v,rat(BigInt(A[i][e])))),Z);ok(cmp(add(P[l],P[n+r]),s)>=0,'edge dual')}let lhs=P.reduce(add,Z),rhs=aa.reduce((s,v,i)=>add(s,mul(v,rat(BigInt(t[i]-b0[i])))),Z);ok(cmp(lhs,rhs)<=0,'support dual inequality');return{ok:true,a:aa.map(x=>x.map(String).join('/')),p:P.map(x=>x.map(String).join('/')),av:aa,piv:r.piv}}
function control(name,n,E,C,gates,offset,sgn,t,forbid){verify(n,E,C);let M=pms(n,E,forbid),A=gates.map((c,i)=>E.map((_,j)=>C[j]===c?sgn[i]:0)),X=M.map(M=>A.map((r,i)=>offset[i]+M.reduce((s,e)=>s+r[e],0))),sets=gates.map((_,i)=>[...new Set(X.map(x=>x[i]))].sort((a,b)=>a-b)),amb=sets.map((S,i)=>{let a=S.filter(v=>v!==t[i]&&(v-t[i])%2===0);if(!a.length)return 0;if(a.every(v=>v>t[i]))return 1;if(a.every(v=>v<t[i]))return -1;throw Error('two-sided')});
 let eligible=[],witness=[],answers=[];for(let i=0;i<gates.length;i++)if(amb[i]){let r=solve(n,E,A,offset,t,amb,forbid,[i]);answers.push({i,ok:r.ok,piv:r.piv});if(r.ok){eligible.push(i);witness.push(r.av)}}
 let aa=Array(gates.length).fill(Z);for(let a of witness)for(let i=0;i<a.length;i++)aa[i]=add(aa[i],a[i]);let safe=amb.map((s,i)=>!s||eligible.includes(i)?2:3);for(let x of X){let z=x.reduce((s,v,i)=>add(s,mul(aa[i],rat(BigInt(v-t[i])))),Z);ok(cmp(z,Z)<=0,'sum support');let match=x.every((v,i)=>(v-t[i])%safe[i]===0),truth=x.every((v,i)=>v===t[i]);ok(match===truth,'actual upgraded residue exact')}
 let all=solve(n,E,A,offset,t,amb,forbid,amb.map((s,i)=>s?i:-1).filter(i=>i>=0));let fixCheck=null;if(name==='partial-connected'){let req=[1,2,3];fixCheck=solve(n,E,A,offset,t,amb,forbid,req,[0,4]).ok;ok(!fixCheck,'safe coord unrestricted essential')}
 return{name,n,PM:M.length,sets,amb,eligible,answers,alpha:aa.map(x=>x.map(String).join('/')),safe,allProtected:all.ok,fixCheck,targets:X.filter(x=>x.every((v,i)=>v===t[i])).length,profiles:X}}
let E=E4.concat(E6.map(([l,r])=>[l+4,r+4]));E[0]=[0,7];E[12]=[4,0];let C=C4.concat(C6.map(c=>c+4));
let out=[control('partial-connected',10,E,C,[0,1,2,3,4],[0,0,0,0,0],[1,1,1,1,1],[1,1,1,1,1],[0,12]),control('downward-complement',4,E4,C4,[0,1,2,3],[3,3,3,3],[-1,-1,-1,-1],[2,2,2,2],[]),control('strict-low-parity-rank',4,E4,Cstrict,[0,1,2,3],[0,0,0,0],[1,1,1,1],[1,1,1,1],[])];
return{stats,out}}
)();
