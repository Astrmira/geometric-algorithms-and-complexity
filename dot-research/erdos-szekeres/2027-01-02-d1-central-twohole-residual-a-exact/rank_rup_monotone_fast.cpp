#include <algorithm>
#include <cassert>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>
using namespace std;
struct DB{
 int n;vector<vector<int>> C,W;vector<signed char> val;vector<int> trail;size_t head=0;bool broken=false;
 DB(int n):n(n),W(2*n+1),val(n+1){trail.reserve(n);}
 int test(int l)const{return int(val[abs(l)])*(l>0?1:-1);}
 bool put(int l){int t=test(l);if(t)return t>0;val[abs(l)]=l>0?1:-1;trail.push_back(l);return true;}
 bool propagate(){
  while(head<trail.size()){
   int f=-trail[head++];auto& L=W[f+n];
   for(size_t i=0;i<L.size();){
    int id=L[i];auto& c=C[id];assert(c.size()>=2);
    if(c[0]==f)swap(c[0],c[1]);assert(c[1]==f);
    int a=c[0];if(test(a)>0){i++;continue;}
    size_t j=2;while(j<c.size()&&test(c[j])<0)j++;
    if(j<c.size()){swap(c[1],c[j]);W[c[1]+n].push_back(id);L[i]=L.back();L.pop_back();}
    else {if(test(a)<0||!put(a))return false;i++;}
   }
  }
  return true;
 }
 void add(vector<int> c){
  sort(c.begin(),c.end());c.erase(unique(c.begin(),c.end()),c.end());
  for(int l:c){assert(l&&abs(l)<=n);if(binary_search(c.begin(),c.end(),-l))return;}
  if(c.empty()){broken=true;return;}
  // Put all nonfalse literals first under the permanent assignment.
  stable_partition(c.begin(),c.end(),[&](int l){return test(l)>=0;});
  if(test(c[0])<0){broken=true;return;}
  if(c.size()==1||test(c[1])<0){
   if(test(c[0])==0){if(!put(c[0])||!propagate())broken=true;}
   // This clause is now permanently satisfied and never needed again.
   return;
  }
  int id=C.size();C.push_back(move(c));W[C[id][0]+n].push_back(id);W[C[id][1]+n].push_back(id);
 }
 bool rup(const vector<int>&c){
  assert(!broken&&head==trail.size());size_t b=trail.size();bool ok=true;
  for(int l:c)if(!put(-l)){ok=false;break;}
  if(ok)ok=propagate();
  while(trail.size()>b){val[abs(trail.back())]=0;trail.pop_back();}
  head=b;return !ok;
 }
};
int main(int argc,char**argv){
 assert(argc==3);ifstream in(argv[1]),pf(argv[2]);string p,q;int n,m;in>>p>>q>>n>>m;assert(p=="p"&&q=="cnf");
 DB d(n);for(int i=0;i<m;i++){int l;vector<int>c;while(in>>l&&l)c.push_back(l);assert(in);d.add(move(c));if(d.broken){cout<<"BASE UP PASS clauses "<<i+1<<"\n";return 0;}}
 string line;long long adds=0,deletes=0,records=0;while(getline(pf,line)){
  if(line.empty())continue;records++;if(line[0]=='d'){deletes++;continue;}istringstream s(line);vector<int>c;int l;bool zero=false;while(s>>l){if(!l){zero=true;break;}c.push_back(l);}assert(zero);
  if(!d.rup(c)){cerr<<"NOT RUP at record "<<records<<" addition "<<adds<<"\n";return 1;}adds++;d.add(move(c));
  if(d.broken){cout<<"MONOTONE RUP PASS records "<<records<<" additions "<<adds<<" ignoredDeletes "<<deletes<<" baseUnits "<<d.trail.size()<<"\n";return 0;}
  if(records%100000==0)cerr<<"records "<<records<<" adds "<<adds<<" units "<<d.trail.size()<<"\n";
 }
 cerr<<"NO CONFLICT\n";return 1;
}
