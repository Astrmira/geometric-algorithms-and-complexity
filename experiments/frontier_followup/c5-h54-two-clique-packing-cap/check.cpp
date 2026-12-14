#include "shell.hpp"
using B=array<int,3>;
int remap(int m,array<int,4>const&p){
 int a[4]={};for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(m>>(4*i+j)&1)a[i]|=1<<p[j];sort(a,a+4);return a[0]|a[1]<<4|a[2]<<8|a[3]<<12;}
int main(){V links;for(int z=4;z>=0;z--){V r=masks(63,63,z,true);links.insert(links.end(),r.begin(),r.end());}
 for(int t:V{63,62,30,39,7,11,19,3,12,1,0}){
 int d=pc(t);V opts;int top=8;if(t==63)top=4;if(d==5)top=6;
 for(int a=8-d;a<=top;a++) for(int m:masks(63,t,a,false)){
  bool ord=true;for(int j=1;j<4;j++)if(((m>>4*j)&15)<((m>>4*(j-1))&15))ord=false;
  if(!ord)continue;
  G g{};block(g,0,t);block(g,4,63);cross(g,4,0,m);if(!safe(g,8)|| (d+a==11&&cliques(g,8).size()>1))continue;
  opts.push_back(m);
 }
 auto sym=aut(t);
 long long pairs=0,trips=0,valid=0;
 for(int x:opts){if(3*pc(x)+d<24)continue;bool can=true;for(auto &p:sym)if(remap(x,p)<x)can=false;if(!can)continue;
 G g{};block(g,0,t);block(g,4,63);cross(g,4,0,x);block(g,8,63);
 vector<B> suits;
 for(int y:opts){if(pc(y)>pc(x)||pc(x)+pc(y)+pc(x)+d<24)continue;
 G h=g;cross(h,8,0,y);
 for(int u:links){
  int load=pc(x)+pc(y)+d+pc(u);if(load+pc(x)<28)break;
  G a=h;cross(a,4,8,u);
  if(safe(a,12))suits.push_back({y,u,load});
 }}
 pairs+=suits.size();
 for(auto [y,u,l]:suits)for(auto[z,v,m]:suits){
 if(pc(y)<pc(z))continue;
 int target=36-l-pc(z)-pc(v);if(target<0||target>4)continue;
 trips++;
 G h=g;cross(h,8,0,y);cross(h,4,8,u);block(h,12,63);cross(h,12,0,z);cross(h,4,12,v);
 if(!ok(h,16))continue;
 for(int w:links)if(pc(w)==target){
  G b=h;cross(b,8,12,w);if(safe(b,16)){valid++;if(valid==1){for(auto z:b)cout<<z<<" ";cout<<endl;}}}
 }
 }
 cout<<t<<" "<<opts.size()<<" "<<pairs<<" "<<trips<<" "<<valid<<endl;
 }
}
