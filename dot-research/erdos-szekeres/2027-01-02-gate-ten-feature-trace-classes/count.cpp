#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
int main(){
 auto com=[](int i,int j){return j==i+1&&i!=3&&i!=6;};
 array<int,10>a;for(int i=0;i<10;i++)a[i]=i;
 vector<uint64_t>V;V.reserve(3628800);
 do{
  array<int,10>p;for(int i=0;i<10;i++)p[a[i]]=i;
  uint64_t m=0;int b=0;
  for(int i=0;i<10;i++)for(int j=i+1;j<10;j++)if(!com(i,j)){if(p[i]<p[j])m|=uint64_t(1)<<b;b++;}
  assert(b==38);V.push_back(m);
 }while(next_permutation(a.begin(),a.end()));
 size_t n=V.size();sort(V.begin(),V.end());V.erase(unique(V.begin(),V.end()),V.end());
 cout<<n<<" "<<V.size()<<"\n";
}
