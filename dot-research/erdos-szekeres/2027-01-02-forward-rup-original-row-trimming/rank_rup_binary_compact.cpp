// Standalone addition-only RUP checker, independent of solver; binary implications and exact permanent-UP simplification.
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
 int n; vector<vector<int>> C,W,B;vector<pair<int,int>> binary;vector<signed char> val;vector<int> trail;size_t head=0;bool broken=false;
 DB(int m):n(m),W(2*m+1),B(2*m+1),val(m+1){trail.reserve(m);}
 int test(int l)const{return int(val[abs(l)])*(l>0?1:-1);}
 bool put(int l){int q=test(l);if(q)return q>0;val[abs(l)]=l>0?1:-1;trail.push_back(l);return true;}
 bool prop(){while(head<trail.size()){
  int t=trail[head++];for(int l:B[t+n])if(!put(l))return false;
  int f=-t;auto &L=W[f+n];for(size_t i=0;i<L.size();){int id=L[i];auto &c=C[id];assert(c.size()>=3);if(c[0]==f)swap(c[0],c[1]);assert(c[1]==f);int a=c[0];if(test(a)>0){i++;continue;}size_t j=2;while(j<c.size()&&test(c[j])<0)j++;if(j<c.size()){swap(c[1],c[j]);W[c[1]+n].push_back(id);L[i]=L.back();L.pop_back();}else{if(!put(a))return false;i++;}}
 }return true;}
 void store(vector<int> c){assert(c.size()>=2);if(c.size()==2){binary.emplace_back(c[0],c[1]);B[-c[0]+n].push_back(c[1]);B[-c[1]+n].push_back(c[0]);}else{int i=C.size();C.push_back(move(c));W[C[i][0]+n].push_back(i);W[C[i][1]+n].push_back(i);}}
 void add(vector<int> c){sort(c.begin(),c.end());c.erase(unique(c.begin(),c.end()),c.end());for(int l:c)assert(l&&abs(l)<=n);for(int l:c)if(binary_search(c.begin(),c.end(),-l)||test(l)>0)return;
  c.erase(remove_if(c.begin(),c.end(),[&](int l){return test(l)<0;}),c.end());if(c.empty()){broken=true;return;}if(c.size()==1){if(!put(c[0])||!prop())broken=true;return;}store(move(c));}
 bool rup(const vector<int>&c){assert(!broken&&head==trail.size());size_t k=trail.size();bool ok=true;for(int l:c){assert(l&&abs(l)<=n);if(!put(-l)){ok=false;break;}}if(ok)ok=prop();while(trail.size()>k){val[abs(trail.back())]=0;trail.pop_back();}head=k;return !ok;}
 void compact(){assert(!broken&&head==trail.size());auto old=move(C);auto bins=move(binary);C.clear();binary.clear();for(auto &w:W)w.clear();for(auto &w:B)w.clear();
  // Permanent UP is already saturated. Every surviving unsatisfied clause has at least two unassigned literals.
  auto keep=[&](vector<int> q){for(int l:q)if(test(l)>0)return;q.erase(remove_if(q.begin(),q.end(),[&](int l){return test(l)<0;}),q.end());assert(q.size()>=2);store(move(q));};
  for(auto [a,b]:bins)keep({a,b});for(auto &c:old)keep(move(c));}
};
int main(int ac,char**av){assert(ac==3);ifstream in(av[1]),pf(av[2]);string a,b;int n,m;in>>a>>b>>n>>m;assert(a=="p"&&b=="cnf"&&n>=0&&m>=0);DB d(n);for(int i=0;i<m;i++){int l;vector<int>c;while(in>>l&&l)c.push_back(l);assert(in);d.add(move(c));if(d.broken){cout<<"BASE UP PASS clauses "<<i+1<<"\n";return 0;}}d.compact();size_t last=d.trail.size();long long records=0,adds=0,deletes=0;string line;while(getline(pf,line)){if(line.empty())continue;records++;if(line[0]=='d'){deletes++;continue;}istringstream s(line);vector<int>c;int l;bool z=false;while(s>>l){if(!l){z=true;break;}c.push_back(l);}assert(z);if(!d.rup(c)){cerr<<"NOT RUP record "<<records<<" addition "<<adds<<"\n";return 1;}adds++;d.add(move(c));if(d.broken){cout<<"BINARY RUP PASS records "<<records<<" additions "<<adds<<" ignoredDeletes "<<deletes<<" baseUnits "<<d.trail.size()<<"\n";return 0;}if(d.trail.size()-last>=2000){d.compact();last=d.trail.size();}if(adds%2000==0)cerr<<"ADD "<<adds<<" units "<<d.trail.size()<<" binary "<<d.binary.size()<<" long "<<d.C.size()<<"\n";}cerr<<"NO CONFLICT\n";return 1;}
