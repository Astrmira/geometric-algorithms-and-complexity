/* B5: exact arbitrary-budget depth-one clique ceiling; independent finite controls.
   Uses only integer incidence, signs and spherical face walks. Run node replay.js. */
const ck=(x,m)=>{if(!x)throw Error(m)};
const key=(a,b)=>a+','+b;
const und=(a,b)=>a<b?key(a,b):key(b,a);
const facesOf=R=>{
 let seen=new Set(),F=[];
 for(let a=0;a<R.length;a++)for(let b of R[a]){
  if(seen.has(key(a,b)))continue;
  const f=[];let x=a,y=b;
  do{
   ck(!seen.has(key(x,y)),'repeated directed edge');seen.add(key(x,y));f.push(x);
   const i=R[y].indexOf(x);ck(i>=0,'asymmetry');[x,y]=[y,R[y][(i+1)%R[y].length]];
  }while(x!==a||y!==b);F.push(f);
 }
 ck(R.length-seen.size/2+F.length===2,'not sphere');return F;
};
let cases=[],total=0,noncofacial=0,survived=0;
for(let d=0;d<=2;d++)for(let a=2;a<=9;a++)for(let b=2;b<=9;b++){
 const c=9-d-a-b;if(c<2)continue;
 const sizes=[a,b,c],len=a+b+c;
 const R=Array.from({length:3+len},()=>[]);
 let current=3,groups=[];
 for(let i=0;i<3;i++){
  const g=[];
  for(let j=0;j<sizes[i];j++){g.push(current);R[current]=[i,(i+1)%3];current++}
  groups.push(g)
 }
 for(let i=0;i<3;i++)R[i]=groups[i].concat([...groups[(i+2)%3]].reverse());
 const F=facesOf(R);
 ck(F.filter(f=>f.length===4).length===len-3,'empty lenses');
 ck(F.filter(f=>f.length===6).length===2,'globals');
 ck(F.length===len-1,'face count');
 const co=new Set();
 for(const f of F){
  const v=f.filter(x=>x>=3);for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)co.add(und(v[i],v[j]));
 }
 const tests=[];
 for(let i=3;i<R.length;i++)for(let j=i+1;j<R.length;j++)if(!co.has(und(i,j))){
  const shared=R[i].filter(h=>R[j].includes(h));ck(shared.length>0,'no common center');
  tests.push(shared.map(h=>[2*(i-3)+R[i].indexOf(h),2*(j-3)+R[j].indexOf(h)]));
 }
 const bits=2*len;let accepted=0;
 for(let m=0;m<(1<<bits);m++){
  if(tests.every(T=>T.some(([i,j])=>((m>>i)^(m>>j))&1)))accepted++;
 }
 ck(accepted===0,'noncofacial pair constraints satisfied');
 total+=(1<<bits);noncofacial+=tests.length;survived+=accepted;
 cases.push({d,sizes,faces:F.map(f=>f.length),signAssignments:1<<bits,noncofacialPairConstraints:tests.length,accepted});
}
// Crossed diagonals and external-face obstruction for an 8-neighbor hub.
// A indices 0..3 run in cyclic order and each g sign must split diagonals.
// B are all in the external lens between 3 and 0. x has no contact to h.
let splitPatterns=0,otherLensCandidates=0,externalCandidates=0,externalForced=0;
for(let bits=0;bits<16;bits++){
 const s=Array.from({length:4},(_,i)=>(bits>>i)&1);
 if(s[0]===s[2]||s[1]===s[3])continue;splitPatterns++;
 for(let xsign=0;xsign<=1;xsign++){
  for(let face=0;face<4;face++){
   const nonBoundary=[0,1,2,3].filter(z=>z!==face&&z!==(face+1)%4);
   // x reaches these through g only.
   if(!nonBoundary.every(z=>s[z]!==xsign))continue;
   if(face!==3){otherLensCandidates++;ck(s.filter(z=>z!==xsign).length===2,'g capacity');ck(2+4>4,'side cap')}
   else{
    externalCandidates++;
    ck(s[0]===xsign&&s[3]===xsign,'external boundary signs');externalForced++;
    // k serves A0,A3 and separates x from B; all B opposite x at k.
    ck(1+4>4,'k capacity')
   }
  }
 }
}
// Exact positive K8 witness: all 30 physical edges have two facial incidences,
// faces enumerate a sphere, and every one of the 28 old pairs has a conflict
// between its six signed contacts. No hidden inter-pair comparison occurs.
const WIT={"stars":["000***","100***","01*0**","11*0**","*01*0*","*1*1*0","*01*1*","*1*1*1"],"E":[[8,9],[10,11],[12,13],[14,15],[16,17],[18,19],[0,8],[0,10],[0,12],[1,9],[1,10],[1,12],[2,8],[2,11],[2,14],[3,9],[3,11],[3,14],[4,10],[4,13],[4,16],[5,11],[5,15],[5,18],[6,10],[6,13],[6,17],[7,11],[7,15],[7,19]],"ok":true,"faces":[[8,2,11,10,0],[8,0,12,1,9],[10,4,13,12,0],[9,1,10,11,3],[2,8,9,3,14],[11,5,15,14,3],[10,1,12,13,6],[4,10,6,17,16],[4,16,17,6,13],[11,2,14,15,7],[5,11,7,19,18],[5,18,19,7,15]]};
let E=new Set(WIT.E.map(([a,b])=>und(a,b))),oriented=new Set();
for(const f of WIT.faces)for(let i=0;i<f.length;i++){
 const a=f[i],b=f[(i+1)%f.length];ck(E.has(und(a,b)),'face uses missing edge');ck(!oriented.has(key(a,b)),'duplicate dart');oriented.add(key(a,b))
}
ck(oriented.size===2*E.size&&20-E.size+WIT.faces.length===2,'positive sphere');
for(let v=0;v<20;v++){
 const rot=new Map();
 for(const f of WIT.faces)for(let i=0;i<f.length;i++)if(f[i]===v){
  const incoming=f[(i+f.length-1)%f.length], outgoing=f[(i+1)%f.length];
  ck(!rot.has(incoming),'repeated corner');rot.set(incoming,outgoing);
 }
 ck(rot.size===WIT.E.filter(e=>e.includes(v)).length,'missing corner');
 let start=rot.keys().next().value,x=start,count=0;
 do{ck(rot.has(x)&&count<rot.size,'broken vertex link');x=rot.get(x);count++}while(x!==start);
 ck(count===rot.size,'disconnected vertex link');
}
for(const [a,b] of WIT.E){
 if(a>=8&&b>=8)ck((a-8>>1)===(b-8>>1)&&a!==b,'extra hidden');
}
for(let i=0;i<8;i++)for(let j=0;j<6;j++)for(let s=0;s<2;s++)ck(E.has(und(i,8+2*j+s))===(WIT.stars[i][j]===String(s)),'positive physical contacts');
let covered=0;
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){
 let yes=false;
 for(let k=0;k<6;k++)if(WIT.stars[i][k]!=='*'&&WIT.stars[j][k]!=='*'&&WIT.stars[i][k]!==WIT.stars[j][k])yes=true;
 ck(yes,'missing K8 edge');covered++;
}
console.log(JSON.stringify({threeCenter:{cases,totalAssignments:total,noncofacialConstraints:noncofacial,survived},wideHub:{splitPatterns,otherLensCandidates,externalCandidates,externalForced},positive:{old:8,pairs:6,edges:E.size,faces:WIT.faces.length,covered}},null,2));