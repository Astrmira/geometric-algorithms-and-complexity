#include "base.cpp"
#include "guard.hpp"
#include <cstring>
using L=unsigned long long;
#include "color.hpp"
#include "forceclos.hpp"
map<L,vector<G>> seen;
int main(int argc,char**argv){
 int l=atoi(argv[1]);G g{};long long n=0,k=0,f=0,b=0;
 while(cin>>g[0]){
  for(int i=1;i<11;i++){cin>>g[i];assert(cin);}
  int m=0;for(int i=0;i<11;i++)if(pc(g[i])==4)m|=1<<i;
  if(pc(m)<l-1)continue;
  for(int s=15;s<2048;s++)if(pc(s)==4&&pc(m&~s)==l-1){
    bool okm=true;for(int z=m&~s;z;z&=z-1)if(g[__builtin_ctz(z)]&z){okm=false;break;}
    if(!okm)continue;
    n++;G a=g;
    for(int z=s;z;z&=z-1)add(a,__builtin_ctz(z),11);
    if(!ok(a,12)||!force(a,12)||bad_five(a.data(),12))continue;
    k++;if(!closeF(a,12))continue;f++;
    auto&v=seen[tag(a,12)];bool dup=false;for(auto &h:v)if(iso(a,h,12)){dup=true;break;}
    if(dup)continue;v.push_back(a);b++;
    for(int i=0;i<12;i++)cout<<a[i]<<" ";cout<<'\n';
  }
 }
 cerr<<l<<" "<<n<<" "<<k<<" "<<f<<" "<<b<<endl;
}
