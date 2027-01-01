#include <algorithm>
#include <cassert>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
// Independent direct unit-reason replay, not occurrence propagation.
int main(int argc,char**argv){
 assert(argc==4);ifstream f(argv[1]),g(argv[2]);string p,q;int n,m;f>>p>>q>>n>>m;assert(p=="p"&&q=="cnf");
 vector<vector<int>>C;C.reserve(m+100);
 for(int j=0;j<m;j++){vector<int>c;int l;while(f>>l&&l){assert(abs(l)<=n);c.push_back(l);}assert(f);C.push_back(move(c));}
 int kcases;g>>kcases;for(int k=0;k<kcases;k++){
  int id,nr;g>>id>>nr;for(int j=0;j<nr;j++){vector<int>c;int l;while(g>>l&&l){assert(abs(l)<=n);c.push_back(l);}assert(g);C.push_back(move(c));}
  string stem=string(argv[3])+to_string(id);ifstream u(stem+".units");assert(u);
  vector<signed char>A(n+1);long long units=0;bool conflict=false;int l,j;
  auto truth=[&](int a){assert(a&&abs(a)<=n);return int(A[abs(a)])*(a>0?1:-1);};
  while(u>>l>>j){
   assert(0<=j&&j<(int)C.size()&&!conflict);
   if(!l){assert(all_of(C[j].begin(),C[j].end(),[&](int a){return truth(a)<0;}));conflict=true;continue;}
   assert(!truth(l));int seen=0;for(int a:C[j]){if(a==l)seen++;else assert(truth(a)<0);}assert(seen==1);
   A[abs(l)]=l>0?1:-1;units++;
  }
  assert(u.eof());
  if(conflict){cout<<"BCP VERIFIED "<<id<<" "<<units<<endl;}
  else{
   ifstream r(stem+".cnf");assert(r);int nn,nr;r>>p>>q>>nn>>nr;assert(p=="p"&&q=="cnf"&&nn==n);
   int rows=0;
   for(const auto&c:C){
    if(any_of(c.begin(),c.end(),[&](int a){return truth(a)>0;}))continue;
    int d=0;for(int a:c)if(!truth(a)){int b;r>>b;assert(r&&a==b);d++;}
    int b;r>>b;assert(r&&b==0&&d>=2);rows++;
   }
   int extra;assert(rows==nr&&!(r>>extra));
   cout<<"REDUCTION VERIFIED "<<id<<" "<<units<<" "<<rows<<endl;
  }
  C.resize(m);
 }
}
