
#include <bits/stdc++.h>
using namespace std;
struct VecHash {size_t operator()(vector<int>const&v)const{size_t h=v.size();for(int x:v)h=(h^(unsigned)x)*0x9e3779b97f4a7c15ULL;return h;}};
struct Clause{vector<int> l,orig,dep;int src;};
struct Solver{
 int N,head=0,conf=-1;vector<int>val,reason,trail;vector<vector<int>>watch;vector<Clause>C;unordered_set<vector<int>,VecHash>inputs;
 Solver(int n):N(n),val(n+1),reason(n+1,-1),watch(2*n+1){}
 int ix(int l){return l+N;} int lv(int l){return l>0?val[l]:-val[-l];}
 bool enq(int l,int r){int x=abs(l),s=l>0?1:-1;if(val[x])return val[x]==s;val[x]=s;reason[x]=r;trail.push_back(l);return 1;}
 int add(vector<int> q,int src,vector<int> dep={}){
  vector<int>o=q;sort(o.begin(),o.end());o.erase(unique(o.begin(),o.end()),o.end());for(int x:o)if(binary_search(o.begin(),o.end(),-x))return -1;
  q=o;stable_sort(q.begin(),q.end(),[&](int a,int b){return lv(a)>lv(b);});int id=C.size();C.push_back({q,o,dep,src});
  if(src>=0)inputs.insert(o);
  if(q.empty()){conf=id;return id;}
  if(q.size()==1){if(!enq(q[0],id))conf=id;return id;}
  watch[ix(q[0])].push_back(id);watch[ix(q[1])].push_back(id);
  if(lv(q[0])==-1)conf=id;
  else if(lv(q[1])==-1&&!enq(q[0],id))conf=id;
  return id;
 }
 int prop(){
  while(head<(int)trail.size()){
   int f=-trail[head++];auto&W=watch[ix(f)];size_t i=0;
   while(i<W.size()){
    int q=W[i];auto &c=C[q].l;
    if(c[0]==f)swap(c[0],c[1]);if(c[1]!=f){cerr<<"watch inconsistency\n";exit(2);}
    if(lv(c[0])==1){++i;continue;}
    size_t k=2;while(k<c.size()&&lv(c[k])==-1)++k;
    if(k<c.size()){swap(c[1],c[k]);W[i]=W.back();W.pop_back();watch[ix(c[1])].push_back(q);continue;}
    if(lv(c[0])==-1||!enq(c[0],q))return q;
    ++i;
   }
  }return -1;
 }
 vector<int> deps(int q){
  vector<int>out;unordered_set<int>seen;vector<int>work;
  if(q>=0)work.push_back(q);
  for(size_t j=0;j<work.size();j++){int x=work[j];if(x<0||!seen.insert(x).second)continue;out.push_back(x);for(int l:C[x].l)if(lv(l)==-1&&reason[abs(l)]>=0)work.push_back(reason[abs(l)]);}
  sort(out.begin(),out.end());return out;
 }
 bool rup(vector<int> const&q,vector<int>&dep){
  int base=trail.size(),bad=-2;for(int l:q)if(!enq(-l,-1)){bad=reason[abs(l)];break;}
  if(bad==-2){int p=prop();if(p>=0)bad=p;}
  bool ok=bad!=-2;if(ok)dep=deps(bad);
  while((int)trail.size()>base){int l=trail.back();trail.pop_back();val[abs(l)]=0;reason[abs(l)]=-1;}head=base;return ok;
 }
 void output(int last,int adds,int ider,int deleted){
  // If final conflict is not itself the explicitly RUP empty clause, record synthetic empty with actual conflict dependencies.
  if(!C[last].orig.empty()){auto d=deps(last);int id=C.size();C.push_back({{}, {}, d,-1});last=id;}
  vector<char>need(C.size(),0);vector<int>W{last};for(size_t i=0;i<W.size();i++){int q=W[i];if(need[q])continue;need[q]=1;for(int v:C[q].dep)W.push_back(v);}
  int ni=0,np=0;for(size_t i=0;i<C.size();i++)if(need[i]){if(C[i].src>=0)ni++;else np++;}
  cout<<"PASS "<<adds<<" "<<ider<<" "<<deleted<<" "<<ni<<" "<<np<<" "<<trail.size()<<"\n";
  cout<<"CORE";for(size_t i=0;i<C.size();i++)if(need[i]&&C[i].src>=0)cout<<" "<<C[i].src;cout<<"\n";
  for(size_t i=0;i<C.size();i++)if(need[i]&&C[i].src<0){for(int l:C[i].orig)cout<<l<<" ";cout<<"0\n";}
 }
};
int main(int argc,char**argv){
 if(argc!=3){cerr<<"usage cnf proof\n";return 3;}ifstream f(argv[1]),p(argv[2]);string s;int n,m;f>>s>>s>>n>>m;Solver V(n);int idx=0,l;
 for(int i=0;i<m;i++){vector<int>q;while(f>>l&&l)q.push_back(l);V.add(q,i);}
 if(V.conf<0)V.conf=V.prop();if(V.conf>=0){V.output(V.conf,0,0,0);return 0;}
 int adds=0,ider=0,del=0;while(getline(p,s)){
  istringstream x(s);string a;if(!(x>>a))continue;if(a=="d"){del++;continue;}
  bool input=a=="i";vector<int>q;if(a!="i"&&a!="a"){l=stoi(a);if(l)q.push_back(l);}while(x>>l&&l)q.push_back(l);
  for(int l:q)if(abs(l)>n){cerr<<"out of range "<<l<<"\n";return 2;}
  vector<int>o=q;sort(o.begin(),o.end());o.erase(unique(o.begin(),o.end()),o.end());if(input&&V.inputs.count(o))continue;
  vector<int>dep;if(!V.rup(q,dep)){cerr<<"NONRUP "<<adds<<" "<<ider<<" "<<del<<" input="<<input<<" literals=";for(int l:q)cerr<<l<<",";cerr<<"\n";return 1;}
  if(input)ider++;else adds++;
  V.add(q,-1,dep);
  if(V.conf<0)V.conf=V.prop();if(V.conf>=0){V.output(V.conf,adds,ider,del);return 0;}
 }
 cerr<<"NO CONTRADICTION "<<adds<<" "<<ider<<"\n";return 1;
}
