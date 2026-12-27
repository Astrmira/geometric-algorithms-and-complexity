#!/usr/bin/env python3
"""Actual balanced source automorphisms and radius separation, finite check."""
from collections import Counter

def run(t):
 a=lambda i:3*(i%t)+1;b=lambda i:3*(i%t)+2;h=lambda i:3*(i%t)+3
 F=[]
 for i in range(t):F += [(a(i),b(i),h(i)),(a(i),b(i),-h(i)),(-a(i),-b(i),h(i+1)),(-a(i),-b(i),-h(i+1)),(a(i),b(i),h(i+1))]
 N=3*t;assert len(F)==5*t;O=Counter(l for c in F for l in c);assert all((O[v],O[-v])==(3,2) for v in range(1,N+1))
 orig=Counter(tuple(sorted(c)) for c in F)
 for i in range(t):
  def swap(l):
   v=abs(l);v=b(i) if v==a(i) else a(i) if v==b(i) else v;return v if l>0 else -v
  assert Counter(tuple(sorted(swap(l) for l in c)) for c in F)==orig
 def sat(w):return all(any(((w>>(abs(l)-1))&1)==(l>0) for l in c) for c in F)
 targets=[w for w in range(1<<N) if sat(w)];assert len(targets)==4**t
 assert all(all(((w>>(a(i)-1))^(w>>(b(i)-1)))&1 for i in range(t)) for w in targets)
 rad=min(max((w^x).bit_count() for x in targets) for w in range(1<<N));assert rad==2*t
 ref=sum(1<<(b(i)-1) for i in range(t));assert sat(ref)
 worst=0
 for w in targets:
  for i in range(t):
   if w>>(a(i)-1)&1:w^=(1<<(a(i)-1))|(1<<(b(i)-1))
  assert sat(w);worst=max(worst,(w^ref).bit_count())
 assert worst==t
 print('t',t,'actual n',N,'m',len(F),'exact targets',len(targets),'all-target min radius',rad,'orbit-aligned worst',worst,'canonical exact',sat(ref))
for t in (3,4,5):run(t)
