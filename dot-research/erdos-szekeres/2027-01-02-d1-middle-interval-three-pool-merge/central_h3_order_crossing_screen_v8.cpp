#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <set>
#include <vector>
using namespace std;
int T[20],Ulo[20][20],Uhi[20][20],Clo[20][20],Chi[20][20],proper[20][20],pred[20];vector<int>S,V,D,W;int RS,RV,SM,OW;
int rect(int a,int b){int m=0;for(int u=0;u<a;u++)for(int c=0;c<b;c++)m|=1<<(u*3+c);return m;}
int pc(int x){return __builtin_popcount((unsigned)x);}
struct Odata{array<unsigned char,400>reach{},first{};array<unsigned char,1600>tail{};array<unsigned char,20>pos{};};
struct Bank{vector<Odata>ord;long long attempted=0;};
map<int,Bank>BC,BU;long long checkedOrders=0,keptOrders=0,checkedPairs=0;
const Bank& make(int mask,bool cap){
 auto &cache=cap?BC:BU;auto it=cache.find(mask);if(it!=cache.end())return it->second;
 Bank& bank=cache[mask];vector<int>P;int sz=pc(mask);
 auto rec=[&](auto&&self,int rem)->void{
  if(rem){
   for(int j=0;j<20;j++)if((rem>>j&1)&&!(pred[j]&rem)){
    bool ok=true;for(int h=0;h<(int)P.size();h++)if(!(T[P[h]]&~T[j])){ok=false;break;}if(!ok)continue;
    for(int h=0;h<(int)P.size()&&ok;h++)for(int i=h+1;i<(int)P.size();i++)if(Uhi[P[h]][P[i]]<=Ulo[P[i]][j]&&Chi[P[h]][P[i]]<=Clo[P[i]][j]){ok=false;break;}
    if(!ok)continue;P.push_back(j);self(self,rem&~(1<<j));P.pop_back();
   }return;
  }
  bank.attempted++;checkedOrders++;
  int U[20][20]={},C[20][20]={};
  for(int j=sz-1;j>=0;j--)for(int i=0;i<j;i++){
   int u=1,c=1;for(int k=j+1;k<sz;k++){
    if(Chi[P[i]][P[j]]<=Clo[P[j]][P[k]])u=max(u,1+U[j][k]);
    if(Uhi[P[i]][P[j]]<=Ulo[P[j]][P[k]])c=max(c,1+C[j][k]);
   }
   if(u>Uhi[P[i]][P[j]]||c>Chi[P[i]][P[j]])return;
   U[i][j]=u;C[i][j]=c;
  }
  Odata r;r.pos.fill(255);r.tail.fill(4);for(int i=0;i<sz;i++)r.pos[P[i]]=i;
  auto&lo=cap?Ulo:Clo;auto&hi=cap?Uhi:Chi;
  for(int a=0;a<sz;a++)for(int d=a+1;d<sz;d++){
   int x=P[a],y=P[d],idx=20*x+y;int z=1,m=0;r.tail[4*idx+1]=hi[x][y];
   for(int i=a+1;i<d;i++)if(hi[x][P[i]]<=lo[P[i]][y]){z=2;m=max(m,lo[x][P[i]]);r.tail[4*idx+2]=min<int>(r.tail[4*idx+2],hi[P[i]][y]);}
   for(int i=a+1;i<d;i++)for(int j=i+1;j<d;j++)if(hi[x][P[i]]<=lo[P[i]][P[j]]&&hi[P[i]][P[j]]<=lo[P[j]][y]){z=3;r.tail[4*idx+3]=min<int>(r.tail[4*idx+3],hi[P[j]][y]);}
   r.reach[idx]=z;r.first[idx]=m;
  }
  bank.ord.push_back(move(r));keptOrders++;
 };
 rec(rec,mask);return bank;
}
bool compatible(const Odata&a,const Odata&b,int shared){
 for(int i=0;i<20;i++)if(shared>>i&1)for(int j=i+1;j<20;j++)if(shared>>j&1)if((a.pos[i]<a.pos[j])!=(b.pos[i]<b.pos[j]))return false;
 return true;
}
struct R{int A,B,Z,M,O;};long long why[3]={},crossingRejectPairs=0,cutRejectPairs=0,mergeRejectPairs=0,oneMiddleRejectPairs=0,allMiddleRejectPairs=0,endpointRejectPairs=0;long long totalCases=0;

