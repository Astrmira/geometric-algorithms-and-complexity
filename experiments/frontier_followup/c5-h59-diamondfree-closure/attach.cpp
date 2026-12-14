#define main inherited_main
#include "base.cpp"
#undef main
#include <sstream>
int T,gmax,DIAS;
long long nodes=0,leaves=0,S=0;
V opt[16];
bool touch(const G& h){
 for(unsigned c:QUAD)if(count4(h,c)+crossn(h,c,65535^c)<23)return false;
 return true;
}
void dfs(G const& g,unsigned open,int left){
 nodes++;
 if(!open){
  if(left||!touch(g))return;
  leaves++;if(leaves<=5){cout<<"SURVIVOR ";for(int v:g)cout<<v<<" ";cout<<endl;}
  return;
 }
 int i=-1;V W;
 for(unsigned z=open;z;z&=z-1){
  int j=__builtin_ctz(z);V X;
  for(int m:opt[j])if(2-pc(m)<=left){
   G h=g;for(unsigned o=m;o;o&=o-1)add(h,j,__builtin_ctz(o));
   if(safe(h,16)&&(DIAS||df(h,16)))X.push_back(m);
  }
  if(X.empty())return;
  if(i<0||X.size()<W.size()){i=j;W=X;}
 }
 for(int m:W){
  G h=g;for(unsigned o=m;o;o&=o-1)add(h,i,__builtin_ctz(o));
  dfs(h,open^(1u<<i),left-(2-pc(m)));
 }
}
int main(int argc,char**argv){
 assert(argc==4);T=atoi(argv[1]);int d=atoi(argv[2]);gmax=atoi(argv[3]);
 DIAS=(T==62);
 assert((DIAS&&(d==0||d==1))||(!DIAS&&d==0&&(T==30||T==39)));
 string l;
 while(getline(cin,l))if(l.rfind("witness ",0)==0){
  istringstream is(l);string s;for(int i=0;i<3;i++)is>>s;
  G h{};block(h,0,T);for(int i=4;i<16;i++){unsigned m;is>>m;assert(is);h[i]=m<<4;}
  assert(ed(h,16)+24-d==59);
  if(!safe(h,16)||(!DIAS&&!df(h,16)))continue;
  S++;
  for(int j=4;j<16;j++){
   opt[j].clear();
   for(int m=1;m<16;m++)if(pc(m)<=2&&pc(m)>=2-d){
    G q=h;for(unsigned o=m;o;o&=o-1)add(q,j,__builtin_ctz(o));
    if(safe(q,16)&&(DIAS||df(q,16)))opt[j].push_back(m);
   }
  }
  dfs(h,65520u,d);
  if(gmax>0&&S>=gmax)break;
 }
 cout<<"anchor "<<T<<" deficit "<<d<<" charts "<<S<<" attachment-nodes "<<nodes<<" leaves "<<leaves<<endl;
}
