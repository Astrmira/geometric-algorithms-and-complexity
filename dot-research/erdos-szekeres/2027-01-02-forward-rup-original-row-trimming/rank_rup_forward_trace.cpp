// Exact forward RUP checker + dependency trim. Original clause IDs retained.
// Permanent unit reasons recorded at derivation; trial explanation traces original rows.
#include <algorithm>
#include <cassert>
#include <fstream>
#include <iostream>
#include <sstream>
#include <string>
#include <tuple>
#include <vector>
using namespace std;
struct Long{int id;vector<int> l;};
struct DB{
 int n;vector<vector<int>> orig,unitdep,pdep;vector<Long>C;vector<vector<int>>W;vector<vector<pair<int,int>>>B;vector<tuple<int,int,int>>bins;vector<signed char> val;vector<int> reason,pos,trail,seenvar,seencl;size_t head=0,base=0;bool trial=false;int conflict=-1,stamp=0;
 DB(int n):n(n),W(2*n+1),B(2*n+1),val(n+1),reason(n+1,-2),pos(n+1,-1),seenvar(n+1){trail.reserve(n);}
 int test(int l)const{return int(val[abs(l)])*(l>0?1:-1);}
 bool put(int l,int id){int q=test(l);if(q){if(q<0)conflict=id;return q>0;}if(!trial){assert(id>=0);auto &d=unitdep[id];assert(d.empty());for(int x:orig[id])if(x!=l){assert(test(x)<0&&reason[abs(x)]>=0);d.push_back(reason[abs(x)]);}}
  val[abs(l)]=l>0?1:-1;reason[abs(l)]=id;pos[abs(l)]=trail.size();trail.push_back(l);return true;}
 bool prop(){while(head<trail.size()){int t=trail[head++];for(auto [l,id]:B[t+n])if(!put(l,id))return false;int f=-t;auto &L=W[f+n];for(size_t i=0;i<L.size();){int w=L[i];auto &q=C[w];auto &c=q.l;if(c[0]==f)swap(c[0],c[1]);assert(c[1]==f);int a=c[0];if(test(a)>0){i++;continue;}size_t j=2;while(j<c.size()&&test(c[j])<0)j++;if(j<c.size()){swap(c[1],c[j]);W[c[1]+n].push_back(w);L[i]=L.back();L.pop_back();}else{if(!put(a,q.id))return false;i++;}}}return true;}
 void store(int id,vector<int>c){assert(c.size()>=2);if(c.size()==2){bins.emplace_back(c[0],c[1],id);B[-c[0]+n].push_back({c[1],id});B[-c[1]+n].push_back({c[0],id});}else{int j=C.size();C.push_back({id,move(c)});W[C[j].l[0]+n].push_back(j);W[C[j].l[1]+n].push_back(j);}}
 bool add(vector<int> c){assert(!trial);sort(c.begin(),c.end());c.erase(unique(c.begin(),c.end()),c.end());for(int l:c)assert(l&&abs(l)<=n);int id=orig.size();orig.push_back(c);unitdep.emplace_back();seencl.push_back(0);conflict=-1;
  for(int l:c)if(binary_search(c.begin(),c.end(),-l)||test(l)>0)return true;c.erase(remove_if(c.begin(),c.end(),[&](int l){return test(l)<0;}),c.end());if(c.empty()){conflict=id;return false;}if(c.size()==1)return put(c[0],id)&&prop();store(id,move(c));return true;}
 void compact(){assert(!trial&&head==trail.size());auto old=move(C);auto bs=move(bins);C.clear();bins.clear();for(auto &w:W)w.clear();for(auto&w:B)w.clear();auto keep=[&](int id,vector<int>q){for(int l:q)if(test(l)>0)return;q.erase(remove_if(q.begin(),q.end(),[&](int l){return test(l)<0;}),q.end());assert(q.size()>=2);store(id,move(q));};for(auto [a,b,id]:bs)keep(id,{a,b});for(auto&q:old)keep(q.id,move(q.l));}
 vector<int> explain(int cid,int assigned=0){stamp++;vector<int> out,S;auto mark=[&](int id){assert(id>=0&&id<(int)orig.size());if(seencl[id]!=stamp){seencl[id]=stamp;out.push_back(id);}};
  auto clause=[&](int id,int target){mark(id);for(int l:orig[id])if(l!=target){assert(test(l)<0);S.push_back(-l);}};
  if(cid>=0)clause(cid,0);if(assigned)S.push_back(assigned);
  while(!S.empty()){int l=S.back();S.pop_back();int v=abs(l);assert(test(l)>0);if(seenvar[v]==stamp)continue;seenvar[v]=stamp;int id=reason[v];assert(id>=-1);if(id<0)continue;
   if(!trial||size_t(pos[v])<base)mark(id);else clause(id,l);
  }return out;}
 bool rup(const vector<int>&c,vector<int>&deps){assert(head==trail.size());base=trail.size();trial=true;conflict=-1;bool ok=true;int assigned=0;
  for(int l:c){assert(l&&abs(l)<=n);if(!put(-l,-1)){assigned=l;ok=false;break;}}if(ok)ok=prop();if(!ok)deps=explain(conflict,assigned);
  while(trail.size()>base){int v=abs(trail.back());val[v]=0;reason[v]=-2;pos[v]=-1;trail.pop_back();}head=base;trial=false;return !ok;}
};
int main(int ac,char**av){assert(ac==5);ifstream in(av[1]),pf(av[2]);string a,b;int n,m;in>>a>>b>>n>>m;assert(a=="p"&&b=="cnf");DB d(n);vector<int> seed;bool done=false;int read=0;
 for(;read<m;read++){int l;vector<int>c;while(in>>l&&l)c.push_back(l);assert(in);if(!d.add(move(c))){seed=d.explain(d.conflict);done=true;break;}}
 if(!done){d.compact();size_t last=d.trail.size();string line;int cnt=0;while(getline(pf,line)){if(line.empty()||line[0]=='d')continue;istringstream s(line);vector<int>c;int l;bool z=false;while(s>>l){if(!l){z=true;break;}c.push_back(l);}assert(z);vector<int>deps;if(!d.rup(c,deps)){cerr<<"NOT RUP "<<cnt<<"\n";return 1;}d.pdep.push_back(move(deps));cnt++;if(!d.add(move(c))){seed=d.explain(d.conflict);done=true;break;}if(d.trail.size()-last>=2000){d.compact();last=d.trail.size();}if(cnt%2000==0)cerr<<"CHECK "<<cnt<<" units "<<d.trail.size()<<"\n";}}
 if(!done){cerr<<"NO CONFLICT\n";return 1;}vector<char> needed(d.orig.size());while(!seed.empty()){int id=seed.back();seed.pop_back();assert(id>=0&&id<(int)needed.size());if(needed[id])continue;needed[id]=1;for(int j:d.unitdep[id])seed.push_back(j);if(id>=m){assert(id-m<(int)d.pdep.size());for(int j:d.pdep[id-m])seed.push_back(j);}}
 ofstream ids(av[3]),proof(av[4]);int rows=0,adds=0;for(int i=0;i<(int)needed.size();i++)if(needed[i]){if(i<m){ids<<i<<"\n";rows++;}else{for(int l:d.orig[i])proof<<l<<" ";proof<<"0\n";adds++;}}if(adds==0){proof<<"0\n";adds++;}cout<<"FORWARD TRACE RUP PASS rows "<<rows<<" additions "<<adds<<" checked "<<d.pdep.size()<<" baseUnits "<<d.trail.size()<<"\n";
}
