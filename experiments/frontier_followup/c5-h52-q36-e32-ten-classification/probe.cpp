#include "base.cpp"
#include "guard.hpp"
#include "profiles.hpp"
int main(){enumerate();int l=0;for(auto a:patterns){cout<<++l<<": ";for(int z:a.deg)cout<<z;cout<<" ";for(int z:a.ext)cout<<z<<",";bool good=true;for(int m=1;m<64;m++){int s=0;for(int z=m;z;z&=z-1){int x=__builtin_ctz(z);s+=a.deg[x]+pc(a.ext[x]&(z&(z-1)));}int caps[]={0,3,7,11,16,22,27};if(s>caps[pc(m)])good=false;}cout<<" "<<good<<endl;}}
