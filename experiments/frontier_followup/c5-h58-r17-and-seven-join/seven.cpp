#include "base.cpp"
// half-unit prices for attachment count, indexed by two endpoint digits
map<int,pair<int,V>> prices={
 {4972,{4,{63,72,73}}}, {5068,{5,{32,62,63,72,73}}},
 {5546,{4,{52,53,73}}}, {13132,{5,{62,63,72,73,76}}},
 {13372,{4,{61,71,73}}}
};
int main(){
 int all=0,cert=0;
 for(int z:normal(masks(62,62,7,true,true),62,62)){
  G g{};block(g,0,62);block(g,4,62);cross(g,0,4,z);if(!safe(g,8))continue;
  all++;
  if(!prices.count(z)){cout<<z<<" unpriced\n"; continue;}
  auto [base,pairs]=prices.at(z);
  int cost=base==4?2:1, bound=8*base,rows=0;
  for(int pair:pairs)bound+=cost*(5-pc(g[pair/10]&g[pair%10]));
  for(int m=0;m<256;m++)if(pc(m&15)<=2&&pc(m>>4)<=2){
   G h=g;for(unsigned v=m;v;v&=v-1)add(h,8,__builtin_ctz(v));if(!safe(h,9))continue;
   int pay=base;for(int pair:pairs)if((m>>(pair/10))&(m>>(pair%10))&1)pay+=cost;
   assert(pay>=2*pc(m)); rows++;
  }
  assert(bound<=48);cert++;
  cout<<z<<" rows "<<rows<<" attachments at most "<<bound/2<<endl;
 }
 assert(cert==5);cout<<"total "<<all<<" excluded "<<cert<<endl;
}
