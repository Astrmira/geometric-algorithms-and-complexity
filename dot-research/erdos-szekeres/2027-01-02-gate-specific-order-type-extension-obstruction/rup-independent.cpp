#include <algorithm>
#include <cassert>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>
using namespace std;
struct Check {
 int n; vector<vector<int>> C,W;vector<int>U;
 Check(int n,int m):n(n),W(2*n+2){C.reserve(m+2000);}
 int idx(int x){assert(x&&abs(x)<=n);return 2*abs(x)+(x<0);}
 void add(vector<int> a){
  sort(a.begin(),a.end());a.erase(unique(a.begin(),a.end()),a.end());
  int k=C.size();C.push_back(move(a));auto& b=C.back();
  for(int x:b)assert(abs(x)<=n&&x);
  if(b.size()<2)U.push_back(k);else{W[idx(b[0])].push_back(k);W[idx(b[1])].push_back(k);}
 }
 bool rup(const vector<int>&a){
  vector<signed char>val(n+1,0);vector<int>q;q.reserve(n);
  auto put=[&](int x){int v=abs(x),s=x>0?1:-1;assert(v&&v<=n);if(val[v])return val[v]==s;val[v]=s;q.push_back(x);return true;};
  auto test=[&](int x){return val[abs(x)]*(x>0?1:-1);};
  for(int x:a)if(!put(-x))return true;
  for(int k:U){auto&b=C[k];if(b.empty()||!put(b[0]))return true;}
  for(size_t p=0;p<q.size();p++){
   int f=-q[p];auto &L=W[idx(f)];
   for(size_t i=0;i<L.size();){
    int k=L[i];auto&b=C[k];assert(b.size()>=2);
    if(b[0]==f)swap(b[0],b[1]);assert(b[1]==f);
    int w=b[0];if(test(w)==1){i++;continue;}
    size_t j=2;while(j<b.size()&&test(b[j])==-1)j++;
    if(j<b.size()){swap(b[1],b[j]);W[idx(b[1])].push_back(k);L[i]=L.back();L.pop_back();}
    else if(test(w)==-1||!put(w))return true;
    else i++;
   }
  }
  return false;
 }
};
int main(int argc,char**argv){
 assert(argc==3);ifstream F(argv[1]);string x,y;int n,m;assert(F>>x>>y>>n>>m);assert(x=="p"&&y=="cnf");
 Check C(n,m);
 for(int t=0;t<m;t++){vector<int>a;int i;while(F>>i&&i)a.push_back(i);assert(F);C.add(move(a));}
 int extra;assert(!(F>>extra));cerr<<"Loaded "<<m<<" CNF clauses, "<<n<<" variables\n";
 ifstream P(argv[2]);string line;int k=0;bool last_empty=false;
 while(getline(P,line)){
  if(line.empty())continue;
  assert(!last_empty&&line[0]!='d');istringstream S(line);vector<int>a;int j;while(S>>j&&j)a.push_back(j);assert(S);int z;assert(!(S>>z));
  if(!C.rup(a)){cerr<<"INVALID RUP "<<k+1<<"\n";return 1;}++k;last_empty=a.empty();C.add(move(a));
  if(k%100==0)cerr<<"Checked "<<k<<" RUP additions\n";
 }
 assert(last_empty);cout<<"MATCH all "<<k<<" RUP additions, final empty clause, "<<m<<" original clauses\n";
}
