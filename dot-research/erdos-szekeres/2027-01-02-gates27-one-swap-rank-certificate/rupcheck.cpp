#include <algorithm>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <fstream>
#include <sstream>
#include <string>
#include <vector>
#include <unordered_map>
using namespace std;
struct Hash{
 size_t operator()(const vector<int>&v)const noexcept{uint64_t h=0x9e3779b97f4a7c15ULL;for(int x:v)h=(h^uint64_t(uint32_t(x)))*0x100000001b3ULL;return h;}
};
struct Check{
 int N;
 vector<vector<int>> C,W,O;
 vector<unsigned char> active;
 vector<int> units;
 unordered_map<vector<int>,vector<int>,Hash> ids;
 long long rupn=0,ratn=0,deln=0;
 bool empty=false;
 Check(int n):N(n),W(2*n+2),O(2*n+2){}
 int idx(int x){assert(x&&abs(x)<=N);return x>0?2*x:2*(-x)+1;}
 vector<int> unique_order(const vector<int>&a){vector<int>r;for(int x:a)if(find(r.begin(),r.end(),x)==r.end())r.push_back(x);return r;}
 vector<int> key(vector<int>a){sort(a.begin(),a.end());a.erase(unique(a.begin(),a.end()),a.end());return a;}
 void add(vector<int>a){
  a=unique_order(a);int k=C.size();ids[key(a)].push_back(k);C.push_back(a);active.push_back(1);
  for(int l:a)O[idx(l)].push_back(k);
  if(a.size()<2)units.push_back(k);else W[idx(a[0])].push_back(k),W[idx(a[1])].push_back(k);
 }
 void del(const vector<int>&a){
  auto it=ids.find(key(a));if(it!=ids.end()){auto&v=it->second;while(!v.empty()&&!active[v.back()])v.pop_back();if(!v.empty()){active[v.back()]=0;v.pop_back();}if(v.empty())ids.erase(it);}
  deln++;
 }
 bool rup(const vector<int>&a){
  vector<signed char>val(N+1,0);vector<int>q;q.reserve(N);
  auto put=[&](int x){int s=x>0?1:-1,y=abs(x);if(val[y])return val[y]==s;val[y]=s;q.push_back(x);return true;};
  auto test=[&](int x){return int(val[abs(x)])*(x>0?1:-1);};
  for(int x:a)if(!put(-x))return true;
  for(int k:units)if(active[k]){auto&b=C[k];if(b.empty()||!put(b[0]))return true;}
  for(size_t at=0;at<q.size();at++){
   int f=-q[at];auto &L=W[idx(f)];
   for(size_t i=0;i<L.size();){
    int k=L[i];if(!active[k]){L[i]=L.back();L.pop_back();continue;}
    auto&b=C[k];assert(b.size()>=2);
    if(b[0]==f)swap(b[0],b[1]);assert(b[1]==f);
    int w=b[0];if(test(w)==1){i++;continue;}
    size_t j=2;while(j<b.size()&&test(b[j])==-1)j++;
    if(j<b.size()){swap(b[1],b[j]);W[idx(b[1])].push_back(k);L[i]=L.back();L.pop_back();}
    else if(test(w)==-1)return true;
    else {if(!put(w))return true;i++;}
   }
  }
  return false;
 }
 bool step(vector<int>a){
  a=unique_order(a);
  if(rup(a))rupn++;
  else{
   if(a.empty())return false;
   int p=a[0];
   for(int k:O[idx(-p)])if(active[k]){
    vector<int>r(a.begin()+1,a.end());
    for(int x:C[k])if(x!=-p)r.push_back(x);
    r=key(r);bool taut=false;for(int x:r)if(binary_search(r.begin(),r.end(),-x)){taut=true;break;}
    if(!taut&&!rup(r))return false;
   }
   ratn++;
  }
  add(a);if(a.empty())empty=true;return true;
 }
};
int main(int argc,char**argv){
 ifstream f(argv[1]);string p,q;int N,M;f>>p>>q>>N>>M;assert(p=="p"&&q=="cnf");
 Check A(N);
 for(int i=0;i<M;i++){vector<int>a;int x;while(f>>x&&x)a.push_back(x);assert(f);A.add(a);}
 string line;long long n=0;
 while(getline(cin,line)){
  if(line.empty())continue;
  n++;istringstream s(line);bool d=line[0]=='d';
  if(d)s.get();vector<int>a;int x=0;bool zero=false;while(s>>x){if(!x){zero=true;break;}a.push_back(x);}assert(zero);
  if(d)A.del(a);else if(!A.step(a)){cerr<<"INVALID line "<<n<<"\n";return 1;}
  if(n%100000==0)cerr<<"records "<<n<<" RUP "<<A.rupn<<" RAT "<<A.ratn<<"\n";
 }
 assert(A.empty);
 cout<<"MATCH records "<<n<<" RUP "<<A.rupn<<" RAT "<<A.ratn<<" deletions "<<A.deln<<"\n";
}

