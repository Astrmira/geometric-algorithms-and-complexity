from itertools import combinations, product
from fractions import Fraction as Q
from math import isqrt
for K in [12,24,48]:
    F=64
    boxes=[]
    points=[]
    for i in range(1,K+1):
        u,v,d=K*K-i*i,2*i*K,K*K+i*i
        assert u*u+v*v==d*d
        R=8**i
        x,y=[z*F**10//d for z in [u,v]]
        boxes.append([(R*(x+a),R*(y+b)) for a,b in product((0,1),repeat=2)])
        points.append((Q(u,d),Q(v,d)))
    assert min(abs(x*v-y*u) for (x,y),(u,v) in combinations(points,2))>=Q(1,2*K)
    worst=0
    for (x,y),(s,t) in combinations(sum(boxes,[]),2):
        b,c=t-y,x-s
        a=-b*x-c*y
        norm=isqrt(b*b+c*c)
        assert norm>0
        count=0
        for j,box in enumerate(boxes,1):
            vals=[a+b*X+c*Y for X,Y in box]
            if min(vals)<=0<=max(vals):
                count+=1
                U,V=points[j-1]
                r=8**j*F**10
                assert (b*U+c*V)**2*F**10<=b*b+c*c or (a!=0 and abs(a)<=4*(norm+1)*r and r*norm<=2*F**5*abs(a))
        worst=max(worst,count)
    assert worst==2
    print(K,"boxes; lines through corner pairs",4*K*(4*K-1)//2,"max unstable",worst)
