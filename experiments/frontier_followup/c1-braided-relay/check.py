
from itertools import product

def val(bits,wt):return sum(v*b for v,b in zip(wt,bits))
def xor(x,y):return tuple(u^v for u,v in zip(x,y))
def guard(h):return (0,)*(2*h-1)+(1,)+(0,)*(4-2*h)
for r in [1,2,3]:
    a=2; d=4*r+4; L=d; K=8*L+20; ell=4*(r-1)
    weights=[tuple(K*j for j in range(1,d+1))]
    banks=[]
    for n in range(r):
        w=weights[-1]; B=12+K+2*w[-1]; lam=5*B
        ww=[B*j for j in range(1,5)]+[lam+u for u in w[:ell]]
        while len(ww)<d:ww.append(ww[-1]+4)
        assert all(i+K<=j for i,j in zip([0]+ww,ww[:4*r]))
        weights.append(ww)
        mask=tuple((j+n)%2 for j in range(d-3))
        banks.append((B,lam,mask))
    # Binary exponents above; common integer denominators per level below.
    scales=[weights[0][-1]]
    for n,(_,lam,_) in enumerate(banks): scales.append(max(weights[n+1][-1],scales[-1]+lam))
    weights=[[1<<(S-e) for e in w] for w,S in zip(weights,scales)]
    # Orientations reversed: each child inherits from mask of next transition.
    H=[m[4:4+ell]+(0,)*(d-ell) for B,lam,m in banks]+[(0,)*d]
    seen={}; count=0; hits=[]
    for h,bits in product((1,2),product((0,1),repeat=3)):
        w0=(0,)*ell+bits+(0,)*(d-ell-3)
        z=xor(H[0],w0); y=val(z,weights[0]); hist=[]
        for n,(B,lam,mask) in enumerate(banks):
            w=weights[n]; ww=weights[n+1]
            G=guard(h if n==0 else 2)
            address=G+xor(z,H[n])[:ell]+(0,)*(len(mask)-4-ell)
            Z=xor(mask,address)+H[n+1][-3:]
            shift=scales[n+1]-scales[n]-lam
            Y=val(Z,ww)+((y-val(z[:ell],w))<<shift)
            assert 0<=Y-val(Z,ww)<=ww[-1]//1024
            offset=val(Z[:4]+(0,)*ell+Z[4+ell:],ww)
            assert Y-offset==y<<shift
            X=offset-val(Z[:4],ww)+val(mask[:4],ww)
            U=1<<(scales[n+1]-2*B*(h if n==0 else 2))
            assert abs(abs(Y-X)-U)*((1<<B)-1)<=U
            if n==0:seen.setdefault(Z,set()).add(Y)
            hist.append(Z)
            z,y=Z,Y; count+=1
        if not any(bits):hits.append(hist)
    assert all(a!=b for a,b in zip(*hits))
    assert len(seen)==2 and all(len(s)==8 for s in seen.values())
    print('r, suffix recoveries, different angular coordinates per first parent',r,count,[len(s) for s in seen.values()])

for t,r in [(2,1),(4,3),(16,4),(32,1),(128,1)]:
    D=384*r; L=(t+1)*D; a=D//(6*r)
    for trim in [3,4]:
        M=1
        for i in range(1,t+1):
            d=i*D-(M-1).bit_length()-7
            assert d>=4*r*a and d-a-1>=2*a*r
            W=M<<d
            assert 1<<(i*D-8)<W<=1<<(i*D-7)
            M=W*a*trim//16
            assert (a//64)*(1<<(i*D))>=8*M
        assert M<1<<(L-1)
    print('t, r, L, active levels',t,r,L,a)
