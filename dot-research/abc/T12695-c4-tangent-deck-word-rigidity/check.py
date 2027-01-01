from fractions import Fraction as F
from itertools import combinations,product
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def A(x,y):return (x[0]+y[0],x[1]+y[1])
def M(x,y):return (x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0])
def C(x):return (x[0],-x[1])
def sc(x,k):return (x[0]*k,x[1]*k)
def sub(x,y):return A(x,sc(y,-1))
def power(x,k):
    v=(F(1),F(0))
    for i in range(k):v=M(v,x)
    return v
I=(F(0),F(1))
P=[circle(F(i,7)) for i in range(-5,6)]
tests=0
for p,q in combinations(P,2):
    d=M(q,C(p));den=1-d[0];cot=d[1]/den;sin2h=den/2
    for n in range(2,19):
        gp=power(p,n);gq=power(q,n)
        numer=sub(sc(M(I,A(gp,gq)),n),sc(sub(gq,gp),cot))
        direct=sc(numer,1/(4*sin2h))
        four=(F(0),F(0))
        for k in range(1,n):
            four=A(four,sc(M(power(p,k),power(q,n-k)),k*(n-k)))
        assert direct==sc(M(I,four),-1)
        tests+=1
# Integer harmonic congruence classification of deck rotations.
decks=0
for G in [tuple(S) for n in range(1,5) for S in combinations(range(3,11),n)]:
    valid=[a for a in range(4) if all((n-2)*a%4==0 for n in G)]
    if any(n%2 for n in G):assert valid==[0]
    elif all(n%4==2 for n in G):assert valid==[0,1,2,3]
    else:assert valid==[0,2]
    decks+=1
# Combinatorial recursive word reduction certificate. Any singleton impossible;
# a double occurrence forces intervening nonempty subword to fixed rotation.
from functools import lru_cache
@lru_cache(None)
def excluded(w):
    if not w:return False
    for i in range(len(w)-1):
      if w[i]==w[i+1]:return excluded(w[:i]+w[i+2:])
    if any(w.count(g)==1 for g in set(w)):return True
    for g in set(w):
      if w.count(g)==2:
        i=w.index(g);j=w.index(g,i+1)
        if excluded(w[i+1:j]):return True
    return False
counts=0
for n in range(1,10):
  for w in product(range(3),repeat=n):
    if any(w[i]==w[i+1] for i in range(n-1)):continue
    if n<6:assert excluded(w)
    if excluded(w):counts+=1
print("MATCH",tests,decks,counts)
