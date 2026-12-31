"use strict";
let out={checks:0,weightedStocks:0,coverTests:0,marginalHeavyCenters:0,pickedCenters:0,boxCovers:0,badPoints:0,heavyBoxPoints:0,emptyBadTests:0,maxBoxes:0};
const assert=(v,m)=>{out.checks++;if(!v)throw Error(m)};
let seed=1234567;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const near=(a,b,d)=>Math.abs(a-b)<=d;
for(let kind=0;kind<5;kind++)for(let trial=0;trial<20;trial++){
 let P=[];
 for(let i=0;i<80;i++){let x,y;if(kind===0){x=i%10;y=(i/10)|0}else if(kind===1){x=rand(5)*30+rand(5);y=rand(4)*27+rand(4)}else if(kind===2){x=rand(100);y=x+rand(3)-1}else if(kind===3){x=i%2?rand(3):rand(80);y=i%2?rand(80):rand(3)}else{x=rand(85);y=rand(85)}P.push({x,y,w:1+rand(5)})}
 let W=P.reduce((s,p)=>s+p.w,0),xs=P.map(p=>p.x),ys=P.map(p=>p.y);out.weightedStocks++;
 for(let d of [1,3,7])for(let den of [6,12,25]){
   const heavy=(u,axis)=>den*P.reduce((s,p)=>s+(near(u,p[axis],d)?p.w:0),0)>W;
   function greedy(axis,coords){let H=[];for(let u=Math.min(...coords)-d;u<=Math.max(...coords)+d;u++)if(heavy(u,axis))H.push(u);let picked=[];
     for(let u of H)if(!picked.some(v=>near(u,v,2*d)))picked.push(u);
     assert(picked.length<den,"true disjoint heavy intervals mass count");
     for(let i=0;i<picked.length;i++)for(let j=i+1;j<picked.length;j++)assert(Math.abs(picked[i]-picked[j])>2*d,"closed intervals disjoint");
     for(let u of H)assert(picked.some(v=>near(u,v,2*d)),"greedy covering");
     out.marginalHeavyCenters+=H.length;out.pickedCenters+=picked.length;return picked
   }
   let A=greedy("x",xs),B=greedy("y",ys),boxes=[];
   assert(A.length*B.length<=den*den,"product cover count");out.maxBoxes=Math.max(out.maxBoxes,A.length*B.length);
   for(let x of A)for(let y of B)boxes.push({x,y,w:P.reduce((s,p)=>s+(near(p.x,x,2*d)&&near(p.y,y,2*d)?p.w:0),0)});
   out.boxCovers+=boxes.length;out.coverTests++;
   let bad=P.filter(p=>heavy(p.x,"x")&&heavy(p.y,"y"));out.badPoints+=bad.length;if(!bad.length)out.emptyBadTests++;
   let light=boxes.filter(b=>b.w*den*den<=W),large=boxes.filter(b=>b.w*den*den>W);
   let removed=0;for(let p of bad){assert(boxes.some(b=>near(p.x,b.x,2*d)&&near(p.y,b.y,2*d)),"joint cover");let hi=large.find(b=>near(p.x,b.x,2*d)&&near(p.y,b.y,2*d));
    if(!hi){removed+=p.w;assert(light.some(b=>near(p.x,b.x,2*d)&&near(p.y,b.y,2*d)),"light union")}
    else{let joint=P.reduce((s,q)=>s+((p.x-q.x)**2+(p.y-q.y)**2<(7*d)**2?q.w:0),0);assert(joint>=hi.w,"actual Euclidean ball contains heavy box");out.heavyBoxPoints++}
   }
   assert(removed*den*den<=light.length*W,"low mass union upper despite overlaps")
 }
}
console.log(JSON.stringify(out));
