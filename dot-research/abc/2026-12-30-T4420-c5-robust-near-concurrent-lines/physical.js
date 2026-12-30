
function singletonBankForActual(d0,t0){
 let d=d0.map(r=>r.map(BigInt)),t=t0.map(r=>r.map(BigInt)),q=d.map(r=>dot(r,r)),rays=[],events=[],cur=Array.from({length:4},()=>[]);
 for(let i=0;i<4;i++){assert(t[i].length===4&&t[i].every((x,j)=>x!==0n&&(j===0||x>t[i][j-1])),'sorted nonzero line parameters');for(let s of [-1,1]){let L=Array.from({length:4},(_,j)=>j).filter(j=>sg(t[i][j])===s).sort((a,b)=>abs(t[i][a])>abs(t[i][b])?-1:1);if(!L.length)continue;let slot=cur[i].length;cur[i].push(L[0]);for(let j=1;j<L.length;j++)events.push({b:-q[i]*abs(t[i][L[j-1]]*t[i][L[j]]),i,slot,label:L[j]});}}
 events.sort((a,b)=>sg(a.b-b.b));assert(events.every((x,j)=>!j||x.b!==events[j-1].b),'generic distinct adjacent singleton thresholds');
 let T=new Set;function add(){for(let L of C(4,3))for(let a of cur[L[0]])for(let b of cur[L[1]])for(let c of cur[L[2]])T.add(mask([4*L[0]+a,4*L[1]+b,4*L[2]+c]));}add();for(let e of events){cur[e.i][e.slot]=e.label;add();}
 let safe=[];for(let L of C(4,3))for(let z of L){let [i,j]=L.filter(x=>x!==z);for(let [a,b]of [[0,2],[0,3],[1,3]])for(let[c,d]of [[0,2],[0,3],[1,3]])for(let e=0;e<4;e++){let J=[4*i+a,4*i+b,4*j+c,4*j+d,4*z+e];if([a,b].every(x=>[c,d].every(y=>!T.has(mask([4*i+x,4*j+y,4*z+e])))))safe.push(mask(J));}}
 safe.sort((a,b)=>a-b);return {thresholds:events.map(e=>String(e.b)),T:[...T].sort((a,b)=>a-b),safe};
}
function independentPhysical(P){
 let eq=P.map(p=>({row:p.concat([1n]),rhs:dot(p,p)})),T=new Set,powers=0;
 for(let F of C(16,4)){let D=determinant(F.map(i=>eq[i].row));assert(D!==0n,'strict affine GP');let c=Array.from({length:4},(_,k)=>determinant(F.map(i=>eq[i].row.map((x,j)=>j===k?eq[i].rhs:x))));let I=0,m=mask(F);for(let i=0;i<16;i++){let z=dot(eq[i].row,c)-eq[i].rhs*D;if(m>>i&1)assert(z===0n,'four contact');else{assert(z!==0n,'strict powers');if(z*D>0n)I|=1<<i;powers++;}}let k=pc(I);if(k<=3)for(let J of C(4,3-k))T.add(I|mask(J.map(j=>F[j])));}
 let safe=[];for(let J of C(16,5))if([...C(5,3)].every(K=>!T.has(mask(K.map(j=>J[j])))))safe.push(mask(J));return {T:[...T].sort((a,b)=>a-b),safe:safe.sort((a,b)=>a-b),powers};
}
function robustConcurrentControls(I){
 let out=[];
 for(let x of I){let bank=singletonBankForActual(x.d,x.t),base=x.t.flatMap((a,i)=>a.map(v=>x.d[i].map(z=>BigInt(v)*BigInt(z)))),D=x.M?BigInt(x.M):1n;
 let results=[];for(let O of x.offsets){let P=base.map((p,i)=>p.map((v,j)=>String(v*D+BigInt(O[i][j])))),A=liftedSigns(P,D),cap=independentFlipTrace(A,[]),check=independentPhysical(P.map(r=>r.map(BigInt)));assert(JSON.stringify(check.T)===JSON.stringify(cap.T)&&JSON.stringify(check.safe)===JSON.stringify(cap.safe.slice().sort((a,b)=>a-b)),'actual perturbed physical catalogue agreement');assert(bank.safe.every(m=>check.safe.includes(m)),'all protected five masks remain safe in real perturbed stock');results.push({P,M:String(D),T:check.T,safe:check.safe,powers:check.powers,minors:A.I.length});}
 out.push({bank,results});}return out;
}
