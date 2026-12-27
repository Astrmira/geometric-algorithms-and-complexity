// Exact overlapped active clone interval P1,A1,P2,A2,P3,P4.
function run(){const min=[99,99,99,99],witness=[];for(let w=0;w<64;w++){const b=Array.from({length:6},(_,i)=>(w>>i)&1);const pin=(b[0]&&b[2]&&b[4]&&b[5])?1:0,mod=(!b[1]&&!b[3])?1:0;let v=pin+mod;for(let i=0;i<5;i++)v+=+(b[i]!==b[i+1]);let k=b[0]+2*b[5];if(v<min[k]){min[k]=v;witness[k]=b.join("")}}if(min.some(x=>x!==1))throw Error("not constant");return {order:"P1,A1,P2,A2,P3,P4",completeWords:64,min,witness,scope:"actual local full-port reduced table; not full balanced-five replay"}}
run()
