from fractions import Fraction as F
from itertools import product
def frac(u,n,B):return sum(F((u>>a)&1,B**(n-a)) for a in range(n))
def addr(a,h,width):
    return ((sum(((a>>j)&1)<<(2*j+1) for j in range(h)))|1)<<(2*width-2*h)
def row(a,width):return addr(a,width,width)^1
def tests(s,h):return (s>>h)
P,p,g,a=12,8,3,2
E=4096*4**(2*g)
B=4096*E**(2*p)
lam=F(1,B**5)
delta=F(1,B**(8*(P+2)))
def coords(c,h,A,w):
    X=frac((c>>p)^addr(A,h,a),4,B)
    T=1+frac((c%256)^w,8,E)
    U=F(1,B**(2*h)); V=F(1,E**(p-h))
    return X+lam*(T-1),X,T,U,V
def f(T,U,V,b):
    return U**2*(2*T-b*(T*T-V*V/4))
cols=[(h,A) for h in (1,2) for A in range(0,2**h,2)]
n=0
for c in (0,2731,4095):
    labels=[(h,A,w) for h,A in cols for w in range(0,256,2<<h)]
    assert len({coords(c,*l)[0] for l in labels})==len(labels)==128
    for h,A,w in labels:
        x,X,T,U,V=coords(c,h,A,w)
        for s,t in [((A<<(8-h)),w),(((A+1)<<(8-h))-1,w+(1<<h)-1),((A+1)<<(8-h),w),(A<<(8-h),w+(1<<h))]:
            Xt=frac((c>>p)^row(s>>(p-a),a),4,B)
            Tt=1+frac((c%256)^t,8,E)
            b=1/Tt
            gap=f(T,U,V,b)-Tt*(x-Xt)**2
            assert (gap>0)==(s>>(8-h)==A and t>>h==w>>h)
            assert abs(gap)>delta
            n+=1
        for hh,AA in cols:
            _,Xq,_,Uq,Vq=coords(c,hh,AA,0)
            for b in (-2,-1):
                gap=f(T,U,V,b)-f(1+(x-Xq)/lam,Uq,Vq,b)
                assert gap==0 if (h,A)==(hh,AA) else gap<0
                n+=1
print('bank-2 strict predicates and exposure endpoints',n,flush=True)
# Check third test charts with actual lower XOR bits and cross-mask tails.
nt=0
for c,h,A in product((0,2731,4095),(1,2),(0,)):
    Pp=p-h-1
    for cp in (0,1,2**Pp-1):
        seen=set()
        for w3 in (0,4):
            y2=cp^((8+w3)<<(Pp-5))
            x,X,T,U,V=coords(c,h,A,y2<<(h+1))
            assert x not in seen
            seen.add(x)
            Y=(x-X)/lam
            D=4**g
            tw=D+frac(w3,g,4)*D
            K=F(1,E**4)/(tw*tw-4)
            for s3,t3 in product((0,1),range(8)):
                ys=cp^(s3<<(Pp-1))
                Ys=frac((c%256)^(ys<<(h+1)),p,E)
                tt=D+frac(t3,g,4)*D
                gap=K*(tw-tt/2)-(Y-Ys)**2/(2*tt)
                assert gap and (gap>0)==(s3==0 and t3//2==w3//2)
                nt+=1
print('bank-3 signs',nt,flush=True)
# General penalty domination at either phase separation.
for d in [delta,F(1,E**(8*(g+P)))]:
    assert 1>8*d+40*d**3 and d< F(1,100)
for l in (128,256,512,1024):
    N=1<<(18*l)
    for mid in (8,9):
        M=1
        args=[]
        for t in (12,mid,6):
            k=1<<(t*l)
            depth=(N//(k*M)).bit_length()-8
            active=depth//8
            assert N//256 < M*(1<<depth)*k<=N//128
            M*=active*(1<<(depth-2))
            args.append((depth,active))
        for j in (1,2):
            need=2*args[j][1]+(0 if j==2 and mid==9 else args[j][0])
            assert args[j-1][0]-args[j-1][1]-1>=need
        assert N//M*M>=N//2
        print('budget',l,mid,args)
