#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <tuple>
#include <vector>
#include <map>
#include <set>
#include <deque>
using namespace std;
using U=uint64_t;
constexpr int N=54;
int pid[N][N],tid[N][N][N];
vector<array<int,4>> W;
vector<array<pair<int,int>,9>> P;
struct O{int x,y,i,j,a,b,xlo,xhi,ylo,yhi;};
struct Pair{int x,y;vector<O>A;};
vector<Pair> pairs;
struct Tri{int x,y,z,e,f,g,na,nb,nc;array<vector<U>,2>M;};
vector<Tri>T;
int parity(int x,int y,int z){return ((x>y)+(x>z)+(y>z))%2?-1:1;}
int mask(const O&o,int x,int y){int m=((1<<(o.b+1))-1)^((1<<(o.a+1))-1);return o.x==x?m:m^63;}
bool early(const O&e,const O&f,int p,int sx){
 int x=e.x==p?e.y:e.x,y=f.x==p?f.y:f.x;
 int sign=sx*parity(p,x,y)*( (e.y==p)!=(f.y==p)?-1:1);
 const O *a=&e,*b=&f;if(sign<0)swap(a,b);
 if(a->a>b->a||a->b>b->b)return false;
 int low=a->x==p?a->xlo:a->ylo,hi=b->x==p?b->xhi:b->yhi;
 return low<=hi;
}
int span(int m){
 for(int k=1;k<=5;k++)for(int i=0;i<6;i++){int w=0;for(int j=0;j<k;j++)w|=1<<((i+j)%6);if(!(m&~w))return k;}
 return 6;
}
bool path(const O&e,const O&f,int p,int sx){
 int x=e.x==p?e.y:e.x,y=f.x==p?f.y:f.x;
 if(e.y==p&&f.x==p){
  if(sx*parity(x,p,y)>0){if(e.i>=f.i)return false;}
  else if(e.j<=f.j)return false;
 }
 if(f.y==p&&e.x==p){
  if(sx*parity(y,p,x)>0){if(f.i>=e.i)return false;}
  else if(f.j<=e.j)return false;
 }
 // Both possible geometric path traversals; χ positive path requires proper arc >=3.
 if(sx*parity(x,p,y)>0){
  if(span(mask(e,x,p)|mask(f,p,y))<=2)return false;
 }else{
  if(span(mask(f,y,p)|mask(e,p,x))<=2)return false;
 }
 return true;
}
bool valid(const O&e,const O&f,const O&g,int x,int y,int z,int sx){
 // e xy, f xz, g yz. True forward order must transitive.
 int a=e.x==x,b=f.x==x,c=g.x==y;
 if(a==c&&a!=b)return false;
 // local actual event comparisons at all common endpoints
 if(!early(e,f,x,sx)||!early(e,g,y,sx)||!early(f,g,z,sx))return false;
 if(!path(e,f,x,sx)||!path(e,g,y,sx)||!path(f,g,z,sx))return false;
 // Each hull vertex sees a strict total radial order of the three points.
 int m=mask(e,x,y),n=mask(f,x,z),q=mask(g,y,z);
 if(((m&q&~n)|(~m&~q&n))&63)return false;
 return true;
}
void init(){
 for(int i=0;i<=4;i++)for(int j=i;j<=4;j++)for(int k=j;k<=4;k++)for(int l=k;l<=4;l++){
  array<int,4>w{i,j,k,l};bool ok=true;for(int t=0;t<4;t++)if(3+w[t]-t-1<1||3+w[t]-t>5)ok=false;
  if(!ok)continue;W.push_back(w);
  array<pair<int,int>,9>p;int x=0,y=3,s=0;p[s++]={x,y};
  for(int u:w){while(y<3+u)p[s++]={x,++y};p[s++]={++x,y};}
  while(y<7)p[s++]={x,++y};assert(s==9);P.push_back(p);
 }
 assert(W.size()==N);
 for(int x=0;x<N;x++)for(int y=x+1;y<N;y++){
  Pair A{x,y,{}};
  for(auto [u,v]:{pair<int,int>{x,y},{y,x}})
   for(int i=1;i<=4;i++)for(int j=W[v][i-1]+1;j<=W[u][i-1];j++)
    for(int a=0;a<3;a++)for(int b=3;b<6;b++){
     if(b-a<2||b-a>4)continue;
     int l=9,h=-1,m=9,n=-1;
     for(int t=0;t<9;t++){auto [X,Y]=P[u][t];if(X==i-1&&a<=X&&j+3<=Y&&Y<6+a){l=min(l,t);h=max(h,t);}
       tie(X,Y)=P[v][t];if(i<=X&&X<b&&Y==j+2&&b<=Y){m=min(m,t);n=max(n,t);}}
     if(h>=0&&n>=0)A.A.push_back({u,v,i,j,a,b,l,h,m,n});
    }
  assert(!A.A.empty()&&A.A.size()<64);
  pid[x][y]=pid[y][x]=pairs.size();pairs.push_back(move(A));
 }
 long long combos=0,good=0,zero=0;
 for(int x=0;x<N;x++)for(int y=x+1;y<N;y++)for(int z=y+1;z<N;z++){
  Tri t{x,y,z,pid[x][y],pid[x][z],pid[y][z],0,0,0,{}};
  auto &A=pairs[t.e].A,&B=pairs[t.f].A,&C=pairs[t.g].A;
  t.na=A.size();t.nb=B.size();t.nc=C.size();
  int c=0;for(int s=0;s<2;s++){
   auto &M=t.M[s];M.resize(t.na*t.nb);
   for(int i=0;i<t.na;i++)for(int j=0;j<t.nb;j++)for(int k=0;k<t.nc;k++){
    combos++;if(valid(A[i],B[j],C[k],x,y,z,s?1:-1)){M[i*t.nb+j]|=U(1)<<k;good++;c++;}
   }
  }
  if(!c)zero++;
  for(auto a:{x,y,z})for(auto b:{x,y,z})for(auto c:{x,y,z})if(a!=b&&a!=c&&b!=c)tid[a][b][c]=T.size();
  T.push_back(move(t));
 }
 cerr<<"pairs "<<pairs.size()<<" triples "<<T.size()<<" combos "<<combos<<" valid "<<good<<" zero "<<zero<<"\n";
}
vector<U>D;vector<unsigned char>C;vector<int>ids,Q4;
vector<vector<int>>inc;
int work=0;
int bit(U &u){int k=__builtin_ctzll(u);u&=u-1;return k;}
bool prop(int k,deque<int>&q,vector<bool>&inq){
 auto&t=T[k];U a=D[t.e],b=D[t.f],c=D[t.g],aa=0,bb=0,cc=0;int ss=0;
 for(int s=0;s<2;s++)if(C[k]&(1<<s)){
  auto&M=t.M[s];U ma=0,mb=0,mc=0;
  U A=a;while(A){int i=bit(A);U B=b;while(B){int j=bit(B);U m=M[i*t.nb+j]&c;if(m){ma|=U(1)<<i;mb|=U(1)<<j;mc|=m;}}}
  if(mc){aa|=ma;bb|=mb;cc|=mc;ss|=1<<s;}
 }
 if(!ss)return false;
 C[k]=ss;
 int es[]={t.e,t.f,t.g};U ds[]={aa,bb,cc};
 for(int i=0;i<3;i++)if(D[es[i]]!=ds[i]){
  D[es[i]]=ds[i];for(int x:inc[es[i]])if(!inq[x]){q.push_back(x);inq[x]=true;}
 }
 return true;
}
int turn(int x,int y,int z){int k=tid[x][y][z];return C[k]==3?0:(C[k]==2?1:-1)*parity(x,y,z);}
int dir[N][N],side[N][N];
int mwork;
bool forced(U occ){
 vector<int>A;while(occ)A.push_back(bit(occ));int n=A.size();mwork=0;
 for(int x:A)for(int y:A)if(x!=y){
  int p=pid[x][y];U d=D[p];int dr=0,m=0;
  while(d){auto&o=pairs[p].A[bit(d)];dr|=o.x==x?1:2;m|=mask(o,x,y);}
  assert(dr);dir[x][y]=dr;side[x][y]=m;
 }
 // Any forced left-turn walk with all right-side vertices in proper arc.
 for(int g=2;g<=5;g++)for(int a=0;a<6;a++){
  int mask=0;for(int j=0;j<g;j++)mask|=1<<((a+j)%6);
  bool L[N][N]={};bool ok=false;
  for(int x:A)for(int y:A)if(x!=y&&!(side[x][y]&~mask))L[x][y]=true,ok=true;
  for(int h=2;h<=g&&ok;h++){
   bool R[N][N]={};ok=false;
   for(int x:A)for(int y:A)if(L[x][y])for(int z:A)if(x!=z&&z!=y&&!(side[y][z]&~mask)&&turn(x,y,z)>0)R[y][z]=true,ok=true;
   copy(&R[0][0],&R[0][0]+N*N,&L[0][0]);
  }
  if(ok){mwork=1;return false;}
 }
 // Forced same-end opposite chains; forced forward directions never cycle in a true model.
 for(int p:A){
  int S[2][N]={};
  for(int c=0;c<2;c++){
   bool L[N][N]={};for(int y:A)if(y!=p&&dir[p][y]==1)L[p][y]=true,S[c][y]=1;
   for(int h=2;h<=4;h++){
    bool R[N][N]={};
    for(int x:A)for(int y:A)if(L[x][y])for(int z:A)if(z!=x&&z!=y&&dir[y][z]==1&&turn(x,y,z)==(c?-1:1))R[y][z]=true,S[c][z]=max(S[c][z],h);
    copy(&R[0][0],&R[0][0]+N*N,&L[0][0]);
   }
  }
  for(int y:A)if(y!=p&&S[0][y]+S[1][y]>6){mwork=2;return false;}
 }
 return true;
}

