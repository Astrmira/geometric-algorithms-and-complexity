#include "base.cpp"
#include "guard.hpp"
bool safe(G const&g,int k){return ok(g,k)&&force(g,k)&&!bad_five(g.data(),k);}
long long visits[5],surv=0;
V pool[13]; int E;
using W=unsigned long long;
W coeff[12],merit;
using Key=array<W,12>;Key firstkey;
W rank0(G const&g,unsigned M){
 W t=0;for(unsigned z=M;z;z&=z-1)t+=coeff[pc(g[__builtin_ctz(z)]&M)];return t;
}
Key rank1(G const&g,unsigned M){
 Key o{};int pos=0;
 for(unsigned z=M;z;z&=z-1){int i=__builtin_ctz(z);
  W t=0;for(unsigned y=g[i]&M;y;y&=y-1)t+=coeff[pc(g[__builtin_ctz(y)]&M)];
  o[pos++]=t*16+pc(g[i]&M);
 }sort(o.begin(),o.end());return o;
}
bool preferred(G const&g,unsigned M){
 W z=rank0(g,M);if(z!=merit)return z<merit;
 return rank1(g,M)<=firstkey;
}
bool touch(G const&g,int k,int e){
 for(unsigned m=(1u<<(k-13))-1;m<(1u<<(k-1));){
  int t=0;for(int z=m;z;z&=z-1)t+=pc(g[__builtin_ctz(z)]&~(z&(z-1)));
  if(e-t>37)return false;
  unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
 }
 for(unsigned m=(1u<<(k-12))-1;m<(1u<<(k-1));){
  int t=0;for(int z=m;z;z&=z-1)t+=pc(g[__builtin_ctz(z)]&~(z&(z-1)));
  if(e-t>E||(e-t==E&&!preferred(g,((1u<<k)-1)^m)))return false;
  unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
 }
 return true;
}
bool ready[7];G orig;
V masksz[7];int mandated[7];
void prep(int d){
 if(ready[d])return;
 ready[d]=1;pool[d].clear();
 for(int m:masksz[d]){
  if((m&mandated[d])!=mandated[d])continue;
  G h=orig;for(unsigned w=m;w;w&=w-1)add(h,12,__builtin_ctz(w));
  bool ok=true;for(int j=0;j<12;j++)if(pc(h[j])==d&&!preferred(h,8191^(1<<j))){ok=false;break;}
  if(ok&&safe(h,13))pool[d].push_back(m);
 }
}
void rec(G const&g,int i,int left,int prev,int lim){
 visits[i]++;
 if(i==4){
  if(!left){surv++;{cout<<"SURVIVOR";for(int x:g)cout<<" "<<x;cout<<endl;}}
  return;
 }
 for(int d=min(prev,left);d>=0&&d*(4-i)+6-i*(i-1)/2>=left;d--){

  prep(d);for(int m:pool[d]){
   if(d==prev&&m>lim)continue;
   G h=g;for(unsigned w=m;w;w&=w-1)add(h,12+i,__builtin_ctz(w));
   for(int t=0;t<(1<<i);t++){
     if(left-d-pc(t)>d*(3-i)+6-i*(i+1)/2||left<d+pc(t))continue;
     G a=h;
     for(unsigned j=t;j;j&=j-1)add(a,12+i,12+__builtin_ctz(j));
     if(!i||(safe(a,13+i)&&touch(a,13+i,53-left+d+pc(t))))rec(a,i+1,left-d-pc(t),d,m);
   }
  }
 }
}
int main(int argc,char**argv){
 coeff[11]=1;for(int d=10;d>=0;d--)coeff[d]=13*coeff[d+1];
 for(int m=0;m<4096;m++)if(pc(m)<=6)masksz[pc(m)].push_back(m);E=33;int rows=0,n=0;
 G g{};
 while(cin>>g[0]){
  for(int i=1;i<12;i++){cin>>g[i];assert(cin);}
  rows++;assert(ed(g,12)==E&&safe(g,12));

  n++;if(n%250==0)cerr<<E<<" "<<n<<" "<<surv<<" "<<visits[2]<<" "<<visits[3]<<endl;
  orig=g;merit=rank0(g,4095);firstkey=rank1(g,4095);
  int md=12;for(int i=0;i<12;i++)md=min(md,pc(g[i]));

  for(int d=0;d<=6;d++){
   ready[d]=false;mandated[d]=0;
   for(int j=0;j<12;j++)if(pc(g[j])<d)mandated[d]|=1<<j;
  }
  rec(g,0,53-E,4,4096);
 }
 cout<<"E "<<E<<" rows "<<rows<<" unique "<<n<<" visits ";for(auto x:visits)cout<<x<<" ";cout<<"survivors "<<surv<<endl;
}
