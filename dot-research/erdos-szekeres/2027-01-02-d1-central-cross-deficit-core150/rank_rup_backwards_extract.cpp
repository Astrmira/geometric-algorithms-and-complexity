#include <algorithm>
#include <cassert>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <queue>
#include <sstream>
#include <string>
#include <vector>
using namespace std;
// Sound backwards RUP dependency trimming. All original clauses are available;
// an added clause can use only predecessors. Deletions deliberately ignored.
struct DB {
 int n,orig=0; vector<vector<int>> C,W; vector<int> units,empties,trail,reason,stamp;
 vector<signed char> val,needed,taut; size_t head=0; int limit=0,epoch=0;
 long long used=0;
 DB(int n):n(n),W(2*n+1),reason(n+1,-1),stamp(n+1),val(n+1){}
 int test(int l)const{assert(l&&abs(l)<=n);return int(val[abs(l)])*(l>0?1:-1);}
 int add(vector<int> c){
  sort(c.begin(),c.end());c.erase(unique(c.begin(),c.end()),c.end());
  bool t=false;for(int l:c){assert(l&&abs(l)<=n);if(binary_search(c.begin(),c.end(),-l))t=true;}
  int id=C.size();C.push_back(move(c));taut.push_back(t);needed.push_back(0);
  if(t)return id;
  if(C[id].empty())empties.push_back(id);
  else if(C[id].size()==1)units.push_back(id);
  else{W[C[id][0]+n].push_back(id);W[C[id][1]+n].push_back(id);}
  return id;
 }
 bool put(int l,int r){int t=test(l);if(t)return t>0;val[abs(l)]=l>0?1:-1;reason[abs(l)]=r;trail.push_back(l);return true;}
 // Return a fully falsified clause id, else -1.
 int propagate(){
  while(head<trail.size()){
   int f=-trail[head++];auto &L=W[f+n];
   for(size_t i=0;i<L.size();){
    int id=L[i];
    if(id>=limit){L[i]=L.back();L.pop_back();continue;}
    auto &c=C[id];assert(c.size()>=2);
    if(c[0]==f)swap(c[0],c[1]);assert(c[1]==f);
    int a=c[0];if(test(a)>0){i++;continue;}
    size_t j=2;while(j<c.size()&&test(c[j])<0)j++;
    if(j<c.size()){swap(c[1],c[j]);W[c[1]+n].push_back(id);L[i]=L.back();L.pop_back();}
    else if(test(a)<0||!put(a,id))return id;
    else i++;
   }
  }
  return -1;
 }
 void markConflict(int conflict){
  ++epoch;vector<int> todo={conflict};
  while(!todo.empty()){
   int id=todo.back();todo.pop_back();assert(0<=id&&id<limit);
   needed[id]=1;
   for(int l:C[id])if(test(l)<0){
    int v=abs(l);if(stamp[v]==epoch)continue;stamp[v]=epoch;
    if(reason[v]>=0)todo.push_back(reason[v]);
   }
  }
 }
 bool check(int id){
  assert(trail.empty()&&head==0);limit=id;
  if(taut[id])return true;
  int c=-1;
  // For RUP negate the target clause. Opposite assumptions only for tautologies.
  for(int l:C[id])if(!put(-l,-1)){assert(false);}
  // Earliest active empty clause, if any, is itself a valid reason.
  if(!empties.empty()&&empties.front()<limit)c=empties.front();
  if(c<0)for(int z:units){if(z>=limit)break;if(!put(C[z][0],z)){c=z;break;}}
  if(c<0)c=propagate();
  if(c>=0)markConflict(c);
  for(int l:trail){val[abs(l)]=0;reason[abs(l)]=-1;}
  trail.clear();head=0;return c>=0;
 }
};
int main(int argc,char**argv){
 assert(argc==5);ifstream in(argv[1]),pf(argv[2]);string p,q;int n,m;
 in>>p>>q>>n>>m;assert(p=="p"&&q=="cnf"&&n>=0&&m>=0);
 DB d(n);for(int i=0;i<m;i++){vector<int>c;int l;while(in>>l&&l)c.push_back(l);assert(in);d.add(move(c));}d.orig=m;
 string line;long long records=0,deletions=0;
 while(getline(pf,line)){if(line.empty())continue;records++;if(line[0]=='d'){deletions++;continue;}
  istringstream s(line);vector<int>c;int l;bool zero=false;while(s>>l){if(!l){zero=true;break;}c.push_back(l);}assert(zero);d.add(move(c));}
 assert(!d.empties.empty());int last=d.empties.back();assert(last>=d.orig);
 d.needed[last]=1;long long checked=0;for(int id=last;id>=d.orig;id--){
  if(!d.needed[id])continue;
  if(!d.check(id)){cerr<<"FAIL non-RUP needed addition "<<id-d.orig+1<<" of "<<d.C.size()-d.orig<<"\n";return 1;}
  checked++;if(checked%10000==0)cerr<<"checked "<<checked<<" at addition "<<id-d.orig+1<<"\n";
 }
 ofstream core(argv[3]);for(int i=0;i<d.orig;i++)if(d.needed[i])core<<i<<"\n";
 ofstream proof(argv[4]);for(int i=d.orig;i<=last;i++)if(d.needed[i]){for(int l:d.C[i])proof<<l<<" ";proof<<"0\n";}
 cout<<"BACKWARD CORE RUP PASS records "<<records<<" additions "<<d.C.size()-d.orig<<" checked "<<checked<<" deletes "<<deletions<<"\n";
}