bool changed;
bool remove_side(int x,int y,int mask0){
 int p=pid[x][y];U old=D[p],d=old,nw=0;
 while(d){int k=bit(d);if(mask(pairs[p].A[k],x,y)&~mask0)nw|=U(1)<<k;}
 if(!nw)return false;
 if(nw!=old){D[p]=nw;changed=true;}
 return true;
}
bool remove_turn(int x,int y,int z,int sign){
 int k=tid[x][y][z],u=(sign*parity(x,y,z)>0?2:1),nw=C[k]&~u;
 if(!nw)return false;
 if(nw!=C[k])C[k]=nw,changed=true;
 return true;
}
bool remove_dir(int x,int y){
 int p=pid[x][y];U old=D[p],d=old,nw=0;
 while(d){int k=bit(d);if(pairs[p].A[k].x!=x)nw|=U(1)<<k;}
 if(!nw)return false;
 if(nw!=old){D[p]=nw;changed=true;}
 return true;
}
vector<int> occupied(U occ){vector<int>A;while(occ)A.push_back(bit(occ));return A;}
bool arc_unit(U occ){
 auto A=occupied(occ);
 for(int g=2;g<=5;g++)for(int a=0;a<6;a++){
  int G=0;for(int j=0;j<g;j++)G|=1<<((a+j)%6);
  int edge[N][N]={},F[N][N]={},B[N][N]={};
  for(int x:A)for(int y:A)if(x!=y){
   int p=pid[x][y];U d=D[p];bool yes=false,no=false;
   while(d){auto&o=pairs[p].A[bit(d)];if(mask(o,x,y)&~G)no=true;else yes=true;}
   edge[x][y]=yes?(no?2:1):0;
   if(edge[x][y]==1)F[x][y]=B[x][y]=1;
  }
  // exact longest forced paths ending and beginning with the indicated edge,
  // truncated to length g-1; a length g forced walk is impossible.
  for(int t=2;t<=g;t++){
   bool any=false;
   for(int x:A)for(int y:A)if(edge[x][y]==1)for(int z:A)if(z!=x&&z!=y&&edge[y][z]==1&&turn(x,y,z)>0){
    if(F[x][y]>=t-1&&F[y][z]<t)F[y][z]=t,any=true;
    if(B[y][z]>=t-1&&B[x][y]<t)B[x][y]=t,any=true;
   }
   if(!any)break;
   if(t==g){mwork=3;return false;}
  }
  // Single ambiguous edge, all other edges and turns forced.
  for(int x:A)for(int y:A)if(edge[x][y]==2){
   int f=0,b=0;
   for(int z:A)if(z!=x&&z!=y){
    if(turn(z,x,y)>0)f=max(f,F[z][x]);
    if(turn(x,y,z)>0)b=max(b,B[y][z]);
   }
   if(f+b+1>=g&&!remove_side(x,y,G)){mwork=4;return false;}
  }
  // Single ambiguous turn; both adjoining edges forced.
  for(int x:A)for(int y:A)if(edge[x][y]==1&&F[x][y])for(int z:A)
   if(z!=x&&z!=y&&edge[y][z]==1&&B[y][z]&&turn(x,y,z)==0&&F[x][y]+B[y][z]>=g)
     if(!remove_turn(x,y,z,1)){mwork=5;return false;}
 }
 return true;
}
struct Amb{int type=0,x=0,y=0,z=0,s=0;};
int enflags[2][N][N];
int dr[N][N];
bool chain_dfs(const vector<int>&A,int p,int x,int y,int d,int l,int m,Amb a,U seen){
 if(l==m){
  if(enflags[1-d][p][y]>=7-m){
    if(!a.type){mwork=6;return false;}
    if(a.type==1){if(!remove_dir(a.x,a.y)){mwork=7;return false;}}
    else if(!remove_turn(a.x,a.y,a.z,a.s)){mwork=8;return false;}
  }
  return true;
 }
 int sign=d?-1:1;
 for(int z:A)if(!(seen>>z&1)&&dr[y][z]!=2){
  int t=turn(x,y,z);if(t&&t!=sign)continue;
  int b=(dr[y][z]==3)+(t==0);
  if(b+a.type>0&& (b>1||(b&&a.type)))continue;
  Amb w=a;
  if(dr[y][z]==3) w={1,y,z,0,0};
  if(t==0)w={2,x,y,z,sign};
  if(!chain_dfs(A,p,y,z,d,l+1,m,w,seen|(U(1)<<z)))return false;
 }
 return true;
}
bool chain_unit(U occ){
 auto A=occupied(occ);for(int d=0;d<2;d++)for(int p:A)for(int y:A)enflags[d][p][y]=0;
 for(int x:A)for(int y:A)if(x!=y){
  int p=pid[x][y],a=0;U s=D[p];while(s)a|=pairs[p].A[bit(s)].x==x?1:2;
  dr[x][y]=a;
 }
 for(int d=0;d<2;d++)for(int p:A){
  bool L[N][N]={};for(int y:A)if(y!=p&&dr[p][y]==1)L[p][y]=true,enflags[d][p][y]=1;
  for(int l=2;l<=4;l++){
   bool R[N][N]={};for(int x:A)for(int y:A)if(L[x][y])for(int z:A)if(z!=x&&z!=y&&dr[y][z]==1&&turn(x,y,z)==(d?-1:1))R[y][z]=true,enflags[d][p][z]=max(enflags[d][p][z],l);
   for(int x:A)for(int y:A)L[x][y]=R[x][y];
  }
 }
 for(int d=0;d<2;d++)for(int p:A)for(int m=3;m<=4;m++){
  bool ok=false;for(int z:A)if(z!=p&&enflags[1-d][p][z]>=7-m)ok=true;
  if(!ok)continue;
  for(int y:A)if(y!=p&&dr[p][y]!=2){
   Amb a;if(dr[p][y]==3)a={1,p,y,0,0};
   if(!chain_dfs(A,p,p,y,d,1,m,a,(U(1)<<p)|(U(1)<<y)))return false;
  }
 }
 return true;
}

