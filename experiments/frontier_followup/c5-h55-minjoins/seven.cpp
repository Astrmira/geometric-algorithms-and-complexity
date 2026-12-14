#include "../c5-h56-packing-two-complete/common.h"
long long hits,rosters;
bool touch(G const&g){for(auto m:QUAD)if(count4(g,m)+crossn(g,m,65535^m)<22)return false;return true;}
bool dfR(G const&g){for(int i=8;i<16;i++)for(unsigned z=g[i]&((1U<<i)-256);z;z&=z-1)if(pc(g[i]&g[__builtin_ctz(z)]&65280)>1)return false;return true;}
long long nodes,guesses,edgesearch;int e, cap=16,lowD=0;


// All attachment edges to A,B for inserted sites are fixed forever.
bool minjoin(G const&g,int n,int i){
 for(int B:{15,240}){
  unsigned U=((1u<<n)-1)^B;
  for(unsigned x=U&~(1<<i);x;x&=x-1)for(unsigned y=x&(x-1);y;y&=y-1)for(unsigned z=y&(y-1);z;z&=z-1){
    unsigned t=(1u<<i)|(x&-x)|(y&-y)|(z&-z);
    if(count4(g,t)==5 && crossn(g,t,B)<7)return false;
  }
 }
 return true;
}
int pairOK[256][256];V T;
void redges(const G&g,const V& X,int depth,int need){
 edgesearch++;
 if(!need){if(!touch(g))return;}
 if(need==0){hits++;if(hits<=3){cout<<"SURVIVOR ";for(auto a:g)cout<<a<<" ";cout<<endl;}return;}
 for(int j=depth;j+need<=(int)X.size();j++){
  G h=g;add(h,X[j]/16,X[j]%16);
  if(dfR(h)&&safe(h,16)&&!triple(h,16))redges(h,X,j+1,need-1);
 }
}
void close2(G const&g,int ds){
 for(int i:QUAD){if(i>=256)break;if(count4(g,i)+crossn(g,i,65535^i)<22)return;}rosters++;const int goal=13-e+ds;assert(goal>=0);
 V X;G H=g;
 for(int i=8;i<16;i++)for(int j=8;j<i;j++){
  G h=g;add(h,i,j);if(safe(h,16)&&!triple(h,16)&&minjoin(h,16,i)){X.push_back(i*16+j);add(H,i,j);}
 }
 if(X.size()<goal || !touch(H))return;
 guesses++;
 redges(g,X,0,goal);
}
void search(G const&g,int n,int lo,int dA,int dB){
 nodes++;
 if(n==16){if(dA+dB>=lowD&&abs(dA-dB)<=4)close2(g,dA+dB);return;}
 for(int i=lo;i<(int)T.size();i++){
  int d1=2-pc(T[i]&15),d2=2-pc(T[i]>>4);
  if(dA+dB+(16-n)*(d1+d2)>cap-(13-e))break;
  if(dA+d1>e-1||dB+d2>e-1)continue;
  bool ok=true;for(int u=8;u<n;u++)if(!pairOK[g[u]][T[i]])ok=false;if(!ok)continue;
  G h=g;for(unsigned z=T[i];z;z&=z-1)add(h,n,__builtin_ctz(z));
  if(safe(h,n+1)&&(n<11||!triple(h,n+1)))search(h,n+1,i,dA+d1,dB+d2);
 }
}
int canon(int m){
 int k=m;for(auto a:aut(62))for(auto b:aut(62))for(int tr=0;tr<2;tr++){
  int z=0;
  for(int i=0;i<16;i++)if(m>>i&1){int u=a[i/4],v=b[i%4];z|=1<<(4*(tr?v:u)+(tr?u:v));}k=min(k,z);
 }return k;
}
int main(){
 e=7;
 for(int m:masks(62,62,e,true,true))if(m==canon(m)){
  G g{};block(g,0,62);block(g,4,62);cross(g,0,4,m);if(!safe(g,8))continue;
  T.clear();nodes=rosters=guesses=edgesearch=hits=0;
  for(int a=0;a<16;a++)if(pc(a)<=2)for(int b=0;b<16;b++)if(pc(b)<=2){
   G h=g;int z=a|(b<<4);
   for(unsigned i=z;i;i&=i-1)add(h,8,__builtin_ctz(i));
   if(safe(h,9)&&minjoin(h,9,8))T.push_back(z);
  }
  for(auto i:T)for(auto j:T){
    G h=g;
    for(unsigned z=i;z;z&=z-1)add(h,8,__builtin_ctz(z));
    for(unsigned z=j;z;z&=z-1)add(h,9,__builtin_ctz(z));
    pairOK[i][j]=safe(h,10)&&minjoin(h,10,9);
  }
  stable_sort(T.begin(),T.end(),[](int a,int b){return pc(a)>pc(b);});
  search(g,8,0,0,0);cout<<"join "<<e<<" core "<<m<<" types "<<T.size()<<" nodes "<<nodes<<" rosters "<<rosters<<" possible "<<guesses<<" edge-nodes "<<edgesearch<<" hits "<<hits<<endl;
 }
}