struct Merge {
 int idx[20][20],memo[20][20];vector<vector<int>>G,H;vector<int>T,F;
 vector<unsigned char>tr,fa;bool ok=true;
 Merge(int SA,int VB,int shared,const Odata&a,const Odata&b,bool F2[20][20]){
  for(int i=0;i<20;i++)for(int j=0;j<20;j++)idx[i][j]=memo[i][j]=-1;
  vector<int>s,v;
  for(int i:S)if(SA>>i&1)s.push_back(i);
  for(int i:V)if(VB>>i&1)v.push_back(i);
  sort(s.begin(),s.end(),[&](int x,int y){return a.pos[x]<a.pos[y];});
  sort(v.begin(),v.end(),[&](int x,int y){return b.pos[x]<b.pos[y];});
  int n=0;for(int i:s)for(int j:v){idx[i][j]=n;n+=2;}
  G.resize(n);H.resize(n);tr.resize(n);fa.resize(n);
  auto imp=[&](int x,int y){G[x].push_back(y);H[y].push_back(x);};
  auto unit=[&](int x,bool yes){(yes?T:F).push_back(x);};
  for(int i:s)for(int j:v){
   int x=idx[i][j],y=x+1;imp(y,x);if(F2[i][j])imp(x,y);
   if(i==j){unit(x,true);unit(y,false);}
   if(proper[i][j])unit(x,true);
   if(proper[j][i])unit(y,false);
   for(int k=0;k<20;k++)if(shared>>k&1){
    if(a.pos[i]<a.pos[k]&&b.pos[k]<b.pos[j]){unit(x,true);unit(y,true);}
    if(b.pos[j]<b.pos[k]&&a.pos[k]<a.pos[i]){unit(x,false);unit(y,false);}
   }
  }
  // Rank-cell straight-line separation: crossed actual C rails cannot
  // both precede a positive successor q with the separating rank cell.
  auto width=[&](int d){int z=0;for(int k=0;k<9;k++)if(::T[d]>>k&1)z=max(z,k/3+1);return z;};
  auto height=[&](int d){int z=0;for(int k=0;k<9;k++)if(::T[d]>>k&1)z=max(z,k%3+1);return z;};
  for(int d:D)if((SA&VB)>>d&1)for(int e:D)if(d<e&&((SA&VB)>>e&1)){
   if((a.pos[d]<a.pos[e])==(b.pos[d]<b.pos[e]))continue;
   int sd=a.pos[d]>a.pos[e]?d:e,vd=b.pos[d]>b.pos[e]?d:e;
   int ud=width(d),ue=width(e),cd=height(d),ce=height(e);assert(min({ud,ue,cd,ce})>=1);
   auto block=[&](int q){return (::T[q]>>(3*(ud-1)+ce-1)&1)||(::T[q]>>(3*(ue-1)+cd-1)&1);};
   for(int q=0;q<20;q++)if((shared>>q&1)&&a.pos[q]>a.pos[sd]&&b.pos[q]>b.pos[vd]&&block(q))ok=false;
   for(int q:s)if(a.pos[q]>a.pos[sd]&&block(q))unit(idx[q][vd],true);
   for(int q:v)if(b.pos[q]>b.pos[vd]&&block(q))unit(idx[sd][q]+1,false);
  }
  for(int i=0;i+1<(int)s.size();i++)for(int j:v)for(int dim=0;dim<2;dim++)imp(idx[s[i+1]][j]+dim,idx[s[i]][j]+dim);
  for(int i:s)for(int j=0;j+1<(int)v.size();j++)for(int dim=0;dim<2;dim++)imp(idx[i][v[j]]+dim,idx[i][v[j+1]]+dim);
  auto prop=[&](vector<int>Q,vector<vector<int>>&A,vector<unsigned char>&vis){
   for(int x:Q)vis[x]=1;
   for(int k=0;k<(int)Q.size();k++)for(int y:A[Q[k]])if(!vis[y]){vis[y]=1;Q.push_back(y);}
  };
  prop(T,G,tr);prop(F,H,fa);
  for(int i=0;i<n;i++)if(tr[i]&&fa[i])ok=false;
 }
 bool extend(const vector<pair<int,bool>>&units){
  if(!ok)return false;
  vector<unsigned char>vis=tr,ff=fa;vector<int>Q;
  for(auto [x,y]:units)if(!y){if(vis[x])return false;ff[x]=1;}
  for(auto [x,y]:units)if(y){if(ff[x])return false;if(!vis[x]){vis[x]=1;Q.push_back(x);}}
  for(int i=0;i<(int)Q.size();i++)for(int z:G[Q[i]])if(!vis[z]){
   if(ff[z])return false;
   vis[z]=1;Q.push_back(z);
  }
  return true;
 }
 bool canC(int s,int v){
  int &r=memo[s][v];if(r>=0)return r;
  int x=idx[s][v],y=x+1;assert(x>=0&&y<(int)G.size());
  if(fa[x]||tr[y])return r=0;
  vector<unsigned char>vis(G.size());vector<int>Q{x};vis[x]=1;
  for(int k=0;k<(int)Q.size();k++)for(int z:G[Q[k]])if(!vis[z]){
   if(z==y)return r=0;
   vis[z]=1;Q.push_back(z);
  }
  return r=1;
 }
};

