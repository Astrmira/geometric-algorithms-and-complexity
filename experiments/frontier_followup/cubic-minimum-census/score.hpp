#include <algorithm>
#include <array>
#include <bit>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <random>
#include <string>
#include <unordered_map>
#include <set>
#include <vector>
using U=uint32_t;
std::vector<U> adj;U full;int n;
std::vector<uint8_t> asmall;
std::unordered_map<U,uint8_t> aother;
int alpha(U H){
 if(!H)return 0;
 if(!asmall.empty()&&asmall[H])return asmall[H]-1;
 if(asmall.empty()){auto x=aother.find(H);if(x!=aother.end())return x->second;}
 U w=H;int max=-1,v=-1;
 while(w){int x=std::countr_zero(w);w&=w-1;
    int z=std::popcount(adj[x]&H);if(z>max){max=z;v=x;}}
 int r=max==0?std::popcount(H):std::max(alpha(H^(1u<<v)),1+alpha(H&~((1u<<v)|adj[v])));
 if(!asmall.empty())asmall[H]=r+1;else aother[H]=r;
 return r;
}
U ng(U I){U z=0;while(I){int i=std::countr_zero(I);z|=adj[i];I&=I-1;}return z;}
bool valid(int g){
 std::vector<int> c(n,-1);U bfs=1,w=1;c[0]=0;bool nb=false,tri=false;
 while(w){int i=std::countr_zero(w);w&=w-1;
   U e=adj[i];while(e){int j=std::countr_zero(e);e&=e-1;
     if(c[j]==c[i])nb=true;if((adj[j]&adj[i])!=0)tri=true;
     if(c[j]==-1){c[j]=1-c[i];w|=1u<<j;bfs|=1u<<j;}
   }}
 if(!nb||bfs!=full||(g>=4&&tri))return false;
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(adj[i]==adj[j])return false;
 if(g>=5)
   for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(std::popcount(adj[i]&adj[j])>=2)return false;
 return true;
}
std::vector<U> Ilist;
void enumI(U left,U I,U forb){
 if(!left){if((I|forb)==full)Ilist.push_back(I);return;}
 auto i=std::countr_zero(left);U x=1u<<i;left&=~x;
 if((I|forb|ng(left)|left)!=full && (I|forb|ng(left)|left|x|adj[i])!=full)return;
 enumI(left,I,forb);
 enumI(left&~adj[i],I|x,forb|adj[i]);
}
bool atmost(U I,U A,int target){
 U H=full^I,B=I^A,e=B;
 std::vector<std::pair<U,int>> D;
 U d=A;
 do{D.emplace_back(ng(d),std::popcount(d));if(!d)break;d=(d-1)&A;}while(true);
 int m=1u<<std::popcount(B); if(m>64)std::abort();
 std::vector<uint64_t> col(D.size(),0);int j=0;
 do{
   U rest=H&~ng(e);int opt=-1;
   std::vector<int> fits;
   for(unsigned i=0;i<D.size();i++){
     int a=alpha(rest&~D[i].first)+D[i].second;
     if(a>opt){opt=a;fits.clear();}
     if(a==opt)fits.push_back(i);
   }
   for(int i:fits)col[i]|=1ull<<j;
   ++j;if(!e)break;e=(e-1)&B;
 }while(true);
 uint64_t F=m==64?~0ull:(1ull<<m)-1;
 for(auto a:col)if(a==F)return true;
 if(target==1)return false;
 std::sort(col.begin(),col.end());col.erase(std::unique(col.begin(),col.end()),col.end());
 for(size_t i=0;i<col.size();i++)for(size_t k=i+1;k<col.size();k++)if((col[i]|col[k])==F)return true;
 return false;
}
int verdict(){
 Ilist.clear();enumI(full,0,0);
 std::sort(Ilist.begin(),Ilist.end(),[](U a,U b){return std::popcount(a)<std::popcount(b);});
 if(n<=20)asmall.assign(1u<<n,0);else{asmall.clear();aother.clear();}
 bool has=false;
 for(int target:{1,2}){
  for(U I:Ilist){
   U A=I;
   int k=(std::popcount(I)+1)/2;
   do{if(std::popcount(A)==k&&atmost(I,A,target)){if(target==1)return 1;has=true;break;}
      if(!A)break;A=(A-1)&I;
   }while(true);
   if(has)return 2;
  }
 }
 return 3;
}
void output(int q){
 std::cout<<"qmin>= "<<q<<" n "<<n<<" : ";
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(adj[i]&(1u<<j))std::cout<<i<<","<<j<<" ";
 std::cout<<std::endl;
}
