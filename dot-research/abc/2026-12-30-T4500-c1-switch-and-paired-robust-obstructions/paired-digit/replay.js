'use strict';
const C={"k":12,"m":4,"a":20,"b":16,"labels":[{"i":4,"u":"93824","w":"227"},{"i":11,"u":"93184","w":"13603"},{"i":12,"u":"92160","w":"7459"},{"i":1,"u":"93741","w":"3"},{"i":7,"u":"93184","w":"1315"},{"i":1,"u":"93861","w":"3"}],"queries":[{"mask":0,"j":0,"s":"72","t":"0"},{"mask":1,"j":0,"s":"93824","t":"19"},{"mask":2,"j":0,"s":"93248","t":"1315"},{"mask":3,"j":0,"s":"93824","t":"1315"},{"mask":4,"j":0,"s":"92160","t":"3363"},{"mask":5,"j":1,"s":"93824","t":"7459"},{"mask":6,"j":0,"s":"93248","t":"3363"},{"mask":7,"j":0,"s":"93824","t":"3363"},{"mask":8,"j":0,"s":"93741","t":"1"},{"mask":9,"j":3,"s":"93696","t":"99"},{"mask":10,"j":0,"s":"93741","t":"1315"},{"mask":52,"j":3,"s":"93824","t":"7459"},{"mask":12,"j":1,"s":"93740","t":"7459"},{"mask":50,"j":3,"s":"93824","t":"13603"},{"mask":14,"j":0,"s":"93741","t":"3363"},{"mask":48,"j":3,"s":"93824","t":"291"},{"mask":16,"j":0,"s":"93184","t":"163"},{"mask":17,"j":2,"s":"93840","t":"803"},{"mask":18,"j":0,"s":"93184","t":"1315"},{"mask":19,"j":2,"s":"93840","t":"5411"},{"mask":20,"j":1,"s":"93184","t":"7459"},{"mask":21,"j":2,"s":"93840","t":"7459"},{"mask":22,"j":0,"s":"93184","t":"3363"},{"mask":40,"j":4,"s":"93696","t":"3"},{"mask":24,"j":2,"s":"93728","t":"803"},{"mask":38,"j":0,"s":"93861","t":"3363"},{"mask":26,"j":2,"s":"93728","t":"5411"},{"mask":36,"j":1,"s":"93860","t":"7459"},{"mask":28,"j":2,"s":"93728","t":"7459"},{"mask":34,"j":0,"s":"93861","t":"1315"},{"mask":33,"j":2,"s":"93856","t":"99"},{"mask":32,"j":0,"s":"93861","t":"1"}]};
const assert=(x,m)=>{if(!x)throw Error(m||'assert')},ones=n=>(1n<<BigInt(n))-1n,bit=(x,r)=>(x>>BigInt(r-1))&1n;
const mapBits=(x,n,c,q)=>{let y=0n;for(let r=1;r<=n;r++)if(bit(x,r))y|=1n<<BigInt(c+q*r-1);return y;},setBit=(x,r,val)=>val?x|(1n<<BigInt(r-1)):x&~(1n<<BigInt(r-1));
const res={banks:[],legalPairBits:0,missingZeros:0,cloneLabels:0,queryRows:0,withinMaskSigns:0,crossBankNegatives:0,allClassChecks:0};
function bank(q,c,j0,k,m){
 let a=k+2*m,b=k+m,H=k-c-12*q,clones=1<<j0,banks=1<<(c+H);assert(q%2===1&&H>=0&&m>=j0+4*q);
 const seenLabels=new Set(),seenQueries=new Set(),stocks=[],queries=[];
 for(let pad=0;pad<banks;pad++){
  const pW=BigInt(pad)&ones(c),pU=(BigInt(pad)>>BigInt(c))<<BigInt(c+12*q+2*m),S=[];
  for(let type=0;type<6;type++){
   const x=C.labels[type],i=c+q*x.i;let u=mapBits(BigInt(x.u),C.a,c+2*j0,q)|pU,w=mapBits(BigInt(x.w),C.b,c+j0,q)|pW;
   for(let h=0;h<=m;h++){if(h<j0)u=setBit(u,i+2*h,bit(w,i+h));else if(h>j0+4*q)w=setBit(w,i+h,bit(u,i+2*h));else assert(bit(u,i+2*h)===bit(w,i+h),'middle pairing');}
   for(let z=0;z<clones;z++){let uu=u;for(let h=0;h<j0;h++)uu=setBit(uu,i+2*h+1,(z>>h)&1);assert((uu&ones(i-1))===0n&&w>>BigInt(i+m)===0n&&uu>>BigInt(a)===0n&&w>>BigInt(b)===0n,'missing bits');res.missingZeros+=4;
    for(let h=0;h<=m;h++){assert(bit(uu,i+2*h)===bit(w,i+h),'new paired bits');res.legalPairBits++;}
    const key=[i,uu,w].join(':');assert(!seenLabels.has(key),'distinct clones/banks');seenLabels.add(key);S.push({i,u:uu,w,type});res.cloneLabels++;
   }
  }stocks.push(S);
  let T=C.queries.map(x=>({j:j0+q*x.j,s:mapBits(BigInt(x.s),C.a,c+2*j0,q)|pU,t:mapBits(BigInt(x.t),C.b,c+j0,q)|pW,mask:x.mask}));
  for(let x of T){let key=[x.j,x.s,x.t].join(':');assert(!seenQueries.has(key),'distinct queries');seenQueries.add(key);res.queryRows++;}queries.push(T);
 }
 for(let i=0;i<banks;i++){
  let cls=new Set();for(const Q of queries[i]){
   for(let j=0;j<banks;j++)for(const x of stocks[j]){
    let hit=x.u>>BigInt(x.i+2*Q.j-1)===Q.s>>BigInt(x.i+2*Q.j-1)&&(x.w&ones(x.i+Q.j))===(Q.t&ones(x.i+Q.j));
    if(i===j){assert(hit===Boolean(Q.mask&(1<<x.type)),'within mask');res.withinMaskSigns++;}
    else{assert(!hit,'cross negative');res.crossBankNegatives++;}
   }cls.add(Math.min(Q.mask,63-Q.mask));
  }assert(cls.size===32);res.allClassChecks++;
 }
 res.banks.push({q,c,j0,k,m,banks,clones});
}
bank(1,0,0,12,4);bank(1,2,3,16,8);bank(1,1,6,15,10);bank(3,1,2,39,15);bank(5,2,4,64,24);
console.log(JSON.stringify(res,null,2));