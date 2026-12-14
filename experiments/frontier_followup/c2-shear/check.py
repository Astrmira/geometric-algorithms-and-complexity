"""Integer-only replay of the sheared constructor. Python 3, no dependencies."""
from math import prod

def digits(t,B):
    z=0
    for a in bin(t)[2:]:
        z=z*B+int(a)
    return z

def replay(k):
    N=2**k
    K=8**k
    D=K*8**k
    B=4096*D**2
    R=D*B**k
    us=[K*8**(j+1) for j in range(k)]
    H=prod(u*u+1 for u in us)
    A=[digits(i,B) for i in range(N)]
    Z=[digits(i,B*B) for i in range(N)]
    V=[]
    for i in range(N):
        x,y=H,0
        for j,u in enumerate(us):
            if i&(1<<(k-j-1)):
                a,b,c=u*u-1,2*u,u*u+1
                v,w=x*a-y*b,x*b+y*a
                assert v%c==w%c==0
                x,y=v//c,w//c
        assert x*x+y*y==H*H
        V.append((x,y))
    for i in range(N):
        for j in range(i):
            assert (A[i]-A[j])**2 < 2*(Z[i]-Z[j]) < 4*(A[i]-A[j])**2
    S=512*R*D**2*H
    T=R*S
    W=[S*K*z//(64*R) for z in Z]
    centres=[(S*A[t],T*x//H,T*y//H+W[t],t,s)
             for t in range(N) for s,(x,y) in enumerate(V)]
    signs=0
    hits=0
    for i in range(k+1):
        U=B**i
        h_inv=K*8**i
        # d = D*B^i/16, h=1/h_inv
        bound=(S*U//(16*h_inv))**2
        for u in range(0,N,2**i):
            for w in range(0,N,2**(k-i)):
                x,y=V[w]
                X=A[u]*S+S*U*(4*h_inv**2-1)//(64*h_inv**2)
                Y=S*U*U*x//(512*R*H)
                Zp=W[u]+S*U*U*y//(512*R*H)
                for cx,cy,cz,t,s in centres:
                    power=T*T-(cx-X)**2-(cy-Y)**2-(cz-Zp)**2
                    match=t>>i==u>>i and s>>(k-i)==w>>(k-i)
                    assert (power>0)==match
                    assert 4*abs(power)>bound
                    signs+=1
                    hits+=match
    assert signs==(k+1)*N**3 and hits==(k+1)*N**2
    print(k, signs, hits, N*(N-1)//2)

print("bits signs hits shear_pairs")
for k in range(1,7):
    replay(k)