// Independent exact insertion feasibility of one actual middle into
// two B-only chain orders, with all its negative predecessor/successor
// routes jointly compatible. Does not presume simultaneous M placement.
struct Cut {int beforeX,beforeY,neg,sharedBefore;};
vector<Cut> cuts(int mask,int shared,const Odata& order,int t,bool source){
 vector<int>L;for(int i=0;i<20;i++)if(mask>>i&1)L.push_back(i);
 sort(L.begin(),L.end(),[&](int x,int y){return order.pos[x]<order.pos[y];});
 vector<Cut>R;
 int n=L.size();vector<int>pre(n+1);for(int i=0;i<n;i++)pre[i+1]=pre[i]|(1<<L[i]);
 for(int l=0;l<n;l++)for(int r=l+1;r<=n;r++){
  int neg=pre[r]&~pre[l];if(neg&shared)continue;
  if((mask>>t&1)&&!(neg>>t&1))continue; // Equal type actual distinct cannot B; M excludes W of same type.
  bool ok=true;
  for(int i=0;i<l;i++)if(!(T[L[i]]&~T[t]))ok=false;
  for(int i=r;i<n;i++)if(!(T[t]&~T[L[i]]))ok=false;
  if(!ok)continue;
  int x=source?pre[r]:pre[l],y=source?pre[l]:pre[r];
  R.push_back({x,y,neg,pre[l]&shared});
 }
 return R;
}
bool oneMiddle(int t,int SA,int VB,int shared,const Odata&a,const Odata&b,bool F3[20][20],Merge&merge,const bool*badS,const bool*badV){
 auto X=cuts(SA|shared,shared,a,t,true),Y=cuts(VB|shared,shared,b,t,false);
 for(auto x:X)for(auto y:Y){
  if(x.sharedBefore!=y.sharedBefore)continue;
  bool ok=true;
  for(int s:S)if((x.neg>>s&1)&&badS[s])ok=false;
  for(int v:V)if((y.neg>>v&1)&&badV[v])ok=false;
  for(int s:S)if(x.neg>>s&1)for(int v:V)if((y.neg>>v&1)&&F3[s][v])ok=false;
  if(!ok)continue;
  vector<pair<int,bool>>U;
  for(int s:S)if(SA>>s&1)for(int v:V)if(VB>>v&1){
   int j=merge.idx[s][v];
   bool sx=x.beforeX>>s&1,vx=y.beforeX>>v&1;
   bool sy=x.beforeY>>s&1,vy=y.beforeY>>v&1;
   if(sx!=vx)U.push_back({j,sx});
   if(sy!=vy)U.push_back({j+1,sy});
  }
  if(merge.extend(U))return true;
 }
 return false;
}

