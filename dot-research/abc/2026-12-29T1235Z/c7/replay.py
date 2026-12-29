#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations,product
import json,random
W='ABCDBDAEACED'
def contract(w):return ''.join(c for i,c in enumerate(w) if i==0 or w[i-1]!=c)
P=[contract(''.join(c for c in W if c in (a,b))) for a,b in combinations('ABCDE',2)]
assert P==['ABA','ACAC','ADAD','AEAE','BCBC','BDBD','BE','CDCD','CECE','DED']
# Sample the necessary root orders independently, including every boundary-equality profile.
rng=random.Random(18264)
def between(x,y):return x+(y-x)*F(rng.randint(1,99),100)
count=0;first=second=products=0
for rep in range(100):
 t=[None,F(rng.randint(-100,100))]
 for i in range(2,12):t.append(t[-1]+rng.choice([F(1,97),F(1,7),F(1),F(9),F(1000)]))
 h=t[6]
 for flags in product((False,True),repeat=6):
    a=t[2] if flags[0] else between(t[1],t[2])
    b=h if flags[1] else between(t[3],h)
    u=h if flags[2] else between(h,t[9])
    d=t[10] if flags[3] else between(t[10],t[11])
    r=t[3] if flags[4] else between(t[2],t[3])
    s=t[9] if flags[5] else between(t[9],t[10])
    assert a<=t[2]<r<=t[3]<t[4]<t[5]<h<=u<d
    assert a<b<=h<t[7]<t[8]<t[9]<=s<t[10]<=d
    l=(t[3]-t[2])*(u-t[2])*(d-t[2])/((r-t[2])*(t[4]-t[2])*(t[5]-t[2]))
    m=(t[10]-a)*(t[10]-b)*(t[10]-t[9])/((t[10]-t[7])*(t[10]-t[8])*(t[10]-s))
    # These are the required lower bounds on lambda/nu and mu/gamma under the two ties.
    assert l>(d-t[2])/(h-t[2])>=(d-a)/(h-a);first+=1
    assert m>(t[10]-a)/(t[10]-h)>=(d-a)/(d-h);second+=1
    assert (l-1)*(m-1)>1;products+=1
    # Hence no positive gamma/nu can simultaneously satisfy gamma/nu >= l-1,
    # nu/gamma >= m-1; the contradiction is exact, including all endpoint equality patterns.
    count+=1
print(json.dumps(dict(word=W,projections=P,root_order_cases=count,first_chain_checks=first,second_chain_checks=second,strict_product_checks=products,equality_profiles=64,schedules=100),indent=2))
