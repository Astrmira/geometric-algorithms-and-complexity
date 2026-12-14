from itertools import product,combinations
from fractions import Fraction as F

def read(n,d,B):return sum(((n>>j)&1)*B**j for j in range(d))
for d in [3,4,5]:
    p=3*d+1; M=p*d; D=4**d; B=4096*D**2; C=B**(d+2); H=B**(2*d+10)
    seen={}; slopes=0
    for u in range(p):
        for sign in [-1,1]:
            s=sign*(u+1)
            for G in range(-M,3*M+1):
                row=[(h,G+s*h) for h in range(1,d) if 0<=G+s*h<2*M]
                if s>0 and 0<=G<M:assert len(row)==d-1
                for pair in combinations(row,2):
                    assert pair not in seen
                    seen[pair]=u
                    slopes+=1
        for h,g in product(range(1,d),range(2*M)):
            assert all(any(0<=g+s*(j-h)<2*M for s in [u+1,-u-1]) for j in range(1,d))
    n=0; bounds=0
    for h in range(1,d):
        j=d-h; U=B**j; V=4**h
        for a,w in product(range(0,2**h,2),range(0,2**j,2)):
            X16=16*read(a<<j,d,B)+U; T0=D+read(w<<h,d,4); den=T0*T0-V*V//4
            for s,t in product(range(2**d),repeat=2):
                T=D+read(t,d,4)
                z=U*U*(2*T*T0-T*T)
                score=z-den*(X16-16*read(s,d,B))**2
                assert abs(score)*32*D*D>=den
                assert (score>0)==(s>>j==a and t>>h==w)
                for shift in (-1,1):assert z-den*(X16-16*read(s,d,B)+16*C*shift)**2 <0
                n+=1
    for u in range(p):
        # Branch endpoints and both nearest mismatches, incl. reservoir boundary
        unit=H**(3*d-u); penalty=64*B**(2*d)*H**(2*u); full=H**(6*d)
        block=2**(3*d-u)
        for prefix in set([0,2**u-1,(2**u)//2]):
            start=prefix*block; stop=start+block
            for z in [start-1,start,stop-1,stop]:
                if 0<=z<2**(3*d):
                    diff=read(z,3*d,H)-read(start,3*d,H)
                    if start<=z<stop:assert penalty*diff**2*64*D*D<full
                    else:assert penalty*diff**2>2*B**(2*d)*full
                    bounds+=1
    print('d,unique level-group pairs,exchange signs,reservoir guards',d,slopes,n,bounds)
