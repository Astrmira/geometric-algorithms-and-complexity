#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <set>
#include <tuple>
#include <vector>
using namespace std;
int T[20],Ulo[20][20],Uhi[20][20],Clo[20][20],Chi[20][20],proper[20][20];vector<int>S,V,D,W;int SM,OW;
int rect(int a,int b){int m=0;for(int u=0;u<a;u++)for(int c=0;c<b;c++)m|=1<<(u*3+c);return m;}
struct R{int A,B,Z,M,O;};
struct Edge{int a,b,dom;};
struct Trip{int a,b,c,e,f,dir=3;}; // dir bit1 cup, bit2 cap
struct P2{int start,mid,end,tri;};
struct P3{int start,end,t0,t1;};
struct Model{
 vector<int>ty;vector<Edge>E;vector<Trip>H;vector<vector<pair<int,int>>>F;
 map<pair<int,int>,int>ei;map<array<int,3>,int>ti;
 vector<int>P[3];int label[3][20],iso[20];
 vector<P2>p2[3][32];vector<P3>p3[3][32];
 int node(int t){int i=ty.size();ty.push_back(t);return i;}
 int edge(int a,int b){auto k=make_pair(a,b);auto it=ei.find(k);if(it!=ei.end())return it->second;int id=E.size(),dom=T[ty[a]]&~T[ty[b]];assert(dom);E.push_back({a,b,dom});ei[k]=id;return id;}
 int trip(int a,int b,int c){array<int,3>k={a,b,c};auto it=ti.find(k);if(it!=ti.end())return it->second;int id=H.size();H.push_back({a,b,c,edge(a,b),edge(b,c),3});ti[k]=id;return id;}
 bool nested(int a,int b){return proper[ty[a]][ty[b]];}
 void forbid(vector<pair<int,int>>f){
  sort(f.begin(),f.end());f.erase(unique(f.begin(),f.end()),f.end());
  for(int i=1;i<(int)f.size();i++)if(f[i].first==f[i-1].first)return; // both signs impossible antecedent
  F.push_back(move(f));
 }
 Model(R r){
  for(auto &a:label)fill(a,a+20,-1);fill(iso,iso+20,-1);
  for(int i=0;i<20;i++)if(((r.Z|r.O)>>i)&1)iso[i]=node(i);
  int masks[3]={r.A,r.M,r.B};
  for(int g=0;g<3;g++){
   for(int i=0;i<20;i++)if(masks[g]>>i&1){if(r.Z>>i&1)label[g][i]=iso[i];else label[g][i]=node(i);P[g].push_back(label[g][i]);}
   for(int i=0;i<20;i++)if(iso[i]>=0&&find(P[g].begin(),P[g].end(),iso[i])==P[g].end())P[g].push_back(iso[i]);
   for(int a:P[g])for(int b:P[g])if(nested(a,b))edge(a,b);
   for(int a:P[g])for(int b:P[g])if(nested(a,b))for(int c:P[g])if(nested(b,c)){
    int h=trip(a,b,c);p2[g][c].push_back({a,b,c,h});
    for(int d:P[g])if(nested(c,d))p3[g][d].push_back({a,d,h,trip(b,c,d)});
   }
  }
  // One negative direct equal-type edge between any distinct actual groups.
  for(int d:D)if(!(r.Z>>d&1))for(int g=0;g<3;g++)for(int h=g+1;h<3;h++)if(label[g][d]>=0&&label[h][d]>=0){
   int s=label[g][d],v=label[h][d];
   for(auto a:p3[g][s])for(auto b:p3[h][v])if(a.start==b.start&&iso[ty[a.start]]==a.start)forbid({{a.t0,2},{a.t1,2},{b.t0,1},{b.t1,1}});
  }
  // Same-type two-edge C track S_d -> M_d -> V_d.
  for(int d:D)if(!(r.Z>>d&1)&&label[0][d]>=0&&label[1][d]>=0&&label[2][d]>=0){
   int s=label[0][d],v=label[2][d];
   for(auto a:p2[0][s])for(auto b:p3[2][v])if(a.start==b.start&&iso[ty[a.start]]==a.start)forbid({{a.tri,2},{b.t0,1},{b.t1,1}});
   for(auto a:p3[0][s])for(auto b:p2[2][v])if(a.start==b.start&&iso[ty[a.start]]==a.start)forbid({{a.t0,2},{a.t1,2},{b.tri,1}});
   // Two distinct left tracks; if source triple is cap and sink triple cup,
   // either actual cross order gives convex7; rank-domain bounds static.
   for(auto a:p2[0][s])for(auto b:p2[2][v]){
    if(a.start==b.start)continue;
    int p=ty[a.start],q=ty[b.start],j=ty[a.mid],k=ty[b.mid];
    if(Chi[p][q]<=Clo[q][k]&&Uhi[q][p]<=Ulo[p][j])forbid({{a.tri,2},{b.tri,1}});
   }
  }
 }
 bool propagate(){
  bool changed=true;while(changed){changed=false;
   for(auto &t:H){
    int a=E[t.e].dom,b=E[t.f].dom,aa=0,bb=0,dd=0;
    for(int x=0;x<9;x++)if(a>>x&1)for(int y=0;y<9;y++)if(b>>y&1){
     int d=(x/3>y/3?1:0)|(x%3>y%3?2:0);d&=t.dir;
     if(d){aa|=1<<x;bb|=1<<y;dd|=d;}
    }
    if(!aa||!bb||!dd)return false;
    if(a!=aa){E[t.e].dom=aa;changed=true;}if(b!=bb){E[t.f].dom=bb;changed=true;}if(t.dir!=dd){t.dir=dd;changed=true;}
   }
   for(auto&f:F){
    bool sat=false;int unk=0,last=-1,sign=0;
    for(auto [i,d]:f){if(!(H[i].dir&d)){sat=true;break;}if(H[i].dir!=d){unk++;last=i;sign=d;}}
    if(sat)continue;if(!unk)return false;
    if(unk==1){H[last].dir&=~sign;assert(H[last].dir);changed=true;}
   }
  }return true;
 }
};