int cornerMask[N][9];vector<int>corners[N];
vector<vector<array<int,2>>> support;
void init_corners(){
 for(int p=0;p<N;p++){
  for(int s=1;s<8;s++){
   auto[x,y]=P[p][s];auto[a,b]=P[p][s-1];auto[c,d]=P[p][s+1];
   if(y>b&&c>x&&b-a>1){
    cornerMask[p][s]=1<<corners[p].size();corners[p].push_back(s);
   }
  }
 }
 support.resize(pairs.size());
 for(int i=0;i<(int)pairs.size();i++){
  auto&e=pairs[i];auto&S=support[i];S.resize(e.A.size());
  for(int k=0;k<(int)e.A.size();k++){
   auto&o=e.A[k];int x=o.x,y=o.y,m=0,n=0;
   for(int s:corners[x])if(o.xlo<=s&&s<=o.xhi&&P[x][s].second==o.j+3)m|=cornerMask[x][s];
   for(int s:corners[y])if(o.ylo<=s&&s<=o.yhi&&P[y][s].second==o.b)n|=cornerMask[y][s];
   if(x==e.x)S[k]={m,n};else S[k]={n,m};
  }
 }
 int hist[6]={};for(int p=0;p<N;p++)hist[corners[p].size()]++;
 cerr<<"mandatory canonical corners hist";for(int j=0;j<6;j++)cerr<<" "<<hist[j];cerr<<"\n";
}
bool canon_unit(U occ,U allowed){
 auto A=occupied(occ),B=occupied(allowed);
 for(int p:A)if(!corners[p].empty()){
  int M=corners[p].size(),F[N]={};
  for(int q:B)if(q!=p){
   int e=pid[p][q],t=p<q?0:1;U d=(occ>>q&1)?D[e]:(U(1)<<pairs[e].A.size())-1;
   while(d){int v=bit(d);F[q]|=support[e][v][t];}
  }
  for(int m=1;m<(1<<M);m++){
   U adj=0;for(int q:B)if(q!=p&&(F[q]&m))adj|=U(1)<<q;
   int k=__builtin_popcountll(adj),l=__builtin_popcount(m);
   if(k<l){mwork=11;return false;}
   if(k==l){
    while(adj){
     int q=bit(adj);if(!(occ>>q&1))continue;int e=pid[p][q],t=p<q?0:1;U d=D[e],nw=0;
     while(d){int v=bit(d);if(support[e][v][t]&m)nw|=U(1)<<v;}
     if(!nw){mwork=12;return false;}
     if(nw!=D[e])D[e]=nw,changed=true;
    }
   }
  }
 }
 return true;
}

