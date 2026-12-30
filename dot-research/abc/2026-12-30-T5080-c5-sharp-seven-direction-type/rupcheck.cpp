// Independent RUP-only checker. Build with g++ -O3 -std=c++17 rupcheck.cpp -o rupcheck.
// Run ./rupcheck core.cnf proof.drup. No solver or external library.
#include <bits/stdc++.h>
using namespace std;
struct Clause{vector<int>L;int a=0,b=1;bool active=true;};
struct KeyHash{size_t operator()(const vector<int>&x) const {size_t h=1469598103934665603ULL;for(int v:x){h^=(unsigned)v;h*=1099511628211ULL;}return h;}};
struct Check{
 int n;vector<Clause> F;vector<vector<int>> watch;vector<int> units;unordered_map<vector<int>,vector<int>,KeyHash> lookup;
 vector<int8_t> ass;vector<int> q;size_t head=0;uint64_t propagations=0,litchecks=0,watchsteps=0,adds=0,dels=0,missing=0;
 Check(int n):n(n),watch(2*n+2),ass(n+1,0){}
 int ix(int l){return 2*abs(l)+(l<0);}
 int val(int l){int x=ass[abs(l)];return l>0?x:-x;}
 bool enqueue(int l){int v=val(l);if(v<0)return false;if(v>0)return true;ass[abs(l)]=l>0?1:-1;q.push_back(l);return true;}
 vector<int> canonical(vector<int>x){sort(x.begin(),x.end());x.erase(unique(x.begin(),x.end()),x.end());return x;}
 void add(vector<int>x){
  auto key=canonical(x);x=key;int id=F.size();F.push_back({x,0,1,true});lookup[key].push_back(id);
  if(x.size()==1)units.push_back(id);else if(x.size()>=2){watch[ix(x[0])].push_back(id);watch[ix(x[1])].push_back(id);}
 }
 void del(vector<int>x){
  auto k=canonical(x);auto it=lookup.find(k);
  if(it==lookup.end()){missing++;return;}
  auto &L=it->second;while(!L.empty()&&!F[L.back()].active)L.pop_back();
  if(L.empty()){missing++;return;}int i=L.back();L.pop_back();F[i].active=false;dels++;
 }
 bool propagate(){
  while(head<q.size()){
   int t=q[head++];propagations++;auto &L=watch[ix(-t)];
   size_t j=0;
   while(j<L.size()){
    int id=L[j];Clause &c=F[id];watchsteps++;
    if(!c.active){L[j]=L.back();L.pop_back();continue;}
    int w=(c.L[c.a]==-t)?c.a:c.b;int o=(w==c.a)?c.b:c.a;
    if(c.L[w]!=-t){cerr<<"bad watch";exit(2);}
    int ov=val(c.L[o]);if(ov>0){j++;continue;}
    int found=-1;
    for(int k=0;k<(int)c.L.size();k++)if(k!=w&&k!=o){litchecks++;if(val(c.L[k])>=0){found=k;break;}}
    if(found!=-1){
     int l=c.L[found];if(w==c.a)c.a=found;else c.b=found;
     L[j]=L.back();L.pop_back();watch[ix(l)].push_back(id);continue;
    }
    if(ov<0)return false;
    if(!enqueue(c.L[o]))return false;
    j++;
   }
  }
  return true;
 }
 bool rup(const vector<int>&c){
  // clear exactly the assigned variables from prior successful/conflicting propagation
  for(int t:q)ass[abs(t)]=0;q.clear();head=0;
  for(int l:c)if(!enqueue(-l))return true;
  for(int i:units)if(F[i].active&&!enqueue(F[i].L[0]))return true;
  return !propagate();
 }
};
int main(int argc,char**argv){
 if(argc!=3){cerr<<"usage";return 2;}
 ifstream f(argv[1]);string line;int n=0,m=0,read=0;unique_ptr<Check>C;
 while(getline(f,line)){
  if(line.empty()||line[0]=='c')continue;
  if(line[0]=='p'){istringstream s(line);string x,y;s>>x>>y>>n>>m;C=make_unique<Check>(n);continue;}
  if(!C){cerr<<"missing head";return 2;}istringstream s(line);vector<int>c;int l;bool end=false;
  while(s>>l){if(l==0){end=true;break;}if(abs(l)>n){cerr<<"var range";return 2;}c.push_back(l);}
  if(!end){cerr<<"bad clause";return 2;}C->add(c);read++;
 }
 if(!C||read!=m){cerr<<"count";return 2;}
 ifstream p(argv[2]);int ln=0;
 while(getline(p,line)){
  ln++;if(line.empty()||line[0]=='c')continue;
  bool del=line[0]=='d';if(del)line=line.substr(1);
  istringstream s(line);vector<int>c;int l;bool end=false;
  while(s>>l){if(l==0){end=true;break;}if(abs(l)>n){cerr<<"proof var range";return 2;}c.push_back(l);}
  if(!end){cerr<<"bad proof clause";return 2;}
  if(del){C->del(c);continue;}
  if(!C->rup(c)){cerr<<"RUP failure line "<<ln<<" add "<<C->adds<<"\n";return 3;}
  C->adds++;if(c.empty()){
   cout<<"MATCH "<<n<<" "<<m<<" "<<C->adds<<" "<<C->dels<<" "<<C->missing<<" "<<C->propagations<<" "<<C->watchsteps<<" "<<C->litchecks<<"\n";return 0;
  }
  C->add(c);
  if(C->adds%5000==0)cerr<<"RUP "<<C->adds<<"\n";
 }
 cerr<<"no empty";return 4;
}
