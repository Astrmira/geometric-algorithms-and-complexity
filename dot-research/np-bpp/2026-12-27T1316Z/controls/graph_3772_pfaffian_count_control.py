#!/usr/bin/env python3
"""Fixed abstract finite-field control: no raw inventory or target labels."""
import itertools, random, json, hashlib
P=101
SEED=20261227
CASES=40
rng=random.Random(SEED)
def det(M):
    A=[r[:] for r in M]; n=len(A); d=1
    for i in range(n):
        k=next((k for k in range(i,n) if A[k][i]%P),None)
        if k is None:return 0
        if k!=i:A[i],A[k]=A[k],A[i];d=-d
        a=A[i][i]%P;d=d*a%P; iv=pow(a,-1,P)
        for j in range(i+1,n):
            b=A[j][i]*iv%P
            for l in range(i+1,n):A[j][l]=(A[j][l]-b*A[i][l])%P
    return d%P
def pf_elim(M):
    A=[r[:] for r in M]; ans=1
    while A:
        n=len(A); k=next((j for j in range(1,n) if A[0][j]%P),None)
        if k is None:return 0
        if k!=1:
            A[1],A[k]=A[k],A[1]
            for row in A:row[1],row[k]=row[k],row[1]
            ans=-ans
        a=A[0][1]%P;ans=ans*a%P;iv=pow(a,-1,P)
        A=[[(A[i][j]+(A[1][i]*A[0][j]-A[0][i]*A[1][j])*iv)%P
            for j in range(2,n)] for i in range(2,n)]
    return ans%P
def pf_recursive(M):
    if not M:return 1
    n=len(M); s=0
    for j in range(1,n):
        if M[0][j]%P:
            idx=[k for k in range(1,n) if k!=j]
            s+=(-1)**(j+1)*M[0][j]*pf_recursive([[M[a][b] for b in idx] for a in idx])
    return s%P
def inv_matrix(M):
    n=len(M);A=[[(x%P) for x in r]+[int(i==j) for j in range(n)] for i,r in enumerate(M)]
    for i in range(n):
        k=next(k for k in range(i,n) if A[k][i])
        A[i],A[k]=A[k],A[i]; z=pow(A[i][i],-1,P);A[i]=[v*z%P for v in A[i]]
        for j in range(n):
            if i!=j:
                z=A[j][i]; A[j]=[(a-z*b)%P for a,b in zip(A[j],A[i])]
    return [r[n:] for r in A]
def matvec(A,v):return [sum(a*b for a,b in zip(r,v))%P for r in A]
def poly_eval(poly,z):
    return sum(v*pow(z[0],e[0],P)*pow(z[1],e[1],P) for e,v in poly.items())%P
results=[]; total_grid=total_bases=total_symbolic=total_coeff=collisions=recursive_checks=0
for case in range(CASES):
    D=2 if case%2==0 else 4; L=3+case%3
    A=[[rng.randrange(P) if rng.random()>.2 else 0 for _ in range(2*L)] for _ in range(D)]
    counts=[[rng.randrange(3),rng.randrange(3)] for _ in range(L)]
    # Count coordinate 0 on unselected lines; coordinate 1 on selected lines.
    tau=[rng.randrange(P) for _ in range(L)]
    pins=[rng.choice([0,0,0,1,-1]) for _ in range(L)] # 1 selected, -1 unselected
    poly={}; support=set(); valid_bases=0
    for B in itertools.combinations(range(L),D//2):
        Bs=set(B)
        if any((p==1 and l not in Bs) or (p==-1 and l in Bs) for l,p in enumerate(pins)):continue
        cols=[j for l in B for j in (2*l,2*l+1)]
        coef=det([[r[j] for j in cols] for r in A])
        if not coef:continue
        valid_bases+=1
        e=(sum(counts[l][0] for l in range(L) if l not in Bs),sum(counts[l][1] for l in Bs))
        support.add(e)
        coef=coef*(-1)**(D*(D-1)//2)
        for l in range(L):
            if l not in Bs:coef=coef*tau[l]%P
        poly[e]=(poly.get(e,0)+coef)%P
    def matrix(z0,z1):
        n=D+2*L; M=[[0]*n for _ in range(n)]
        for i in range(D):
            for j in range(2*L):
                l=j//2
                x=0 if pins[l]==-1 else A[i][j]*(pow(z1,counts[l][1],P) if j%2==0 else 1)%P
                M[i][D+j]=x;M[D+j][i]=-x%P
        for l in range(L):
            x=0 if pins[l]==1 else tau[l]*pow(z0,counts[l][0],P)%P
            j=D+2*l;M[j][j+1]=x;M[j+1][j]=-x%P
        return M
    max0=sum(x[0] for x in counts);max1=sum(x[1] for x in counts)
    grid=[]
    for z0 in range(max0+1):
        row=[]
        for z1 in range(max1+1):
            M=matrix(z0,z1); val=pf_elim(M)
            assert val==poly_eval(poly,(z0,z1)),(case,z0,z1,val,poly)
            if z0==0 and z1==0 or z0==max0 and z1==max1:
                assert val==pf_recursive(M),(case,'recursive');recursive_checks+=1
            row.append(val);total_grid+=1
        grid.append(row)
    I0=inv_matrix([[pow(i,j,P) for j in range(max0+1)] for i in range(max0+1)])
    I1=inv_matrix([[pow(i,j,P) for j in range(max1+1)] for i in range(max1+1)])
    z1coeff=[matvec(I1,row) for row in grid]
    interp={}
    for j in range(max1+1):
        for i,v in enumerate(matvec(I0,[r[j] for r in z1coeff])):
            assert v==poly.get((i,j),0),(case,'interpolation',i,j)
            if v:interp[(i,j)]=v
    assert set(interp)<=support
    misses=support-set(interp)
    total_bases+=valid_bases;total_symbolic+=len(support);total_coeff+=len(interp);collisions+=len(misses)
    results.append({'case':case,'D':D,'L':L,'pins':pins,'counts':counts,'valid_bases':valid_bases,'symbolic_support':len(support),'sampled_support':len(interp),'misses':[list(e) for e in sorted(misses)],'grid':(max0+1)*(max1+1)})
out={'scope':'abstract finite-field kernel, not raw or performance benchmark','p':P,'seed':SEED,'cases':CASES,'grid_evaluations':total_grid,'recursive_checks':recursive_checks,'valid_bases':total_bases,'symbolic_support_total':total_symbolic,'sampled_support_total':total_coeff,'tau_collisions':collisions,'false_positives':0,'results':results}
print(json.dumps({k:v for k,v in out.items() if k!='results'},sort_keys=True))
with open('graph_3772_pfaffian_count_control_result.json','w') as f:json.dump(out,f,sort_keys=True,indent=2)
