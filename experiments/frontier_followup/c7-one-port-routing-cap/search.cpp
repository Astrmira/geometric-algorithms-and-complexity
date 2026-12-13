#include <array>
#include <iostream>
#include <vector>
#include <bit>
using namespace std;
int main() {
  vector<array<int,3>> pool;
  for(int m=0;m<512;++m){
    array<int,3> left{},right{};int L=0,R=0;
    for(int a=0;a<3;++a) for(int c=0;c<3;++c)
      if(m&(1<<(3*a+c))) right[a]|=1<<c; else left[c]|=1<<a;
    bool ok=true;
    for(int i=0;i<3;++i)if(left[i]==7||right[i]==7)ok=false;
    if(!ok) continue;
    for(int a=0;a<3;++a)for(int c=0;c<3;++c){
      if(!right[a]||(popcount((unsigned)right[a])==1&&!(right[a]&(1<<c)))) R|=1<<(3*a+c);
      if(!left[c]||(popcount((unsigned)left[c])==1&&!(left[c]&(1<<a)))) L|=1<<(3*a+c);
    }
    pool.push_back({m,L,R});
  }
  int best=-1; long long count=0;array<int,3> arg{};
  auto score=[](unsigned a,unsigned b,unsigned c) {
    return 2*popcount(a|b|c)+popcount((a&b)|(a&c)|(b&c));
  };
  for(size_t i=0;i<pool.size();++i)for(size_t j=i;j<pool.size();++j)for(size_t k=j;k<pool.size();++k){
    auto[I,x,a]=pool[i];auto[J,y,b]=pool[j];auto[K,z,c]=pool[k];
    int s=score(x,y,z)+score(a,b,c);
    if(s>best){best=s;count=0;arg={I,J,K};}
    if(s==best)++count;
  }
  cout<<pool.size()<<" legal masks; optimum "<<best<<"; "<<count<<" unordered maximizers; example "<<arg[0]<<","<<arg[1]<<","<<arg[2]<<endl;
}
