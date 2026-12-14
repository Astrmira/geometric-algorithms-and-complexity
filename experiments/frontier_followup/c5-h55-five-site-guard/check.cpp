#include "guard.hpp"
#include <iostream>
#include <cassert>
#include <string>
int main(){
 unsigned h[16], n=0, k=0;
 std::string tag;
 while(std::cin>>tag){
  assert(tag=="SURVIVOR");
  for(unsigned&x:h){std::cin>>x;assert(std::cin&&x<65536);}
  for(unsigned i=0;i<16;i++)for(unsigned j=0;j<=i;j++)assert((h[i]>>j&1)==(h[j]>>i&1) && !(h[i]>>i&1));
  ++n;
  if(unsigned w=bad_five(h,16)){
   std::cout<<n<<":";
   for(;w;w&=w-1)std::cout<<" "<<__builtin_ctz(w);
   std::cout<<"\n";++k;
  }
 }
 std::cout<<"excluded "<<k<<" / "<<n<<"\n";
}
