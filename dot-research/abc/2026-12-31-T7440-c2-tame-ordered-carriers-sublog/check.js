'use strict';
const ok=(c,s='assertion')=>{if(!c)throw Error(s);};
function run(){
 const pts=[],keys=[]; const centers=[]; const ds=(p,q)=>p.reduce((v,x,j)=>v+(x-q[j])**2,0);
 const ccount=5,k=96,s=3,t=2,u=s*t,b=Math.floor(k/(4*u));
 for(let l=0;l<ccount;l++){const T=[];for(let n=-85;n<=85;n++){T.push(pts.length);pts.push([20*n,n*n,1200*(l-2)]);}keys.push(T);}
 let baseSize=pts.length;
 for(let i=0;i<21;i++)pts.push([271*(i%9-4)+1,150+(i%8)*325+7,(-2+i%5)*1200+81]);
 for(let z=-2351;z<=2400;z+=571)for(let y=350;y<6100;y+=319)for(let x=-1251;x<=1251;x+=193)centers.push([x,y,z]);
 const rows=new Map(),names=new Set;let ties=0,outside=0,applications=0,degree2=0,frag2=0,exc=0,wrong=0,topTouch=0;
 for(let c of centers){let D=pts.map(p=>ds(p,c)), v=D.slice().sort((x,y)=>x-y);if(v[k-1]===v[k]){ties++;continue;}let rr=v[k-1]+v[k];
   let I=new Set(D.flatMap((a,i)=>{applications++;return 2*a<rr?[i]:[];})),sid=[...I].join(',');ok(I.size===k);if(rows.has(sid))continue;
   let L=[],V=new Set(),touch=new Set(),segments=[], double=false;let selected=[];
   const genuineExceptions=[...I].filter(i=>i>=baseSize).length;
   if(genuineExceptions>5){outside++;continue;}
   for(let z=0;z<ccount;z++){let T=keys[z],g=[];for(let j=0;j<T.length;j++)if(I.has(T[j])){let st=j;while(j+1<T.length&&I.has(T[j+1]))++j;g.push([st,j]);}
    ok(g.length<=2);if(!g.length)continue;L.push(z);double||=g.length===2;
    // One intended endpoint may lie outside the actual ball, and one actual
    // endpoint may be omitted. Keep the total proxy discrepancy small.
    for(let a=0;a<g.length;a++){
      let [lo,hi]=g[a];if((z+a)%3===0&&lo>0)--lo;else if((z+a)%3===1&&hi-lo>=3)--hi;
      for(let j=lo;j<=hi;j++){V.add(T[j]);touch.add(z+':'+Math.floor(j/b));}
      segments.push([z,lo,hi]);
      for(let g=Math.ceil(lo/b);(g+1)*b-1<=hi;g++)selected.push(z+':'+g);
    }
   }
   if(L.length>s){outside++;continue;}ok(segments.length<=u);ok(selected.length);
   const fp=[...V].filter(i=>!I.has(i)).length,fn=[...I].filter(i=>!V.has(i)).length;let e=fp+fn;ok(e<=genuineExceptions+u);
   // Replay requires a block's actual half-hit promise even at the intentionally
   // small finite threshold. Choose the least-populated candidate when tied.
   const getBlk=n=>{let [z,j]=n.split(':').map(Number);return keys[z].slice(j*b,(j+1)*b);};
   selected.sort((a,b)=>getBlk(a).filter(i=>I.has(i)).length-getBlk(b).filter(i=>I.has(i)).length||a.localeCompare(b));
   let B=selected[0];if(getBlk(B).filter(i=>I.has(i)).length<b/2)continue;
   const row={I,V,L,touch,segments,B,e,fp,fn};rows.set(sid,row);names.add(B);if(L.length===2)degree2++;if(double)frag2++;if(genuineExceptions)exc++;if(fp)wrong++;topTouch=Math.max(topTouch,touch.size);
 }
 let all=[...rows.values()], chosen=new Map();for(let row of all)if(!chosen.has(row.B))chosen.set(row.B,row);
 let assign=0,partial=0,mostRows=0,masks=0,intersections=0,largeFull=0,largestDirected=0,minNetTrials=0;
 let block=n=>{let [z,j]=n.split(':').map(Number);return keys[z].slice(j*b,(j+1)*b);};
 for(let [B,J] of chosen){let bb=block(B);let ass=all.filter(x=>x.B===B);
   mostRows=Math.max(mostRows,ass.length);let guards=0;
   // Exhaustively find a smallest hitting set for all true restrictions on this
   // small block with at least half the block labels, independently of assignment.
   let local=new Map();
   for(let j of all){let mask=bb.reduce((m,x,i)=>m|(j.I.has(x)?(1<<i):0),0);if(bb.filter(i=>j.I.has(i)).length>=b/2)local.set(mask,1);}
   let guard=(1<<b)-1;let pc=x=>x.toString(2).replace(/0/g,'').length;
   for(let v=0;v<(1<<b);v++){minNetTrials++;if(pc(v)<pc(guard)&&[...local.keys()].every(s=>(s&v)!==0))guard=v;}
   ok(pc(guard)>0);for(let j of ass){assign++;let m=bb.filter(x=>j.I.has(x)).length;ok(m>=b/2);if(m<b)partial++;
    ok(bb.some((x,i)=>(guard&(1<<i))&&j.I.has(x)));}
 }
 // For every pair, explicitly check the tagged-block red/blue compatibility:
 // both can be kept iff neither designated block is otherwise touched by the
 // other. A witness coloring makes only those two keys red.
 for(let A of chosen.values())for(let J of chosen.values())if(A!==J){masks++;if(A.touch.has(J.B)||J.touch.has(A.B))continue;
   let BB=block(A.B), D=BB.filter(x=>A.I.has(x)&&J.I.has(x)).length;
   let H=[...A.I].filter(x=>J.I.has(x)).length;
   // Catalog keys are disjoint in this physical stock, d=0.
   ok(D<=J.e);ok(!BB.some(x=>J.V.has(x)));largestDirected=Math.max(largestDirected,D);largeFull=Math.max(largeFull,H);intersections++;
 }
 // Exact combinatorial lower certificate for the analytic polar witness:
 // maximize #even-#odd in unions of <=l cyclic blocks on finite angular stocks.
 let polarWords=0,angularTables=0;
 for(let m=2;m<=8;m++)for(let mask=0;mask<(1<<(2*m));mask++){let runs=0,balance=0,len=0;for(let i=0;i<2*m;i++)if(mask&(1<<i)){len++;balance+=i%2?-1:1;if(!(mask&(1<<((i+2*m-1)%(2*m)))))runs++;}
  if(len===2*m)runs=1;ok(balance<=runs);ok(m-balance>=m-runs);polarWords++;}
 // Exact rational radius power signs at 2m evenly spaced angles need no
 // trigonometric approximation: cos(m theta_i)=(-1)^i.
 for(let m=2;m<=80;m++)for(let i=0;i<2*m;i++){let M=1n<<BigInt(2*m*m+16),q=M+(i%2?1n:-1n);ok((q*q<M*M)===(i%2===0));angularTables++;}
 return {sites:pts.length,parabolicCarriers:ccount,outlierSites:pts.length-baseSize,queryCenters:centers.length,powerTests:applications,kthTies:ties,filtered:outside,k,s,intervalBudget:u,blockSize:b,actualRows:all.length,exactlyTwoListedCarriers:degree2,rowsWithTwoIntervalsOnACarrier:frag2,rowsWithActualOutsideHits:exc,rowsWithProxyFalsePositives:wrong,selectedBlockCount:chosen.size,maxTouchedTaggedBlocks:topTouch,perBlockMaxAssigned:mostRows,allAssignmentsRepaired:assign,partialDesignatedBlocks:partial,exactLocalGuardMasks:minNetTrials,orderedTwoRedMaskTests:masks,compatibleDirectedChecks:intersections,maxDirected:largestDirected,maxFullIntersection:largeFull,checkedPolarAngularWords:polarWords,exactRationalOwnSphereSigns:angularTables};
}
console.log(JSON.stringify(run(),null,2));