"""Exact physical-ball replay of the outward-shift construction."""
from math import isqrt
def gap(i,k,C,L):
    return 16*max(1,L)*(1 if i and i%3==0 else C)*(4**(i+1) if i%3==2 else 1)*(k if i==k-1 and k%3==0 else 1)
def build(k):
    n = 1 << k
    C = 2048*k
    L, G = [0], []
    for i in range(k):
        G.append(gap(i,k,C,L[i]))
        L.append(2*L[i]+G[i])
    A = [sum((L[i]+G[i]) for i in range(k) if s>>i&1)
         for s in range(n)]
    M = 2*k*n
    T = [M+sum((k+i)*(1<<i) for i in range(k) if t>>i&1)
         for t in range(n)]
    H = 64*M*M
    R = 1024*M*k*C*n*n*max(1,L[k])
    # common integer denominator H*2*M^2*R
    B = H*2*M*M*R
    centers = [(B*a,B*R*t//M,-B*R*t*t//(2*M*M)) for a in A for t in T]
    queries = [(x,y,z,y*y+z*z) for x,y,z in centers]
    rows = []
    for i in range(k+1):
        U = 1<<i
        V = n//U
        theta = C*U*U*max(1,L[i])*(k if i==k else 1)
        for u in range(0,n,U):
            sign = 1 if u//U%2 else -1
            if i%3!=1: sign=-sign
            edge = A[u+U-1] if sign == 1 else A[u]
            for w in range(0,n,V):
                p = T[w]+T[w+V-1]
                d = T[w+V-1]-T[w]+V
                h = isqrt((p*p-d*d)*(H//(2*M))**2)
                if i and i%3==0:
                    theta = (G[i-1]*H+2*h-1)//(2*h)
                    x = (A[u+U//2-1]+A[u+U//2])*(B//2)
                else:
                    x = edge*B+sign*theta*h*(B//H)
                y = theta**2*p*(B//(2*M*R))
                z = theta**2*(B//R)
                rows.append((x,y,z,i,u,w))
    return A,queries,rows
for k in range(1,7):
    A,queries,rows=build(k)
    n=1<<k
    for x,y,z,i,u,w in rows:
        for j,(a,b,c,r2) in enumerate(queries):
            s,t=divmod(j,n)
            hit=(u<=s<u+(1<<i) and w<=t<w+(n>>i))
            delta=r2-(x-a)**2-(y-b)**2-(z-c)**2
            assert delta != 0 and (delta>0)==hit
    print(k,len(rows),len(queries),len(rows)*len(queries))
for k in (32,128,256,512):
    C=2048*k
    L=0
    for i in range(k):
        L=2*L+gap(i,k,C,L)
    print(k,(L//(16*C)).bit_length(), k*k//3)
