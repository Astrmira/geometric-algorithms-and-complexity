#include <algorithm>
#include <cassert>
#include <chrono>
#include <fstream>
#include <iostream>
#include <queue>
#include <string>
#include <vector>
using namespace std;
int main(int argc,char**argv){
 assert(argc==4);ifstream f(argv[1]),g(argv[2]);string p,q;int n,m;f>>p>>q>>n>>m;assert(p=="p"&&q=="cnf");
 vector<vector<int>>C;C.reserve(m+100);vector<vector<int>>O(2*n+1);
 for(int j=0;j<m;j++){vector<int>c;int l;while(f>>l&&l){assert(abs(l)<=n);c.push_back(l);}assert(f);C.push_back(move(c));for(int l:C.back())O[l+n].push_back(j);}
 int kcases;g>>kcases;for(int k=0;k<kcases;k++){
  int id,nr;g>>id>>nr;for(int j=0;j<nr;j++){vector<int>c;int l;while(g>>l&&l){assert(abs(l)<=n);c.push_back(l);}assert(g);int z=C.size();C.push_back(move(c));for(int l:C.back())O[l+n].push_back(z);}
  auto t=chrono::steady_clock::now();vector<int>rem;rem.reserve(C.size());vector<unsigned char>sat(C.size());vector<signed char>A(n+1);
  vector<pair<int,int>>queue,trace;queue.reserve(n);trace.reserve(n);
  int conflict=-1;
  for(int j=0;j<(int)C.size();j++){int z=C[j].size();rem.push_back(z);if(z==1)queue.push_back({C[j][0],j});else if(z==0)conflict=j;}
  auto truth=[&](int l){return int(A[abs(l)])*(l>0?1:-1);};
  for(size_t h=0;h<queue.size()&&conflict<0;h++){
   auto [l,j]=queue[h];int z=truth(l);
   if(z>0)continue;
   if(z<0){conflict=j;break;}
   // Independently auditable unit witness.
   assert(all_of(C[j].begin(),C[j].end(),[&](int a){return a==l||truth(a)<0;}));
   trace.push_back({l,j});A[abs(l)]=l>0?1:-1;
   for(int z:O[l+n])sat[z]=1;
   for(int z:O[-l+n])if(!sat[z]){
    rem[z]--;if(!rem[z]){conflict=z;break;}
    if(rem[z]==1){
     int u=0;for(int a:C[z])if(!truth(a)){assert(!u);u=a;}assert(u);queue.push_back({u,z});
    }
   }
  }
  string stem=string(argv[3])+to_string(id);
  {ofstream w(stem+".units");for(auto[l,j]:trace)w<<l<<" "<<j<<"\n";if(conflict>=0)w<<"0 "<<conflict<<"\n";}
  if(conflict>=0){cout<<"BCP_CLOSED "<<id<<" "<<trace.size()<<" "<<conflict<<endl;}
  else{
   int nr=0;for(int j=0;j<(int)C.size();j++)if(!sat[j]){assert(rem[j]>=2);nr++;}
   ofstream w(stem+".cnf");w<<"p cnf "<<n<<" "<<nr<<"\n";for(int j=0;j<(int)C.size();j++)if(!sat[j]){for(int l:C[j])if(!truth(l))w<<l<<" ";w<<"0\n";}
   cout<<"REDUCED "<<id<<" "<<trace.size()<<" "<<nr<<" "<<chrono::duration<double>(chrono::steady_clock::now()-t).count()<<endl;
  }
  for(int j=C.size()-1;j>=m;j--)for(int l:C[j]){assert(O[l+n].back()==j);O[l+n].pop_back();}
  C.resize(m);
 }
}
