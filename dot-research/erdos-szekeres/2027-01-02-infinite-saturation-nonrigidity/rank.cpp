#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){ifstream f(argv[1]);int n,m;string S;f>>n>>m>>S;assert(n==70&&m==4806&&S.size()==n*(n-1)*(n-2)/6);vector<int8_t> G(n*n*n);
auto at=[&](int i,int j,int k)->int8_t&{return G[(i*n+j)*n+k];};int z=0;
for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)for(int k=j+1;k<n;k++){int s=S[z++]=='1'?1:-1;at(i,j,k)=at(j,k,i)=at(k,i,j)=s;at(i,k,j)=at(k,j,i)=at(j,i,k)=-s;}
map<pair<int,int>,int> stats;int minmax=INT_MAX,good=0;cout<<"[";for(int l=0;l<m;l++){vector<int> O(n);for(int&i:O)f>>i;assert(set<int>(O.begin(),O.end()).size()==n);
 auto rank=[&](int s){vector<int> D(n*n);int best=0;for(int j=1;j<n;j++)for(int i=0;i<j;i++){int u=1;for(int k=0;k<i;k++)if(at(O[k],O[i],O[j])==s)u=max(u,D[k*n+i]+1);D[i*n+j]=u;best=max(best,u);}return best;};int a=rank(1),b=rank(-1);stats[{a,b}]++;if(max(a,b)<=4)good++;minmax=min(minmax,max(a,b));if(l)cout<<",";cout<<"["<<a<<","<<b<<"]";}
cout<<"]";assert(good==0&&minmax==5);cerr<<"PASS "<<m<<" good "<<good<<" minmax "<<minmax<<"\n";for(auto [x,c]:stats)cerr<<x.first<<" "<<x.second<<" "<<c<<"\n";}
