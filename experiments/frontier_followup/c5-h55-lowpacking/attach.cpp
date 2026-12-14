#include "../c5-h56-diamondfree/base.cpp"
#include <sstream>
int T,gmax,DIAS;
long long nodes=0,leaves=0,S=0;
V opt[16];
long long patterns=0,survive=0;
bool touch(const G& h){
 for(unsigned c:QUAD)if(count4(h,c)+crossn(h,c,65535^c)<22)return false;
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
 assert((DIAS&&d>=0&&d<=5)||(!DIAS&&(d==0||d==1||d==2||d==3||d==4)&&(T==30||T==39)));
 string l;
 while(getline(cin,l))if(l.rfind("witness ",0)==0){
  istringstream is(l);string s;for(int i=0;i<3;i++)is>>s;
  G h{};block(h,0,T);for(int i=4;i<16;i++){unsigned m;is>>m;assert(is);h[i]=m<<4;}
  assert(ed(h,16)+24-d==55);
  if(!safe(h,16)||(!DIAS&&!df(h,16)))continue;
  S++;
  int cap[65536], floor[65536]; V J;
  for(unsigned c:QUAD)if(!(c&15)){
   int t=count4(h,c);
   floor[c]=T==62?t-3:0;
   cap[c]=t+crossn(h,c,65535^c)+8-22;
   J.push_back(c);
  }
  sort(J.begin(),J.end(),[&](int a,int b){return floor[a]-cap[a]>floor[b]-cap[b];});
  auto choose=[&](auto&& self,int i,int b,int sing,int zero)->void{
   if(b<0||b>2*(16-i))return;
   if(i!=16){
    self(self,i+1,b,sing,zero);
    self(self,i+1,b-1,sing|(1<<i),zero);
    self(self,i+1,b-2,sing,zero|(1<<i));return;
   }
   patterns++;
   for(int c:J){
    int a=pc(c&sing)+2*pc(c&zero);
    if(a<floor[c]||a>cap[c])return;
   }
   survive++;
   for(int j=4;j<16;j++){
    int t=2-((sing>>j)&1)-2*((zero>>j)&1);
    opt[j].clear();
    for(int m=0;m<16;m++)if(pc(m)==t){
     G q=h;for(unsigned o=m;o;o&=o-1)add(q,j,__builtin_ctz(o));
     if(safe(q,16)&&(DIAS||df(q,16)))opt[j].push_back(m);
    }
   }
   dfs(h,65520u,d);
  }; choose(choose,4,d,0,0);
  if(gmax>0&&S>=gmax)break;
 }
 cout<<"anchor "<<T<<" deficit "<<d<<" charts "<<S<<" patterns "<<patterns<<" viable "<<survive<<" attachment-nodes "<<nodes<<" leaves "<<leaves<<endl;
}
