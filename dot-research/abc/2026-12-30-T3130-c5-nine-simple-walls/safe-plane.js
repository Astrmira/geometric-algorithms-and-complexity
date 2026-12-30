
function capState(bank,sign,auditMutation=false){
let count=new Int16Array(1<<bank.n),hcount=new Int8Array(bank.five.length),safe=0,hit=new Int32Array(bank.n),faceCap=Array(bank.fs.length),born=0,dead=0,track=null;
function face(k){let f=bank.fs[k],m=0;for(let a of f.A)if(sign[a.id]*a.sign>0)m|=1<<a.i;let out=[];for(let q of [m,bank.all^m^f.m]){let n=pc(q);if(n<=3)for(let s of f.subs[3-n])out.push(q|s);}return out;}
function setSafe(i,delta){safe+=delta;for(let p of bank.five[i].F)hit[p]+=delta;}
function toggle(m,delta,init=false){let old=count[m];if(track&&!track.has(m))track.set(m,old>0);count[m]+=delta;assert(count[m]>=0,'support multiplicity');if(init){if(!old&&count[m])for(let i of bank.sup[m])hcount[i]++;return;}if((old===0)!==(count[m]===0)){let d=count[m]?1:-1;if(d>0)born++;else dead++;for(let i of bank.sup[m]){let s=hcount[i];hcount[i]+=d;assert(hcount[i]>=0,'triple count');if(s===0&&d>0)setSafe(i,-1);else if(!hcount[i]&&d<0)setSafe(i,1);}}}
for(let i=0;i<bank.fs.length;i++){faceCap[i]=face(i);for(let m of faceCap[i])toggle(m,1,true);}for(let i=0;i<hcount.length;i++)if(!hcount[i])setSafe(i,1);
return {flip(ids,affected){if(auditMutation)track=new Map;for(let k of affected)for(let m of faceCap[k])toggle(m,-1);for(let j of ids)sign[j]*=-1;for(let k of affected){faceCap[k]=face(k);for(let m of faceCap[k])toggle(m,1);}if(track){let add=[],del=[];for(let [m,b] of track)if(b!==(count[m]>0))(b?del:add).push(m);track=null;return {add,del};}},score(){let p=0,min=safe-hit[0];for(let j=1;j<bank.n;j++)if(safe-hit[j]<min){min=safe-hit[j];p=j;}return {min,total:safe,p};},full(){return {sign:Array.from(sign),chartSafe:Array.from(hit,x=>safe-x),triples:[...comb(bank.n,3)].map(F=>F.reduce((s,i)=>s|1<<i,0)).filter(i=>count[i]>0).sort((a,b)=>a-b)};},safeMasks(p){let F=[];for(let i=0;i<hcount.length;i++)if(!hcount[i]&&!(bank.five[i].m>>p&1))F.push(bank.five[i].m);return F;},stats(){return {born,dead};}};
}
function planeMetricRows(bank,chart){return chart.data.map((r,i)=>{let I=bank.five[i].F,C=r.C,A=0n,B=0n;for(let [j,k] of I.entries()){let p=chart.A[k];if(!p.p){A+=C[j]*p.x[0]**2n;B+=C[j]*p.x[1]**2n;}}return [A,B,r.d-A-B];});}
function fracN(a,b){assert(b!==0n,'denominator');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
function fcmp(a,b){return bsg(a[0]*b[1]-b[0]*a[1]);}
function metricWalls(rows){let M=new Map;for(let [i,r] of rows.entries()){if(!r[0]&&!r[1])continue;let g=gcdv(r),s=BigInt(bsg(r.find(x=>x!==0n)));let w=r.map(x=>x*s/g),k=w.join(',');if(!M.has(k))M.set(k,{w,ids:[]});M.get(k).ids.push(i);}return [...M.values()];}
function wallSweep(bank,rows,wall,auditAll=false){
let [A,B,C]=wall.w,lo=[0n,1n],hi=null,mode=B?'a':'b';
if(B<0n||!B&&A<0n){A=-A;B=-B;C=-C;}
if(B){if(A>0n){hi=fracN(-C,A);if(fcmp(hi,lo)<=0)return {empty:true};}else if(A<0n){let a=fracN(-C,A);if(fcmp(a,lo)>0)lo=a;}else if(C>=0n)return {empty:true};}else if(-C<=0n)return {empty:true};
if(hi&&fcmp(lo,hi)>=0)return {empty:true};
let signs=new Int8Array(rows.length),events=[],coincident=[];
for(let [i,[a,b,c]] of rows.entries()){let x=B?c*B-b*C:c*A-a*C,y=B?a*B-b*A:b*A;if(!x&&!y){let s=B?bsg(b*B):bsg(a*A);assert(s,'coincident orientation');signs[i]=s;coincident.push(i);continue;}let v=x*lo[1]+y*lo[0];signs[i]=bsg(v||y);assert(signs[i],'right endpoint orientation');if(y){let q=fracN(-x,y);if(fcmp(q,lo)>0&&(!hi||fcmp(q,hi)<0))events.push({i,q});}}
assert(JSON.stringify(coincident)===JSON.stringify(wall.ids),'coincident line group');let signs2=signs.slice();for(let i of coincident)signs2[i]*=-1;
events.sort((a,b)=>fcmp(a.q,b.q)||a.i-b.i);let X=capState(bank,signs),Y=capState(bank,signs2),best=null,states=0,changed=0,ties=0,dump=[],bestWitness=null;
function visit(h){for(let [side,C] of [[1,X],[-1,Y]]){let z=C.score();states++;if(!best||z.min<best.min||z.min===best.min&&z.total<best.total)best={...z,side,lo:lo.map(String),hi:h?h.map(String):null},bestWitness=auditAll==='best'?{...best,...C.full()}:null;if(auditAll&&auditAll!=='best'&&(auditAll===true||states<=2||!h||states%auditAll===0))dump.push({...z,...C.full(),side,lo:lo.map(String),hi:h?h.map(String):null});}}
let at=0;while(at<events.length){let e=events[at];visit(e.q);let end=at+1;while(end<events.length&&!fcmp(events[end].q,e.q))end++;let ids=events.slice(at,end).map(x=>x.i),F=new Set;for(let j of ids)for(let k of bank.inc[j])F.add(k);X.flip(ids,F);Y.flip(ids,F);changed+=F.size;if(ids.length>1)ties++;lo=e.q;at=end;}visit(hi);
return {empty:false,wall:[A,B,C].map(String),ids:coincident,mode,best,states,events:events.length,ties,changed,...(auditAll==='best'?{witness:bestWitness}:auditAll?{dump}:{}),born:X.stats().born+Y.stats().born,dead:X.stats().dead+Y.stats().dead};
}
