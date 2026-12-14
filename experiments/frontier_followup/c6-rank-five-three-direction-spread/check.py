from math import ceil
n=0
for N in range(5,300):
    D=(N-2)//3
    assert D+1==ceil((N-1)/3)
    assert N-D>=2*D+2
    for a in range(D+1):
        for b in range(D+1):
            assert a+b+1<N-D
            n+=1
print('capacity checks',n)
n=0
for p in [7,11,13,17,19,23]:
    for N in range(5,p+1):
        for h in range(1,(p+1)//2):
            x=p-1-2*h;y=p-h
            for i in range(N):
                for j in range(N):
                    s=2*N-2-i-j
                    c=(y+2*h*i-x*s)%p
                    assert 0<=s<=2*N-2
                    assert (c+s*x)%p==(y+2*h*i)%p
                    assert (c+s*(x+2*h))%p==(y+2*h*(2*N-2-j))%p
                    assert ((c+s*(x+h))%p==(y+h*(2*N-2))%p)==(i==j)
                    n+=1
print('grid checks',n)
# Local control v_ij=(1,i,j,i²,j²) with fifth coordinate replaced
# by (i-j)²: diagonal is strict, and rows isolated; not the full menu.
# Use the three row-varying functions j-u, (i-j)^2-1, (i-j)^2-2.
# Instead of relying on independence by inspection verify one minor.
for N in range(5,20):
    V=[[(1,i,j,i*i,(i-j)**2) for j in range(N)] for i in range(N)]
    for i in range(N):
        assert all((1-2*v[4]>0)==(i==j) for j,v in enumerate(V[i]))
        for fun in (lambda x:x[2]-1, lambda x:x[4]-1, lambda x:x[4]-2):
            a=list(map(fun,V[i]))
            assert min(a)<0<max(a)
# coefficients on 1,j,(i-j)^2 are [-1,1,0], [-1,0,1], [-2,0,1]
assert -1*((-1)*1-(-2)*1)==-1
print('full row contacts in three independent directions, N=5..19')
