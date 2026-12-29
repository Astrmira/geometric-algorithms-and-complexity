from itertools import combinations
for m in (24,28,32):
 xs=range(-m,m+1);sq={x:x*x for x in xs};cu={x:x*x*x for x in xs};by={};n=0
 for a,b,c,d,e in combinations(xs,5):
  f=-(a+b+c+d+e)
  if f<=e or f>m:continue
  n+=1;A=(sq[a]+sq[b]+sq[c]+sq[d]+sq[e]+sq[f])//2;t=-(cu[a]+cu[b]+cu[c]+cu[d]+cu[e]+cu[f])//3
  by.setdefault(A,set()).add(t)
 A=max(by,key=lambda a:len(by[a]))
 print('m',m,'sites',2*m+1,'sextuples',n,'distinct (A,t)',sum(map(len,by.values())),'max A',A,'distinct t',len(by[A]),flush=True)
