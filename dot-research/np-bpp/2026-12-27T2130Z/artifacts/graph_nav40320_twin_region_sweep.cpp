#include <bits/stdc++.h>
using namespace std;using U=__uint128_t;
string hexu(U x){if(!x)return "0";string s;while(x){s.push_back("0123456789abcdef"[int(x&15)]);x>>=4;}reverse(s.begin(),s.end());return s;}
int hi(U x){uint64_t h=x>>64;if(h)return 127-__builtin_clzll(h);uint64_t l=x;return 63-__builtin_clzll(l);}
int parity(U x){return __builtin_parityll((uint64_t)x)^__builtin_parityll((uint64_t)(x>>64));}
int main(int argc,char**argv){ifstream in(argv[1]);int R;in>>R;auto start=chrono::steady_clock::now();
 for(int ii=0;ii<R;ii++){
  int id,stars,a0,a1;in>>id>>stars>>a0>>a1;vector<array<int,4>> E(72);vector<vector<int>> adj(96);
  for(auto &e:E){for(int&v:e)in>>v;adj[e[0]].push_back(e[1]);adj[e[1]].push_back(e[0]);adj[e[2]].push_back(e[3]);adj[e[3]].push_back(e[2]);}
  U comp[2]={0,0};int anchors[2]={a0,a1};int idc[96];fill(idc,idc+96,-1);
  for(int c=0;c<2;c++){vector<int> q={anchors[c]};idc[anchors[c]]=c;for(int i=0;i<(int)q.size();i++){int u=q[i];comp[c]|=U(1)<<u;for(int v:adj[u]){if(idc[v]<0){idc[v]=c;q.push_back(v);}else assert(idc[v]==c);}}assert(q.size()==48);}
  vector<array<int,2>> ed[2];U piv[96]={0};vector<U> equations;
  for(auto e:E){assert(idc[e[0]]==idc[e[1]]&&idc[e[2]]==idc[e[3]]&&idc[e[0]]!=idc[e[2]]);ed[idc[e[0]]].push_back({e[0],e[1]});ed[idc[e[2]]].push_back({e[2],e[3]});equations.push_back((U(1)<<e[0])^(U(1)<<e[1])^(U(1)<<e[2])^(U(1)<<e[3]));}
  equations.push_back(U(1)<<a0);equations.push_back(U(1)<<a1);
  for(U x:equations)while(x){int k=hi(x);if(!piv[k]){piv[k]=x;break;}x^=piv[k];}
  vector<U> basis;for(int k=0;k<96;k++)if(!piv[k]){U x=U(1)<<k;for(int j=0;j<96;j++)if(piv[j]&&parity(piv[j]&x))x^=U(1)<<j;for(U z:equations)assert(!parity(z&x));basis.push_back(x);}
  unsigned cap=1u<<min(24,(int)basis.size()),k=0;map<int,int> hist;vector<pair<U,U>> valid;U y=0;
  bool timed=false;for(;k<cap;k++){
   if(!(k&((1u<<20)-1))&&chrono::duration<double>(chrono::steady_clock::now()-start).count()>180){timed=true;break;}
   if(k)y^=basis[__builtin_ctz(k)];
   int orient[2]={-1,-1},act[2]={0,0};
   for(int c=0;c<2;c++){bool b0=false,b1=false;for(auto e:ed[c]){int a=(y>>e[0])&1,b=(y>>e[1])&1;if(a==b){b0|=!a;b1|=a;if(b0&&b1)break;}else act[c]++;}if(b0&&b1)break;orient[c]=b1;}
   if(orient[0]<0||orient[1]<0)continue;
   assert(act[0]==act[1]);hist[act[0]]++;
   U word=y;for(int c=0;c<2;c++)if(orient[c])word^=comp[c];
   U active=0;for(int j=0;j<72;j++){auto e=E[j];int a=(word>>e[0])&1,b=(word>>e[1])&1,c=(word>>e[2])&1,d=(word>>e[3])&1;assert(a+b==c+d&&a+b<=1);if(a+b)active|=U(1)<<j;}
   valid.emplace_back(word,active);
  }
  cout<<"REGION "<<id<<" DIM "<<basis.size()<<" ENUM "<<k<<" COMPLETE "<<(!timed&&basis.size()<=24)<<" COMMON "<<stars<<" VALID "<<valid.size()<<" HIST";
  for(auto [x,n]:hist)cout<<" "<<x<<":"<<n;cout<<"\n";
  for(auto [w,a]:valid)cout<<"  WORD "<<hexu(w)<<" ACTIVE "<<hexu(a)<<"\n";cout<<flush;
  if(timed)break;
 }
}
