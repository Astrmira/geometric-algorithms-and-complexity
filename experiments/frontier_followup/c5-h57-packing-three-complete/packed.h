bool doubleD(G const&g){
 for(unsigned u=1;u<128;++u)if(pc(u)==4&&count4(g,u)==5&&count4(g,u^255)==5)return true;
 return false;
}
bool fourD(G const&g){
 V d; for(unsigned m:QUAD)if(count4(g,m)==5)d.push_back(m);
 for(unsigned a:d)if(a&1)for(unsigned b:d)if(!(a&b))for(unsigned c:d)if(!(c&(a|b))&&count4(g,65535^(a|b|c))==5)return true;
 return false;
}
