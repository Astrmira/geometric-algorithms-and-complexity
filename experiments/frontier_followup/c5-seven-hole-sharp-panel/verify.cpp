#include <algorithm>
#include <cassert>
#include <iostream>
#include <sstream>
#include <vector>
#include <string>
using namespace std;
constexpr int N=1547;
vector<vector<int>> A;
vector<int> watch[2*N+1],units,trail;
int val[N+1],reason[N+1];
int truth(int x){return x>0?val[x]:-val[-x];}
void assignlit(int x,int why){
 assert(!truth(x));val[abs(x)]=x>0?1:-1;reason[abs(x)]=why;trail.push_back(x);
}
int propagation(const vector<int>&c){
 for(int x:trail)val[abs(x)]=0;
 trail.clear();
 for(int x:c){assert(!truth(x));assignlit(-x,-1);}
 for(int r:units){
  int y=A[r][0];if(truth(y)<0)return r;
  if(!truth(y))assignlit(y,r);
 }
 for(size_t i=0;i<trail.size();i++){
  int x=-trail[i];auto &w=watch[N+x];
  for(size_t j=0;j<w.size();){
   int r=w[j];auto &b=A[r];
   if(b[0]==x)swap(b[0],b[1]);
   assert(b[1]==x);
   if(truth(b[0])>0){j++;continue;}
   size_t k=2;
   while(k<b.size()&&truth(b[k])<0)k++;
   if(k<b.size()){
    swap(b[k],b[1]);watch[N+b[1]].push_back(r);w[j]=w.back();w.pop_back();continue;
   }
   for(size_t u=1;u<b.size();u++)assert(truth(b[u])<0);
   if(truth(b[0])<0)return r;
   assignlit(b[0],r);j++;
  }
 }
 return -1;
}
void add(vector<int> c){
 int r=A.size();
 if(c.size()==1) units.push_back(r);
 if(c.size()>1) for(int j:{0,1}) watch[N+c[j]].push_back(r);
 A.push_back(move(c));
}
int main(){
 int M;assert(cin>>M);string line;getline(cin,line);

 while(getline(cin,line)){
  istringstream ss(line);int x;vector<int> c;
  while(ss>>x&&x){assert(abs(x)<=N&&abs(x)>0);c.push_back(x);}
  assert(!ss.fail()&&!x);string extra;assert(!(ss>>extra));
  int id=A.size();
  if(id<M){add(c);continue;}
  int r=propagation(c);
  if(r<0){cerr<<"failure line "<<id-M+1<<endl;return 1;}
  add(c);
 }
 assert(int(A.size())>M&&A.back().empty());
 cout<<A.size()-M<<" verified RUP additions through empty clause"<<endl;
}
