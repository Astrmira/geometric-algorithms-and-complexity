from fractions import Fraction as Q

def dot(a,b):
    return sum(x*y for x,y in zip(a,b))

def solve(A,b):
    T=[list(a)+[z] for a,z in zip(A,b)]
    for j in range(len(b)):
        i=next(i for i in range(j,len(b)) if T[i][j])
        T[j],T[i]=T[i],T[j]
        c=T[j][j]
        T[j]=[x/c for x in T[j]]
        for i in range(len(b)):
            if i==j: continue
            c=T[i][j]
            T[i]=[z-c*w for z,w in zip(T[i],T[j])]
    return [r[-1] for r in T]

def verify(k):
    m=A=4*k*k
    eps=Q(1,100*A)
    lam=Q(1,10**27)
    P={}
    for i in range(m):
        u=1+eps*i/m
        Y=(2*u**3/3,u**4/6)
        V=(2*u*u,2*u**3/3)
        for b in range(1,k+1):
            B=(2*A/eps,2*A/eps+A) if b==k else (0,0)
            p=(u+lam*b,*[lam**2*(yn+lam*b*vn+lam**2*bn) for yn,vn,bn in zip(Y,V,B)])
            P[i,b]=((*p,Q(1)),dot(p,p))
    total=checks=0
    matching=[]
    for a in range(1,k):
        count=0
        d=k-a
        for i in range(m):
            j=m+d*d-i
            if not (i<j<m):continue
            U={(i,a),(i,k),(j,a),(j,k)}
            M,b=zip(*(P[u] for u in sorted(U)))
            sol=solve(M,b)
            for u,(x,y) in P.items():
                r=y-dot(x,sol)
                assert (r==0 if u in U else r>0),(k,a,i,j,u,r)
                checks+=1
            count+=1
        assert count==(m-d*d-1)//2
        total+=count
        matching.append(count)
    print(f'k={k} m={m} matchings={matching} tetrahedra={total} power_checks={checks}')

for k in (2,3,4):
    verify(k)