struct Forced {
 unsigned char C[3][32][32][4]{},U[3][32][32][4]{},capProxy[32][20][4]{},cupProxy[32][20][4]{};
 Model&m;R r;bool ok=true;
 Forced(Model& m0,R r0):m(m0),r(r0){
  for(int g=0;g<3;g++){
   for(int p:m.P[g])for(int q:m.P[g])if(m.nested(p,q)){
    int e=m.ei.at({p,q});rec(g,p,q,1,e,e,true);rec(g,p,q,1,e,e,false);
   }
   for(int q:m.P[g]){
    for(auto z:m.p2[g][q]){
     auto&h=m.H[z.tri];
     if(h.dir==2)rec(g,z.start,z.end,2,h.e,h.f,true);
     if(h.dir==1)rec(g,z.start,z.end,2,h.e,h.f,false);
    }
    for(auto z:m.p3[g][q]){
     auto&h=m.H[z.t0];auto&k=m.H[z.t1];
     if(h.dir==2&&k.dir==2)rec(g,z.start,z.end,3,h.e,k.f,true);
     if(h.dir==1&&k.dir==1)rec(g,z.start,z.end,3,h.e,k.f,false);
    }
   }
  }
 }
 void rec(int g,int p,int q,int L,int fe,int le,bool cap){
  // Opposite coordinate is the one that forces the turn/bridging
  // inequalities; active rank must drop along the real length-L path.
  int fm=4,tm=0;for(int z=0;z<9;z++){
   int active=cap?z%3+1:z/3+1,other=cap?z/3+1:z%3+1;
   if((m.E[fe].dom>>z&1)&&active>=L)fm=min(fm,other);
   if((m.E[le].dom>>z&1)&&active<=4-L)tm=max(tm,other);
  }
  if(fm==4||!tm){ok=false;return;}
  auto &A=cap?C:U;auto &P=cap?capProxy:cupProxy;
  for(int k=1;k<=fm;k++){
   A[g][p][q][k]=max<int>(A[g][p][q][k],L);
   if((cap&&g==0)||(!cap&&g==2)||(g==1&&m.iso[m.ty[p]]==p)){
    int qtype=m.ty[q];
    for(int t:D)if(r.M>>t&1){
     if(qtype==t){
      // Equal type distinct actual source/sink forces C. Direct M
      // endpoint in the M pool is not used as a proxy.
      if(g!=1&&m.iso[qtype]!=q)P[p][t][k]=max<int>(P[p][t][k],L);
     }else if(proper[qtype][t]&&tm<=(cap?Ulo[qtype][t]:Clo[qtype][t]))
      P[p][t][k]=max<int>(P[p][t][k],L);
    }
   }
  }
 }
 bool survives(){
  if(!ok)return false;
  int SA=r.A&~r.Z,VB=r.B&~r.Z;bool f2[20][20]={},f3[20][20]={},badS[20][20]={},badV[20][20]={};
  auto shared=[&](int i){return m.iso[m.ty[i]]==i;};
  for(int p:m.P[0])for(int q:m.P[2]){
   bool same=p==q;int x=same?1:max(1,Uhi[m.ty[q]][m.ty[p]]),y=same?1:max(1,Chi[m.ty[p]][m.ty[q]]);
   int add=same?0:1; // one prefix edge when starts distinct
   for(int s:S)if(SA>>s&1){
    int l=C[0][p][m.label[0][s]][x];if(!l)continue;
    for(int v:V)if(VB>>v&1){
     int rr=U[2][q][m.label[2][v]][y];if(!rr)continue;
     if(l+rr+1+add>=7)f2[s][v]=true;
     if(l+rr+2+add>=7)f3[s][v]=true;
    }
   }
   for(int t:D)if(r.M>>t&1){
    int l=capProxy[p][t][x],rr=cupProxy[q][t][y];
    if(l&&rr&&l+rr+2+add>=7)return false;
    if(rr)for(int s:S)if(SA>>s&1){int ll=C[0][p][m.label[0][s]][x];if(ll&&ll+rr+2+add>=7)badS[t][s]=true;}
    if(l)for(int v:V)if(VB>>v&1){int rrr=U[2][q][m.label[2][v]][y];if(rrr&&l+rrr+2+add>=7)badV[t][v]=true;}
   }
  }
  // Direct source->middle and middle->sink using shared actual start
  // and a forced path in the B-only middle pool.
  for(int p:m.P[0])if(shared(p))for(int t:D)if(r.M>>t&1){
   int c=C[1][p][m.label[1][t]][1],u=U[1][p][m.label[1][t]][1];
   for(int s:S)if((SA>>s&1)&&u&&C[0][p][m.label[0][s]][1]&&u+C[0][p][m.label[0][s]][1]+1>=7)badS[t][s]=true;
   for(int v:V)if((VB>>v&1)&&c&&U[2][p][m.label[2][v]][1]&&c+U[2][p][m.label[2][v]][1]+1>=7)badV[t][v]=true;
  }
  for(int t:D)if((SA&VB)>>t&1)if(f2[t][t])return false;
  for(int t:D)if(SA>>t&1){bool p=false;for(int v:V)if((VB>>v&1)&&!f2[t][v])p=true;if(!p)return false;}
  for(int t:D)if(VB>>t&1){bool p=false;for(int s:S)if((SA>>s&1)&&!f2[s][t])p=true;if(!p)return false;}
  for(int t:D)if(r.M>>t&1){
   bool p=false;
   for(int s:S)if((SA>>s&1)&&(!(SA>>t&1)||s==t)&&!badS[t][s])
    for(int v:V)if((VB>>v&1)&&(!(VB>>t&1)||v==t)&&!badV[t][v]&&!f3[s][v]&&!f2[s][v])p=true;
   if(!p)return false;
  }
  return true;
 }
};
int main(){
 int n=0;for(int m=0;m<512;m++){bool ok=true;for(int u=0;u<3;u++)for(int c=0;c<3;c++)if((m>>(u*3+c)&1)&&((m&rect(u+1,c+1))!=rect(u+1,c+1)))ok=false;if(ok)T[n++]=m;}assert(n==20);
 for(int i=0;i<20;i++){bool a=!(T[i]&~rect(3,2)),b=!(T[i]&~rect(2,3));if(a)S.push_back(i);if(b)V.push_back(i);if(a&&b){D.push_back(i);SM|=1<<i;}if(!a&&!b){W.push_back(i);OW|=1<<i;}
  for(int j=0;j<20;j++){proper[i][j]=(T[i]!=T[j]&&!(T[j]&~T[i]));int z=T[i]&~T[j];Ulo[i][j]=Clo[i][j]=4;Uhi[i][j]=Chi[i][j]=0;for(int k=0;k<9;k++)if(z>>k&1){Ulo[i][j]=min(Ulo[i][j],k/3+1);Uhi[i][j]=max(Uhi[i][j],k/3+1);Clo[i][j]=min(Clo[i][j],k%3+1);Chi[i][j]=max(Chi[i][j],k%3+1);}}
 }
 string tag;long long all=0,res=0,edges=0,trips=0,clauses=0;
 while(cin>>tag){if(tag!="case"){string z;getline(cin,z);continue;}R r;cin>>r.A>>r.B>>r.Z>>r.M>>r.O;Model m(r);all++;edges+=m.E.size();trips+=m.H.size();clauses+=m.F.size();if(m.propagate()&&Forced(m,r).survives()){res++;cout<<"case "<<r.A<<" "<<r.B<<" "<<r.Z<<" "<<r.M<<" "<<r.O<<"\n";}}
 cout<<"RANK PROP ENDPOINT "<<all<<" residual "<<res<<" edges "<<edges<<" triples "<<trips<<" forbidden "<<clauses<<"\n";
}