struct Moption {Cut s,v;vector<pair<int,bool>>units;};
vector<Moption> options(int t,int SA,int VB,int shared,const Odata&a,const Odata&b,bool F3[20][20],Merge&merge,const bool*badS,const bool*badV){
 auto X=cuts(SA|shared,shared,a,t,true),Y=cuts(VB|shared,shared,b,t,false);
 vector<Moption>M;
 for(auto x:X)for(auto y:Y){
  if(x.sharedBefore!=y.sharedBefore)continue;
  bool ok=true;
  for(int s:S)if((x.neg>>s&1)&&badS[s])ok=false;
  for(int v:V)if((y.neg>>v&1)&&badV[v])ok=false;
  for(int s:S)if(x.neg>>s&1)for(int v:V)if((y.neg>>v&1)&&F3[s][v])ok=false;
  if(!ok)continue;
  vector<pair<int,bool>>U;
  for(int s:S)if(SA>>s&1)for(int v:V)if(VB>>v&1){
   int j=merge.idx[s][v];
   bool sx=x.beforeX>>s&1,vx=y.beforeX>>v&1;
   bool sy=x.beforeY>>s&1,vy=y.beforeY>>v&1;
   if(sx!=vx)U.push_back({j,sx});
   if(sy!=vy)U.push_back({j+1,sy});
  }
  if(merge.extend(U))M.push_back({x,y,move(U)});
 }
 return M;
}
bool allMiddle(int M,int SA,int VB,int shared,const Odata&a,const Odata&b,bool F3[20][20],Merge&merge,bool badS[20][20],bool badV[20][20]){
 vector<Moption>L[20];
 for(int t:D)if(M>>t&1){L[t]=options(t,SA,VB,shared,a,b,F3,merge,badS[t],badV[t]);if(L[t].empty())return false;}
 vector<pair<int,bool>>U;
 auto rec=[&](auto&&self,int rem,const Moption*last)->bool{
  if(!rem)return true;
  for(int t:D)if(rem>>t&1){
   bool ok=true;for(int j:D)if((rem>>j&1)&&proper[j][t])ok=false;if(!ok)continue;
   for(auto &o:L[t]){
    if(last&&((last->s.beforeX&~o.s.beforeX)||(last->s.beforeY&~o.s.beforeY)||(last->v.beforeX&~o.v.beforeX)||(last->v.beforeY&~o.v.beforeY)))continue;
    int k=U.size();U.insert(U.end(),o.units.begin(),o.units.end());
    if(merge.extend(U)&&self(self,rem&~(1<<t),&o))return true;
    U.resize(k);
   }
  }
  return false;
 };
 return rec(rec,M,nullptr);
}
bool survive(R r){
 int A=r.A,B=r.B,Z=r.Z,M=r.M,O=r.O,SA=A&~Z,VB=B&~Z;
 const auto& a0=make(A|O,true);const auto&b0=make(B|O,false);
 if(a0.ord.empty()||b0.ord.empty()){why[0]++;return false;}
 for(auto&a:a0.ord)for(auto&b:b0.ord){
  if(!compatible(a,b,Z|O))continue;checkedPairs++;
  bool F2[20][20]={},F3[20][20]={},ok=true;
  for(int s:S)if(SA>>s&1)for(int v:V)if(VB>>v&1){
   for(int w:W)if(O>>w&1){int x=a.reach[20*w+s],y=b.reach[20*w+v];if(x&&y){if(x+y>=6)F2[s][v]=true;if(x+y>=5)F3[s][v]=true;}}
   if(s==v&&F2[s][v]){ok=false;break;}
   if(!F3[s][v])for(int p=0;p<20&&!F3[s][v];p++)if(a.first[20*p+s])for(int q=0;q<20;q++)if(b.first[20*q+v]){
    if(p==q&&((Z|O)>>p&1))continue;
    if(Chi[p][q]<=b.first[20*q+v]&&Uhi[q][p]<=a.first[20*p+s]){F3[s][v]=true;break;}
   }
  }
  if(!ok)continue;
  bool badS[20][20]={},badV[20][20]={};
  // Endpoint dichotomy using actual-order forced paths and the final-edge
  // coordinate bound, not just a same-type fixed negative endpoint.
  for(int t:D)if(M>>t&1){
   for(int w:W)if(O>>w&1){
    for(int s:S)if(SA>>s&1){
     int L=a.reach[20*w+s];if(!L)continue;
     for(int q=0;q<20&&!badS[t][s];q++)if(((B|O)>>q&1)&&proper[q][t])
      for(int R=1;R<=3;R++)if(L+R+2>=7&&b.tail[4*(20*w+q)+R]<=Clo[q][t])badS[t][s]=true;
    }
    for(int v:V)if(VB>>v&1){
     int L=b.reach[20*w+v];if(!L)continue;
     for(int q=0;q<20&&!badV[t][v];q++)if(((A|O)>>q&1)&&proper[q][t])
      for(int R=1;R<=3;R++)if(L+R+2>=7&&a.tail[4*(20*w+q)+R]<=Ulo[q][t])badV[t][v]=true;
    }
   }
   bool p=false,q=false;
   for(int s:S)if((SA>>s&1)&&(!(SA>>t&1)||s==t)&&!badS[t][s])p=true;
   for(int v:V)if((VB>>v&1)&&(!(VB>>t&1)||v==t)&&!badV[t][v])q=true;
   if(!p||!q)ok=false;
  }
  if(!ok){endpointRejectPairs++;continue;}
  // Opposite orders of two actual common-type source/sink rails force
  // their cross negative edges, and any middle on either rail forces
  // at least one cross two-edge negative route.
  for(int d:D)if((SA&VB)>>d&1)for(int e:D)if(d<e&&((SA&VB)>>e&1)){
   if((a.pos[d]<a.pos[e])==(b.pos[d]<b.pos[e]))continue;
   bool md=(M>>d)&1,me=(M>>e)&1;
   if(F2[d][e]||F2[e][d]||((md||me)&&F3[d][e]&&F3[e][d])||(md&&me&&(F3[d][e]||F3[e][d])))ok=false;
  }
  if(!ok){crossingRejectPairs++;continue;}
  // Every actual middle's coordinate is a single cut shared by all
  // inverted same-type rails, not independently selectable per route.
  for(int i:D)if(((SA&VB&M)>>i)&1){
   vector<int> xlo,xhi,ylo,yhi;
   for(int j:D)if(j!=i&&((SA&VB)>>j&1)){
    if(a.pos[i]<a.pos[j]&&b.pos[j]<b.pos[i]){
     if(F3[i][j])xlo.push_back(j); if(F3[j][i])xhi.push_back(j);
    }
    if(a.pos[j]<a.pos[i]&&b.pos[i]<b.pos[j]){
     if(F3[j][i])ylo.push_back(j); if(F3[i][j])yhi.push_back(j);
    }
   }
   for(int j:xlo)for(int k:xhi)if(a.pos[j]>=a.pos[k]||b.pos[j]>=b.pos[k])ok=false;
   for(int j:ylo)for(int k:yhi)if(a.pos[j]>=a.pos[k]||b.pos[j]>=b.pos[k])ok=false;
  }
  if(!ok){cutRejectPairs++;continue;}
  Merge merge(SA,VB,Z|O,a,b,F2);
  if(!merge.ok){mergeRejectPairs++;continue;}
  for(int s:D)if(SA>>s&1){bool pos=false;for(int v:V)if((VB>>v&1)&&merge.canC(s,v))pos=true;if(!pos)ok=false;}
  for(int v:D)if(VB>>v&1){bool pos=false;for(int s:S)if((SA>>s&1)&&merge.canC(s,v))pos=true;if(!pos)ok=false;}
  if(!ok)continue;
  for(int t:D)if(M>>t&1){
   bool pos=false;
   for(int s:S)if((SA>>s&1)&&(!(SA>>t&1)||s==t))for(int v:V)if((VB>>v&1)&&(!(VB>>t&1)||v==t)&&!badS[t][s]&&!badV[t][v]&&!F3[s][v]&&merge.canC(s,v))pos=true;
   if(!pos){ok=false;break;}
  }
  if(!ok)continue;
  for(int t:D)if((M>>t&1)&&!oneMiddle(t,SA,VB,Z|O,a,b,F3,merge,badS[t],badV[t]))ok=false;
  if(!ok){oneMiddleRejectPairs++;continue;}
  if(!allMiddle(M,SA,VB,Z|O,a,b,F3,merge,badS,badV)){allMiddleRejectPairs++;continue;}
  if(ok)return true;
 }
 why[1]++;return false;
}
int main(){
 int n=0;for(int m=0;m<512;m++){bool ok=true;for(int u=0;u<3;u++)for(int c=0;c<3;c++)if((m>>(u*3+c)&1)&&((m&rect(u+1,c+1))!=rect(u+1,c+1)))ok=false;if(ok)T[n++]=m;}assert(n==20);
 for(int i=0;i<20;i++){
  bool a=!(T[i]&~rect(3,2)),b=!(T[i]&~rect(2,3));if(a){S.push_back(i);RS|=1<<i;}if(b){V.push_back(i);RV|=1<<i;}if(a&&b){D.push_back(i);SM|=1<<i;}if(!a&&!b){W.push_back(i);OW|=1<<i;}
  for(int j=0;j<20;j++){proper[i][j]=(T[i]!=T[j]&&!(T[j]&~T[i]));if(proper[j][i])pred[i]|=1<<j;int z=T[i]&~T[j];Ulo[i][j]=Clo[i][j]=4;Uhi[i][j]=Chi[i][j]=0;
   for(int t=0;t<9;t++)if(z>>t&1){Ulo[i][j]=min(Ulo[i][j],t/3+1);Uhi[i][j]=max(Uhi[i][j],t/3+1);Clo[i][j]=min(Clo[i][j],t%3+1);Chi[i][j]=max(Chi[i][j],t%3+1);}
  }
 }
 string tag;vector<R>input;while(cin>>tag){if(tag=="case"){R r;cin>>r.A>>r.B>>r.Z>>r.M>>r.O;input.push_back(r);}else{string z;getline(cin,z);}}
 long long res=0;for(auto r:input){totalCases++;if(survive(r)){res++;cout<<"case "<<r.A<<" "<<r.B<<" "<<r.Z<<" "<<r.M<<" "<<r.O<<"\n";}if(totalCases%1000==0)cerr<<totalCases<<" res "<<res<<" orders "<<keptOrders<<" pairs "<<checkedPairs<<" crossingRejectPairs "<<crossingRejectPairs<<" cutRejectPairs "<<cutRejectPairs<<" mergeRejectPairs "<<mergeRejectPairs<<" oneMiddleRejectPairs "<<oneMiddleRejectPairs<<" allMiddleRejectPairs "<<allMiddleRejectPairs<<" endpointRejectPairs "<<endpointRejectPairs<<"\n";}
 cout<<"ORDER SCREEN "<<totalCases<<" residual "<<res<<" noB "<<why[0]<<" noRoute "<<why[1]<<" banks "<<BC.size()<<" "<<BU.size()<<" attemptedOrders "<<checkedOrders<<" keptOrders "<<keptOrders<<" checkedPairs "<<checkedPairs<<" crossingRejectPairs "<<crossingRejectPairs<<" cutRejectPairs "<<cutRejectPairs<<" mergeRejectPairs "<<mergeRejectPairs<<" oneMiddleRejectPairs "<<oneMiddleRejectPairs<<" allMiddleRejectPairs "<<allMiddleRejectPairs<<" endpointRejectPairs "<<endpointRejectPairs<<"\n";
}
