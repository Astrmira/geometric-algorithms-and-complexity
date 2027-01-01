#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <vector>
using namespace std;
int T[20],Ulo[20][20],Uhi[20][20],Clo[20][20],Chi[20][20],proper[20][20];vector<int>S,V,D,W;int RS,RV,SM,OW;
int rect(int a,int b){int m=0;for(int u=0;u<a;u++)for(int c=0;c<b;c++)m|=1<<(u*3+c);return m;}
int pc(int x){return __builtin_popcount((unsigned)x);}
struct Bank{int mask;int first[20][20]={};int reach[20][20]={};int tail[20][20][4]={};};
map<int,Bank>BC,BU;
const Bank& make(int mask,bool cap){
 auto&cache=cap?BC:BU;auto it=cache.find(mask);if(it!=cache.end())return it->second;
 Bank&r=cache[mask];r.mask=mask;for(auto &a:r.tail)for(auto &b:a)fill(b,b+4,4);vector<int>P;for(int j=0;j<20;j++)if(mask>>j&1)P.push_back(j);
 auto &lo=cap?Ulo:Clo;auto &hi=cap?Uhi:Chi;
 for(int d:P)for(int p:P)if(proper[p][d]){
  int z=1;r.tail[p][d][1]=hi[p][d];
  for(int j:P)if(proper[p][j]&&proper[j][d]&&hi[p][j]<=lo[j][d]){r.first[d][p]=max(r.first[d][p],lo[p][j]);r.tail[p][d][2]=min(r.tail[p][d][2],hi[j][d]);z=2;}
  for(int j:P)if(proper[p][j]&&proper[j][d])for(int k:P)if(proper[j][k]&&proper[k][d]&&hi[p][j]<=lo[j][k]&&hi[j][k]<=lo[k][d]){z=3;r.tail[p][d][3]=min(r.tail[p][d][3],hi[k][d]);}
  r.reach[p][d]=z;
 }return r;
}
struct R{int A,B,Z,M,O;};
vector<R>res;long long total=0,why[4]={};int d0=2;

bool survive(R r){
 int A=r.A,B=r.B,Z=r.Z,O=r.O,M=r.M,SA=A&~Z,VB=B&~Z;
 auto &a=make(A|O,true);auto &b=make(B|O,false);auto &mc=make(M|Z|O,true);auto &mu=make(M|Z|O,false);
 for(int t:D)if(M>>t&1){
  // Both endpoint relations may be undetermined. Source/isolated q
  // extends upper cap to m by B or C; sink/isolated q extends lower
  // cup by B, or upper cap by one more C: same vertex count.
  for(int w:W)if(O>>w&1){
   int L=0,R=0;
   for(int q=0;q<20;q++)if((A|O)>>q&1){
    if(q==t&&(SA>>t&1))L=max(L,a.reach[w][q]);
    if(proper[q][t])for(int l=1;l<=3;l++)if(a.tail[w][q][l]<=Ulo[q][t])L=max(L,l);
   }
   for(int q=0;q<20;q++)if((B|O)>>q&1){
    if(q==t&&(VB>>t&1))R=max(R,b.reach[w][q]);
    if(proper[q][t])for(int l=1;l<=3;l++)if(b.tail[w][q][l]<=Clo[q][t])R=max(R,l);
   }
   for(int q:D)if((M>>q&1)&&proper[q][t])for(int l=1;l<=3;l++){
    if(mc.tail[w][q][l]<=Ulo[q][t])L=max(L,l);
    if(mu.tail[w][q][l]<=Clo[q][t])R=max(R,l);
   }
   if(L&&R&&L+R+2>=7)return false;
  }
  bool F4S[20]={},F4V[20]={};
  for(int w:W)if(O>>w&1){
   for(int s:S)if(SA>>s&1){
    int L=a.reach[w][s];if(!L)continue;
    for(int q=0;q<20&&!F4S[s];q++)if(((B|O)>>q&1)&&proper[q][t])
     for(int R=1;R<=3;R++)if(L+R+2>=7&&b.tail[w][q][R]<=Clo[q][t])F4S[s]=true;
    for(int q:D)if((M>>q&1)&&proper[q][t])for(int R=1;R<=3;R++)
     if(L+R+2>=7&&mu.tail[w][q][R]<=Clo[q][t])F4S[s]=true;
   }
   for(int v:V)if(VB>>v&1){
    int L=b.reach[w][v];if(!L)continue;
    for(int q=0;q<20&&!F4V[v];q++)if(((A|O)>>q&1)&&proper[q][t])
     for(int R=1;R<=3;R++)if(L+R+2>=7&&a.tail[w][q][R]<=Ulo[q][t])F4V[v]=true;
    for(int q:D)if((M>>q&1)&&proper[q][t])for(int R=1;R<=3;R++)
     if(L+R+2>=7&&mc.tail[w][q][R]<=Ulo[q][t])F4V[v]=true;
   }
  }
  bool ok=false;
  for(int s:S)if((SA>>s&1)&&(!(SA>>t&1)||s==t)&&!F4S[s])
   for(int v:V)if((VB>>v&1)&&(!(VB>>t&1)||v==t)&&!F4V[v])ok=true;
  if(!ok)return false;
 }
 return true;
}
int main(int argc,char**argv){
 if(argc>1)d0=atoi(argv[1]);assert(d0>=1&&d0<=4);
 int n=0;for(int m=0;m<512;m++){bool ok=true;for(int u=0;u<3;u++)for(int c=0;c<3;c++)if((m>>(u*3+c)&1)&&((m&rect(u+1,c+1))!=rect(u+1,c+1)))ok=false;if(ok)T[n++]=m;}assert(n==20);
 for(int i=0;i<20;i++){
  bool a=!(T[i]&~rect(3,2)),b=!(T[i]&~rect(2,3));if(a){S.push_back(i);RS|=1<<i;}if(b){V.push_back(i);RV|=1<<i;}if(a&&b){D.push_back(i);SM|=1<<i;}if(!a&&!b){W.push_back(i);OW|=1<<i;}
  for(int j=0;j<20;j++){proper[i][j]=(T[i]!=T[j]&&!(T[j]&~T[i]));int z=T[i]&~T[j];Ulo[i][j]=Clo[i][j]=4;Uhi[i][j]=Chi[i][j]=0;
   for(int t=0;t<9;t++)if(z>>t&1){Ulo[i][j]=min(Ulo[i][j],t/3+1);Uhi[i][j]=max(Uhi[i][j],t/3+1);Clo[i][j]=min(Clo[i][j],t%3+1);Chi[i][j]=max(Chi[i][j],t%3+1);}
  }
 }

 assert(S.size()==10&&V.size()==10&&D.size()==6&&W.size()==6);
 string tag;long long all=0,res=0;
 while(cin>>tag){if(tag!="case"){string z;getline(cin,z);continue;}R r;cin>>r.A>>r.B>>r.Z>>r.M>>r.O;all++;if(survive(r)){res++;cout<<"case "<<r.A<<" "<<r.B<<" "<<r.Z<<" "<<r.M<<" "<<r.O<<"\n";}}
 cout<<"ENDPOINT DICHOTOMY "<<all<<" residual "<<res<<" caches "<<BC.size()<<" "<<BU.size()<<"\n";
}
