#include <algorithm>
#include <array>
#include <cassert>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <random>
#include <set>
#include <vector>
using namespace std;struct P{double x,y;};
vector<P> construct(int a,int b){if(!a||!b)return {{0,0}};auto L=construct(a-1,b),R=construct(a,b-1);double maxs=1;for(auto Q:{L,R})for(int i=1;i<(int)Q.size();i++)maxs=max(maxs,(Q[i].y-Q[i-1].y)/(Q[i].x-Q[i-1].x));double dx=L.back().x-R.front().x+1,span=R.back().x+dx-L.front().x,dy=L.back().y-R.front().y+maxs*span+1;for(auto p:R)L.push_back({p.x+dx,p.y+dy});return L;}
int a,b,n;int rect(int u,int c){int m=0;for(int i=0;i<u;i++)for(int j=0;j<c;j++)m|=1<<(i*b+j);return m;}
int det(P a,P b,P c){double x=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);if(fabs(x)<1e-11)return 0;return x>0?1:-1;}
struct Bank {int O[32]={},I[32]={};};
bool make(const vector<P>&P,int skip,Bank&B){int S[32],N=0;for(int i=0;i<n;i++)if(i!=skip)S[N++]=i;int sg[32][32][32]={};for(int i=0;i<N;i++)for(int j=i+1;j<N;j++)for(int k=j+1;k<N;k++){int s=det(P[S[i]],P[S[j]],P[S[k]]);if(!s)return false;sg[i][j][k]=s;}int U[32][32]={},C[32][32]={};for(int j=N-1;j>=0;j--)for(int i=0;i<j;i++){int u=1,c=1;for(int k=j+1;k<N;k++)if(sg[i][j][k]>0)u=max(u,1+U[j][k]);else c=max(c,1+C[j][k]);if(u>a||c>b)return false;U[i][j]=u;C[i][j]=c;B.O[S[i]]|=rect(u,c);}for(int i=0;i<N;i++)for(int j=i+1;j<N;j++){int u=1,c=1;for(int k=0;k<i;k++)if(sg[k][i][j]>0)u=max(u,1+U[k][i]);else c=max(c,1+C[k][i]);if(u>a||c>b)return false;U[i][j]=u;C[i][j]=c;B.I[S[j]]|=rect(u,c);}return true;}
void norm(vector<P>&P){double x0=P.front().x,x1=P.back().x,y0=P.front().y,y1=P.back().y;for(auto &p:P){p.x=(p.x-x0)/(x1-x0);p.y=(p.y-y0)/(y1-y0);}}
int main(int ac,char**av){assert(ac==4);a=atoi(av[1]);b=atoi(av[2]);int steps=atoi(av[3]);auto P=construct(a,b);n=P.size();assert(n<=32&&a*b<=24);norm(P);mt19937_64 g(202701020206ULL+a*100+b);int best=0,accepted=0;set<uint64_t> seen;for(int t=0;t<steps;t++){int p=g()%n,axis=g()%2;double lo=(p?axis?P[p-1].y:P[p-1].x:-1),hi=(p+1<n?axis?P[p+1].y:P[p+1].x:2);vector<double>Z={lo,hi};for(int i=0;i<n;i++)if(i!=p)for(int j=i+1;j<n;j++)if(j!=p){double v=axis?P[i].y+(P[j].y-P[i].y)*(P[p].x-P[i].x)/(P[j].x-P[i].x):P[i].x+(P[j].x-P[i].x)*(P[p].y-P[i].y)/(P[j].y-P[i].y);if(lo<v&&v<hi)Z.push_back(v);}sort(Z.begin(),Z.end());vector<double>v;for(int i=0;i+1<(int)Z.size();i++)if(Z[i+1]-Z[i]>1e-9)v.push_back((Z[i]+Z[i+1])/2);shuffle(v.begin(),v.end(),g);for(double z:v){auto Q=P;if(axis)Q[p].y=z;else Q[p].x=z;Bank B;if(!make(Q,-1,B))continue;P=Q;norm(P);accepted++;break;}
 Bank B;if(!make(P,-1,B)){P=construct(a,b);norm(P);continue;}uint64_t h=0;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)for(int k=j+1;k<n;k++)h=h*0x9e3779b185ebca87ULL+(det(P[i],P[j],P[k])>0?2:1);if(!seen.insert(h).second)continue;
 for(int q=0;q<n;q++){Bank C;assert(make(P,q,C));int loss=0;for(int i=0;i<n;i++)if(i!=q){assert(!(C.O[i]&~B.O[i])&&!(C.I[i]&~B.I[i]));loss+=__builtin_popcount(B.O[i]^C.O[i])+__builtin_popcount(B.I[i]^C.I[i]);}assert(loss<=a*b);if(loss>best){best=loss;cout<<"BEST "<<t<<" "<<best<<" deleted "<<q<<" distinct "<<seen.size()<<"\n";cout.precision(17);for(auto p:P)cout<<p.x<<" "<<p.y<<"\n";cout.flush();}if(loss>max(a,b)){cout<<"REFUTE max "<<max(a,b)<<"\n";return 0;}}
 }cout<<"DONE "<<a<<" "<<b<<" steps "<<steps<<" accepted "<<accepted<<" distinct "<<seen.size()<<" best "<<best<<"\n";
}
