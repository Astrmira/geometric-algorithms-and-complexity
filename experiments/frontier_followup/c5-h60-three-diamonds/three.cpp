#define main inherited_main
#include "ddbase.cpp"
#undef main
using ll=long long;
int trans(int m){int z=0;for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(m>>(i*4+j)&1)z|=1<<(j*4+i);return z;}
V onlyFirstAut(V r,int d){
 auto p=aut(d);V ans;
 for(int m:r){
  bool ok=true;for(auto &a:p){int x=0;for(int z=0;z<16;z++)if(m>>z&1)x|=1<<(4*a[z/4]+z%4);if(x<m)ok=false;}
  if(ok)ans.push_back(m);
 }return ans;
}
struct Data { G g; int m; };
vector<Data> profiles(int C,int J){
 V src=onlyFirstAut(masks(62,C,J,false,true),62);vector<Data> P;
 for(int m:src){
  G g{};block(g,0,C);block(g,4,62);cross(g,4,0,m);
  if(safe(g,8))P.push_back({g,m});
 }return P;
}
bool cap(G const & g) {
 for(int m:QUAD)if(count4(g,m)+crossn(g,m,65535^m)<24)return false;
 return true;
}
int main(int argc,char**argv){
 // all 11 isomorphism classes of 4-node graphs
 V Cid;for(int c=0;c<64;c++)if(pc(c)==3||pc(c)==4){
  G g{};block(g,0,c);array<int,4>p{0,1,2,3};bool ok=true;
  do{int q=0,k=0;for(int i=0;i<4;i++)for(int j=i+1;j<4;j++,k++)if(g[p[i]]>>p[j]&1)q|=1<<k;if(q<c)ok=false;}while(next_permutation(p.begin(),p.end()));
  if(ok)Cid.push_back(c);
 }
 auto j5=masks(62,62,5,true,true),j6=masks(62,62,6,true,true);
 for(int C:Cid){
  if(argc>1&&C!=atoi(argv[1]))continue;
  auto P=profiles(C,8),Q=profiles(C,7);
  cerr<<"C="<<C<<" P "<<P.size()<<" Q "<<Q.size()<<" m5 "<<j5.size()<<" m6 "<<j6.size()<<endl;
  for(int cases=0; cases<(pc(C)==3?1:2);cases++){
   const bool tail7=pc(C)==4&&cases==1;
   V AB=pc(C)==4&&cases==0?j5:j6;
   auto & D=tail7?Q:P;
   ll pairs=0,charts=0,early=0,tail=0,valid=0,hit=0;
   vector<vector<V>> X(P.size(),vector<V>(D.size()));
   for(int i=0;i<(int)P.size();i++)for(int k=0;k<(int)D.size();k++){
    G g=P[i].g;block(g,8,62);cross(g,8,0,D[k].m);
    if(!safe(g,12))continue;
    for(int v:j6){G h=g;cross(h,4,8,v);if(safe(h,12))X[i][k].push_back(v);}
   }
   for(int i=0;i<(int)P.size();i++)for(int j=i;j<(int)P.size();j++){
    G g=P[i].g;block(g,8,62);cross(g,8,0,P[j].m);
    if(!safe(g,12))continue;
    for(int ma:AB){G h=g;cross(h,4,8,ma);
     if(!safe(h,12))continue;
     pairs++;
     for(int k=0;k<(int)D.size();k++){
      if(pc(C)==3&&k<j)continue;
      if(X[i][k].empty()||X[j][k].empty())continue;
      G e=h;block(e,12,62);cross(e,12,0,D[k].m);
      if(!safe(e,16))continue;
      charts++;
      for(int mb:X[i][k]){G f=e;cross(f,4,12,mb);early++;
       if(!safe(f,16))continue;
       for(int mc:X[j][k]){
        G b=f;cross(b,8,12,mc);tail++;
        assert(ed(b,16)==60);
        if(!safe(b,16))continue;
        valid++;
        if(!allPaired(b)||!cap(b))continue;
        ++hit;
        if(hit<=3){cout<<"witness";for(int n=0;n<16;n++)cout<<" "<<b[n];cout<<endl;}
       }
      }
     }
    }
   }
   cout<<"C "<<C<<" case "<<cases<<" profiles "<<P.size()<<" last "<<D.size()<<" pairs "<<pairs<<" charts "<<charts<<" early "<<early<<" tail "<<tail<<" valid "<<valid<<" hits "<<hit<<endl;
  }
 }
}
