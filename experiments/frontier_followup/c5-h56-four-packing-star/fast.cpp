#define main inherited_main
#include "base.cpp"
#undef main
using LL=long long;
V onlySecond(V r){
 auto p=aut(62);V ans;
 for(int m:r){bool ok=true;for(auto a:p){int x=0;for(int z=0;z<16;z++)if(m>>z&1)x|=1<<(4*(z/4)+a[z%4]);if(x<m)ok=false;}if(ok)ans.push_back(m);}
 return ans;
}
int main(int argc,char**argv){
 assert(argc==2);int input=atoi(argv[1]);
 V J[9][3];
 for(int e=1;e<=7;e++){
  for(int m:masks(62,62,e,true,true)){
   G g{};block(g,0,62);block(g,4,62);cross(g,0,4,m);
   if(safe(g,8))J[e][0].push_back(m);
  }
  J[e][1]=normal(J[e][0],62,62);J[e][2]=onlySecond(J[e][0]);
  cout<<"join "<<e<<" sizes "<<J[e][0].size()<<" "<<J[e][1].size()<<" "<<J[e][2].size()<<endl;
 }
 vector<V> glues; vector<int> ids(65536);int n=0;for(int e=1;e<=7;e++)for(int m:J[e][2])ids[m]=n++; vector<int> index(n*n*8,-1);
 for(int tot=input;tot<=input;tot++)for(int e1=7;e1>=1;e1--)for(int e2=e1;e2>=1;e2--){
  int e3=tot-e1-e2;if(e3>e2||e3<1)continue;
  map<tuple<int,int,int>, vector<pair<int,int>>> cache;
  LL tries=0,g12=0,forks=0,full=0,surv=0;
  for(int a:J[e1][1])for(int b:J[e2][2]){
   G g{};for(int i=0;i<12;i+=4)block(g,i,62);cross(g,0,4,a);cross(g,0,8,b);
   if(!safe(g,12))continue;
   for(int c:J[e3][0]){
    tries++;G h=g;cross(h,4,8,c);if(!safe(h,12))continue;
    g12++;
    if(g12<=2){cout<<"TRIPLE";for(int i=0;i<12;i++)cout<<" "<<h[i];cout<<endl;}
    block(h,12,62);
    for(int da=1;da<=7;da++)for(int db=1;db<=7;db++){
     int dc=36-tot-da-db;
     if(dc<1||dc>7||e1+da+db>tot||e2+da+dc>tot||e3+db+dc>tot)continue;
     auto key=make_tuple(a,da,db);
     if(!cache.count(key)){
      auto & cand=cache[key];
      G r{};for(int i=0;i<12;i+=4)block(r,i,62);cross(r,0,4,a);
      for(int x:J[da][2]){
       G f=r;cross(f,0,8,x);if(!safe(f,12))continue;
       for(int y:J[db][0]){
        G t=f;cross(t,4,8,y);if(safe(t,12))cand.emplace_back(x,y);
       }
      }
     }
     for(auto [m,p]:cache.at(key)){
       if(da==e2&&db==e3&&make_pair(b,c)>make_pair(m,p))continue;
       int &idx=index[(ids[b]*n+ids[m])*8+dc];
       if(idx<0){
         V cand;
         G u{};for(int j=0;j<12;j+=4)block(u,j,62);
         cross(u,0,4,b);cross(u,0,8,m);
         if(safe(u,12))for(auto z:J[dc][0]){
            G t=u;cross(t,4,8,z);if(safe(t,12))cand.push_back(z);
         }
         idx=glues.size();glues.push_back(move(cand));
       }
       if(glues[idx].empty())continue;
       G q=h;cross(q,0,12,m);cross(q,4,12,p);if(!safe(q,16))continue;
       forks++;
       for(int z:glues[idx]){
        G r=q;cross(r,8,12,z);full++;if(!safe(r,16))continue;
        assert(ed(r,16)==56);
        bool deg=true;for(int m:QUAD)if(count4(r,m)+crossn(r,m,65535^m)<20){deg=false;break;}
        if(deg){surv++;{cout<<"SURVIVOR ";for(int i=0;i<16;i++)cout<<r[i]<<(i==15?"":" ");cout<<endl;}}
       }
     }
    }
   }
  }
  cout<<"triple "<<tot<<" "<<e1<<","<<e2<<","<<e3<<" tries "<<tries<<" valid "<<g12<<" forks "<<forks<<" full "<<full<<" surv "<<surv<<endl;
 }
}
