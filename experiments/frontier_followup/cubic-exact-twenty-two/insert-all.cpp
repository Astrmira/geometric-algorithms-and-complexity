#include <algorithm>
#include <cassert>
#include <cstdint>
#include <cstdio>
#include <iostream>
#include <set>
#include <string>
#include <vector>
using U=uint32_t;

struct Inserter{
 std::string s;
 U mask[181][181]{};
 int L,n,gain,last;
 U exterior;
 std::vector<int> pts;
 std::set<std::string>& out;
 Inserter(std::string w,int g,std::set<std::string>&st):s(w),L(s.size()),n(*std::max_element(s.begin(),s.end())-'A'+1),gain(g),out(st){
   if(L>180||n>=26)std::abort();
   for(int i=0;i<L;++i)for(int j=i;j<L;++j)mask[i][j]=(j>i?mask[i][j-1]:0)|(1U<<(s[j]-'A'));
 }
 U range(int a,int b)const{return a>b?0:mask[a][b];}
 U between(int a,int b)const{return range(a/2,(b-1)/2);}
 void put(){
   pts.push_back(last);
   std::string w;unsigned j=0;
   for(int q=0;q<=2*L;q++){
     if(j<pts.size()&&pts[j]==q){
       if(q%2){w+=s[q/2];w+=char('A'+n);}else w+=char('A'+n);
       ++j;
     }
     if(q%2)w+=s[q/2];
   }
   pts.pop_back();assert(j==pts.size()+1&&w.size()==s.size()+gain);
   int names[26]={},k=0;
   for(char &c:w){int id=c-'A';if(!names[id])names[id]=++k;c='A'+names[id]-1;}
   assert(k==n+1);
   // Independent direct check of every pair, not just the new label.
   for(int i=0;i<k;i++)for(int j=i+1;j<k;j++){
      int p=-1,changes=0;
      for(unsigned r=0;r<w.size();r++){
        int z=w[r]-'A';assert(!r||z!=w[r-1]-'A');
        if((z==i||z==j)&&z!=p){p=z;++changes;}
      }
      assert(changes<=4);
   }
   out.insert(std::move(w));
 }
 void cuts(int here,int remain,U used){
   if(__builtin_popcount(((1U<<n)-1)&~(used|exterior))<remain+1)return;
   if(!remain){
      U b=between(here,last);
      if(b&&!(b&(used|exterior)))put();
      return;
   }
   for(int site=2*(here/2+1);site<last;site+=2){
      U m=between(here,site);
      if(m&(used|exterior))break;
      if(!m)continue;
      pts.push_back(site);cuts(site,remain-1,used|m);pts.pop_back();
   }
 }
 void run(){
   for(int left=0;left<2*L;left++)for(int right=left+1;right<=2*L;right++){
      int k=gain-(left%2)-(right%2);if(k<2)continue;
      exterior=range(0,(left-1)/2)&range(right/2,L-1);
      if(left==0)exterior=0;
      last=right;pts={left};cuts(left,k-2,0);
   }
 }
};

int main(int argc,char**argv){
 if(argc!=2)return 2;
 int len=std::atoi(argv[1]); std::string s;std::set<std::string> W;
 while(std::cin>>s){int g=len-s.size();if(g<3||g>8)return 2;Inserter(s,g,W).run();}
 for(const auto&w:W)std::cout<<w<<'\n';
}
