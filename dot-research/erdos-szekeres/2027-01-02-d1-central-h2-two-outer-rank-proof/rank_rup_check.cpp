#include <algorithm>
#include <cassert>
#include <fstream>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>
using namespace std;
struct DB{
 int n;vector<vector<int>> clauses,occ;vector<int> units;bool empty=false;
 DB(int n):n(n),occ(2*n+1){}
 void add(vector<int> c){sort(c.begin(),c.end());c.erase(unique(c.begin(),c.end()),c.end());for(int l:c)if(binary_search(c.begin(),c.end(),-l))return;
  if(c.empty())empty=true;if(c.size()==1)units.push_back(c[0]);int id=clauses.size();clauses.push_back(c);for(int l:c){assert(abs(l)<=n);occ[l+n].push_back(id);}
 }
 bool bcp(const vector<int>&ass){
  if(empty)return true;vector<signed char> val(n+1);vector<int> Q;
  auto put=[&](int l){int i=abs(l),s=l>0?1:-1;if(val[i]==-s)return false;if(!val[i]){val[i]=s;Q.push_back(l);}return true;};
  for(int l:ass)if(!put(l))return true;for(int l:units)if(!put(l))return true;
  for(size_t p=0;p<Q.size();p++)for(int id:occ[-Q[p]+n]){
   int un=0,last=0;bool sat=false;for(int l:clauses[id]){int v=val[abs(l)]*(l>0?1:-1);if(v>0){sat=true;break;}if(!v){un++;last=l;}}
   if(sat)continue;if(!un)return true;if(un==1&&!put(last))return true;
  }
  return false;
 }
};
int main(int argc,char**argv){
 assert(argc==3);ifstream in(argv[1]),pf(argv[2]);string l;int n=-1,m=-1;vector<vector<int>> C;
 while(getline(in,l)){if(l.empty()||l[0]=='c')continue;istringstream s(l);if(l[0]=='p'){string a,b;s>>a>>b>>n>>m;continue;}vector<int> c;int z;while(s>>z&&z)c.push_back(z);C.push_back(c);}
 assert(n>0&&int(C.size())==m);DB d(n);for(auto c:C)d.add(c);
 bool base=d.bcp({});long long adds=0,del=0;
 while(getline(pf,l)){if(l.empty())continue;if(l[0]=='d'){del++;continue;}istringstream s(l);int z;vector<int> a,c;while(s>>z&&z){a.push_back(-z);c.push_back(z);}
  if(!d.bcp(a)){cerr<<"NOT_RUP "<<adds<<" "<<l<<"\n";return 1;}
  adds++;if(c.empty()){cout<<"RUP_PASS base_conflict="<<base<<" additions="<<adds<<" deletes_ignored="<<del<<"\n";return 0;}d.add(c);
 }
 if(base){cout<<"BASE_UP_PASS no empty proof line\n";return 0;}
 cerr<<"NO EMPTY\n";return 1;
}
