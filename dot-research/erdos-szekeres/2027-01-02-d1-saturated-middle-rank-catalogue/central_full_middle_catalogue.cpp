#include <algorithm>
#include <array>
#include <cassert>
#include <iostream>
#include <vector>
using namespace std;
int main(){
 int I[6][6][6],id=0;vector<array<int,3>>tr;for(int i=0;i<6;i++)for(int j=i+1;j<6;j++)for(int k=j+1;k<6;k++){I[i][j][k]=id++;tr.push_back({i,j,k});}assert(id==20);
 // 2x2 masks bits (u-1)*2+c-1. Types full,L, two incomparable
 // dominoes, singleton,empty. Nested positive edges fix all but domino order.
 for(array<int,6>T: {array<int,6>{15,7,5,3,1,0},array<int,6>{15,7,3,5,1,0}}){
  long long count=0;int all=0xfffff,any=0;
  for(int m=0;m<(1<<20);m++){
   int U[6][6]={},C[6][6]={},O[6]={};bool ok=true;
   for(int j=5;j>=0&&ok;j--)for(int i=0;i<j&&ok;i++){
    int u=1,c=1;for(int k=j+1;k<6;k++){if(m>>I[i][j][k]&1)u=max(u,1+U[j][k]);else c=max(c,1+C[j][k]);}
    if(u>2||c>2){ok=false;break;}U[i][j]=u;C[i][j]=c;for(int x=0;x<u;x++)for(int y=0;y<c;y++)O[i]|=1<<(x*2+y);
    if(O[i]&~T[i]){ok=false;break;}
   }
   if(!ok||!equal(O,O+6,T.begin()))continue;
   count++;all&=m;any|=m;cout<<"case ";for(int x:T)cout<<x<<" ";cout<<m<<"\n";
  }
  cout<<"TYPE ";for(int x:T)cout<<x<<" ";cout<<" count "<<count<<" forcedPositive "<<all<<" forcedNegative "<<((1<<20)-1-any)<<"\n";
 }
}