struct Cause{int q,t,a,b,rev;};
bool causal_unit(U occ,U allowed){
 auto A=occupied(occ),B=occupied(allowed);
 for(int p:A){
  vector<Cause>X[5],Y[8];
  for(int q:B)if(q!=p){
   int e=pid[p][q];U d=(occ>>q&1)?D[e]:(U(1)<<pairs[e].A.size())-1;while(d){auto&o=pairs[e].A[bit(d)];
    bool src=o.x==p;int lo=src?o.xlo:o.ylo,hi=src?o.xhi:o.yhi;
    int rx=src?o.a:o.i,ry=src?o.j+3:o.b;
    for(int t=lo;t<=hi;t++)if(P[p][t].first==rx){X[rx].push_back({q,t,o.a,o.b,!src});break;}
    for(int t=lo;t<=hi;t++)if(P[p][t].second==ry){Y[ry].push_back({q,t,o.a,o.b,!src});break;}
   }
  }
  for(int q:A)if(q!=p){
   int e=pid[p][q];U d=D[e],nw=0;while(d){int k=bit(d);auto&o=pairs[e].A[k];
    bool src=o.x==p;int lo=src?o.xlo:o.ylo,hi=src?o.xhi:o.yhi;
    int rx=src?o.a:o.i,ry=src?o.j+3:o.b;
    auto have=[&](const vector<Cause>&V,int t){
     for(auto&r:V)if(r.q!=q&&r.t<=t&&r.a<=o.a&&r.b<=o.b){
      int sig=(occ>>r.q&1)?turn(p,r.q,q):0;
      int want=(r.rev!=int(!src))?-1:1;
      if(!sig||sig==want)return true;
     }
     return false;
    };
    for(int t=lo;t<=hi;t++){
     auto[x,y]=P[p][t];assert(x>=rx&&y>=ry);
     if((x==rx||have(X[x],t))&&(y==ry||have(Y[y],t))){nw|=U(1)<<k;break;}
    }
   }
   if(!nw){mwork=13;return false;}
   if(nw!=D[e])D[e]=nw,changed=true;
  }
 }
 return true;
}
bool check(U occ,U absent){
 assert(!(occ&absent));U allowed=((U(1)<<N)-1)^absent;
 D.assign(pairs.size(),0);C.assign(T.size(),0);inc.assign(pairs.size(),{});ids.clear();
 for(int i=0;i<(int)pairs.size();i++){auto&p=pairs[i];if((occ>>p.x&1)&&(occ>>p.y&1))D[i]=(U(1)<<p.A.size())-1;}
 deque<int>q;vector<bool>inq(T.size());
 for(int i=0;i<(int)T.size();i++){auto&t=T[i];if(D[t.e]&&D[t.f]&&D[t.g]){
  ids.push_back(i);C[i]=3;q.push_back(i);inq[i]=true;inc[t.e].push_back(i);inc[t.f].push_back(i);inc[t.g].push_back(i);
 }}
 work=0;
 for(int r=0;r<10000;r++){
  while(!q.empty()){int x=q.front();q.pop_front();inq[x]=false;work++;if(!prop(x,q,inq)){mwork=0;return false;}}
  changed=false;
  if(!canon_unit(occ,allowed))return false;
  if(!causal_unit(occ,allowed))return false;
  if(!arc_unit(occ))return false;
  if(!chain_unit(occ))return false;
  if(!changed)return true;
  for(int x:ids)q.push_back(x),inq[x]=true;
 }
 assert(false);return false;
}
int main(){init();init_corners();U occ,absent;while(cin>>occ>>absent){bool r=check(occ,absent);if(!r){
 // Conditional no-good: minimize required-present and required-absent labels,
 // leaving all other labels freely available. No monotonicity assumption about
 // canonical labels of a deleted substock is used.
 U P=occ,A=absent;
 for(int chunk=max(1,__builtin_popcountll(P)/2);chunk>=1;chunk/=2){
  auto L=occupied(P);for(int i=0;i<(int)L.size();i+=chunk){U m=0;for(int j=i;j<min(i+chunk,(int)L.size());j++)m|=U(1)<<L[j];U t=P&~m;if(t!=P&&!check(t,A))P=t;}
 }
 for(int chunk=max(1,__builtin_popcountll(A)/2);chunk>=1;chunk/=2){
  auto L=occupied(A);for(int i=0;i<(int)L.size();i+=chunk){U m=0;for(int j=i;j<min(i+chunk,(int)L.size());j++)m|=U(1)<<L[j];U t=A&~m;if(t!=A&&!check(P,t))A=t;}
 }
 // One more present sweep after broadening absent constraints.
 for(int p=0;p<N;p++)if(P>>p&1){U t=P^(U(1)<<p);if(!check(t,A))P=t;}
 assert(!check(P,A));
 cout<<"0 "<<P<<" "<<A<<" "<<__builtin_popcountll(P)<<" "<<__builtin_popcountll(A)<<" "<<work<<" "<<mwork<<endl;
 }else cout<<"1 "<<occ<<" "<<absent<<" "<<__builtin_popcountll(occ)<<" "<<__builtin_popcountll(absent)<<" "<<work<<" "<<mwork<<endl;
}}
