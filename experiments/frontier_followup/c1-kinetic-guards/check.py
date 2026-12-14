from fractions import Fraction as F
for d in range(4,16):
    l=(d+1)//2
    D=4**d
    B=4096*D*D
    def A(u):return sum((u>>j&1)*B**j for j in range(d))
    def T(h):return (4*D-4*4**(d-h))//3
    def L(h,t,a,b):return F(-4*B**(2*h)*(a*t+b),4*t*t-16**(d-h))
    n=0
    for j in range(l,d):
        for h in range(l,j):
            s=4**(d-h)
            assert T(h)-4*s>=D and T(h)<T(j)
            for a,b in [(0,1),(1,-T(h)),(1,0)]:
                assert F(-2*B**(2*h)*(a*T(h)+b),D**2)>L(j,T(j),a,b)
            for a,b in [(0,-1),(1,-T(h)-1),(1,-100*D)]:
                if h==l:assert L(h,T(h)-4*s,a,b)>L(l,T(l),a,b)
                else:assert F(B**(2*h)*(-a*T(h)-b+4*a*s),2*D**2)>L(l,T(l),a,b)
            for u in range(0,2**d,2<<j):
                positions=[A(w)+B**h//16 for w in range(u,u+(2<<j),2<<h)]
                assert len(positions)==2**(j-h)
                assert A(u)<=min(positions)<=max(positions)<A(u)+B**(j+1)
                n+=len(positions)
    print(d,n)
