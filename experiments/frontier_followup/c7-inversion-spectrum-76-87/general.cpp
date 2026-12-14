#include <iostream>
#include <cassert>
#include <cstdint>
using namespace std;
using I=int64_t;
constexpr I p=2147483647;
I X[135][4];
int main(){
 for(auto &v:X){
  for(int j=0;j<3;j++){
   I a;cin>>a;assert(cin);v[j]=(a%p+p)%p;v[3]=(v[3]+v[j]*v[j])%p;
  }
 }
 I count=0,query=0;
 for(int i=0;i<135;i++)for(int j=i+1;j<135;j++)assert((X[i][0]*X[j][1]-X[i][1]*X[j][0])%p!=0);
 for(int a=0;a<135;a++){
  I Y[135][4];
  for(int b=a+1;b<135;b++)for(int j=0;j<4;j++)Y[b][j]=(X[b][j]+p-X[a][j])%p;
  for(int b=a+1;b<135;b++)for(int c=b+1;c<135;c++)for(int d=c+1;d<135;d++){
   I co[4];
   for(int i=0;i<4;i++){
    I t=0;
    for(int j=0;j<3;j++){
     int k=(i+j+1)%4,l=(i+(j+1)%3+1)%4,m=(i+(j+2)%3+1)%4;
     t=(t+Y[b][k]*((Y[c][l]*Y[d][m]-Y[c][m]*Y[d][l])%p))%p;
    }
    co[i]=(i&1)?-t:t;
   }
   for(int e=d+1;e<135;e++){
    I v=0;
    for(int j=0;j<4;j++)v+=(co[j]*Y[e][j])%p;
    if(v%p==0){
     cout<<a<<" "<<b<<" "<<c<<" "<<d<<" "<<e<<"\n";query++;assert(query<1000);
    }
    count++;
   }
  }
 }
 assert(count==346700277&&query==0);cout<<"tested "<<count<<", fallback "<<query<<endl;
}
