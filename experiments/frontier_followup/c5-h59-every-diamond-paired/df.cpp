#define main inherited_main
#include "base.cpp"
#undef main
int main(int argc,char**argv){
 int E=atoi(argv[1]);assert(E==30||E==31);
 map<tuple<int,int,int,bool>,V> store;
 auto M=[&](int a,int b,int e,bool both)->V const&{
  auto k=make_tuple(a,b,e,both);auto it=store.find(k);
  if(it==store.end()){V r;for(int m:masks(a,b,e,both,true)){
    G g{};block(g,0,a);block(g,4,b);cross(g,0,4,m);
    if(df(g,8)&&force(g,8))r.push_back(m);
  }it=store.emplace(k,r).first;}
  return it->second;
 };
 const V types={30,39,7,11,19,3,12,1,0};
 long long charts=0,valid=0;
 for(int a:types)for(int b:types)for(int c:types){
  int da=pc(a),db=pc(b),dc=pc(c),e=E-da-db-dc;
  if(da<db||db<dc||e>24)continue;
  for(int bc=e-16;bc<=8;bc++){
   long long h=0;
   for(int m:normal(M(b,c,bc,db==dc),b,c)){
    G B{};block(B,0,b);block(B,4,c);cross(B,0,4,m);
    if(choose4(B,8)>db)continue;
    for(int ab=e-bc-8;ab<=8;ab++){
     int ac=e-bc-ab;
     for(int u:M(a,b,ab,da==db))for(int v:M(a,c,ac,da==dc)){
      charts++;
      G g{};block(g,0,a);block(g,4,b);block(g,8,c);cross(g,0,4,u);cross(g,0,8,v);cross(g,4,8,m);
      if(!safe(g,12)||!df(g,12)||choose4(g,12)>da)continue;
      h++;valid++;
      if(true){cout<<"witness "<<a<<","<<b<<","<<c<<" "<<ab<<","<<ac<<","<<bc<<" ";for(int t=0;t<12;t++)cout<<g[t]<<" ";cout<<endl;}
     }
    }
   }
   if(h)cout<<"profile "<<a<<","<<b<<","<<c<<" BC="<<bc<<" count "<<h<<endl;
  }
 }
 cout<<"charts "<<charts<<" all survivors "<<valid<<endl;
}
