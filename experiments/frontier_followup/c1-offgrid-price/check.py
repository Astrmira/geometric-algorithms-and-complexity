"""Exact controls for priced power differences; no floating-point tests."""
from fractions import Fraction as F
from itertools import product,combinations

def direction(js,K):
    x,y,h=1,0,1
    for j in js:
        u=K*8**j
        x,y,h=x*(u*u-1)-y*2*u,y*(u*u-1)+x*2*u,h*(u*u+1)
    assert x*x+y*y==h*h
    return F(x,h),F(y,h)

count=0
for d in (8,16,32,64,128,256):
    for K in (1,33):
        bits=[2**r for r in range(d.bit_length())]
        assert max(bits)<=d
        e=F(1,64*K)
        Lambda=K*8**d
        b=4096*Lambda**2
        assert b>1280*Lambda and b>2*64*165
        x,y=direction(bits,K)
        dx,dy=x-e*y,y+e*x
        assert dx*dx+dy*dy==1+e*e
        for j in bits:
            if j<8:continue
            i=j//2+1
            assert i not in bits and min(z for z in bits if z>i)==j
            hx=F(1,K*8**i)
            a,c=direction([z for z in bits if z<=i],K)
            f=1-hx**2/4
            # Divide each squared power by theta_i^2. No huge radix powers
            # are needed: compare the remaining term by its upper endpoint.
            for loss in (F(0),hx**2/1024):
                inside=x*a+y*c-f*f-loss
                outside=f*f+loss-dx*a-dy*c
                assert hx**2/3 < inside <= hx**2
                assert hx**2<=inside+outside<=3*hx**2
                assert 0<=outside<32*inside
                count+=1
print('tilted-reference endpoint checks:',count)

# Exhaust all next-bit words, single centers up to exact pattern equivalence,
# and pairs of such patterns. A noninteger center covers a subset of the
# levels covered by its floor, since 2i-j and the threshold are integers.
words=patterns=pairs=0
for d in range(1,11):
    for w in product((0,1),repeat=d):
        words+=1
        js=[j for j,t in enumerate(w,1) if t]
        masks=[]
        for u in range(-d-3,d+4):
            mask=0
            last=0
            prev=None
            for j in js:
                paid=[i for i in range(last,j) if abs(2*i-j-u)<=3]
                if paid:
                    L=j-last
                    assert len(paid)<=4 and last-4*L<=u<=j+2*L
                    if prev is not None:
                        assert j-u>=2*(prev-u)-3
                    prev=j
                    mask |= sum(1<<i for i in paid)
                last=j
            masks.append(mask)
            patterns+=1
        for a,b in combinations(masks,2):
            pairs+=1
            assert (a|b).bit_count()**2<=336*d*2
print('next-bit words:',words,'center controls:',patterns,'center pairs:',pairs)

# Stress long d with uneven dyadic gaps and many independently chosen centers.
for d in (1024,32768,262144):
    for boundaries in ([2**i for i in range(d.bit_length())],list(range(47,d+1,47))):
        for step in (1,8,96):
            centers=set(range(-d,d+1,step))
            U=0
            last=0
            for j in boundaries:
                U+=sum(any(x in centers for x in range(2*i-j-3,2*i-j+4)) for i in range(last,j))
                last=j
            assert U*U<=336*d*len(centers)
print('large-gap controls: 18')
