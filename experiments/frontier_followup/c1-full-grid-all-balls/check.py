"""Standalone finite controls. All arithmetic integral or rational."""
from fractions import Fraction as F
from math import comb
totals=[0]*6
for t in range(10):
    rows=[]
    for p in range(1<<t):
        zero=tuple((p>>j)&1 for j in range(t))
        one=tuple(sum(zero[j]*comb(j,k) for j in range(k,t))%2 for k in range(t))
        rows.append((zero,zero[::-1],one))
    for a in range(t+1):
        for b in range(t-a+1):
            c=t-a-b
            assert len({x[:a]+y[:b]+z[:c] for x,y,z in rows})==1<<t
            totals[0]+=1

def test(d,K):
    Q=2**d; D=K*8**d; b=4096*D**2; R=D*b**d
    A=[sum((u>>j&1)*b**j for j in range(d)) for u in range(Q)]
    cols=[]
    for i in range(1,d):
        h=F(1,K*8**i); th=F(b**i,16); T=th**2/(2*R)
        assert T*T/th**2<=F(1,1024*D**2)
        for u in range(0,Q,2**(i+1)):
            x=A[u]+th*(1-h*h/4)
            cols.append((x,T))
            for a in range(Q):
                j=(u^a).bit_length()-1; dx=x-A[a]
                if j<=i:
                    assert abs(dx/th-(1-16*(a>>i&1)))<=h*h
                    totals[1]+=1
                else:
                    for E in [0,2*b**(j-1),-2*b**(j-1),(-1 if dx>0 else 1)*b**(2*d)]:
                        W=b**(2*j)+abs(E)*b**j
                        assert W<=2*(dx*dx-2*E*dx+T*T)<=8*W
                        totals[2]+=1
                for l in range(max(i+1,j+1),d):
                    assert abs(dx)<=2*b**(l-1)
                    assert (dx*dx+T*T)*b<=10*b**(2*l) and 2*abs(dx)*b<=10*b**l
                    totals[3]+=1
    cols.sort()
    for (x,r),(y,s) in zip(cols,cols[1:]):
        assert y-x>1 and y-x>r+s
        totals[4]+=1
    for i in range(9,17):
        # At least 100 positions toward the best end; four-angle guard.
        assert 2**(i-1-(i-7))<100
        assert 3*F(1,K*8**(i-2))<(F(1,2*K*8**(i-7))-F(1,100*K*8**i))/3
        totals[5]+=1
for d in range(2,8):
    for K in (1,1000):
        test(d,K)
for k,v in zip(('digital prefix prescriptions','near column controls','far shell controls','inner prefix controls','adjacent column gaps','angular endpoint controls'),totals):
    print(k,v)
