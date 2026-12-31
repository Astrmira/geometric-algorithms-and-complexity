import itertools,math,json
from fractions import Fraction as F
m=6;k=4*m;b=k//2;g=7
h0=[10007,10009,10037,10039,10061,10067]
h=h0+h0[-2::-1]
theta=[0]
for i in range(k-1):theta.append(theta[-1]+(g if i%2==0 else h[i//2]))
f=[(i//2+i%2)%2 for i in range(k)]
assert all(theta[i]+theta[k-1-i]==theta[-1] and f[i]==f[k-1-i] for i in range(k))
def diffvector(i,j):
    z=[0]*(m+1)
    for t in range(i,j):
        if t%2==0:z[0]+=1
        else:
            q=t//2+1; q=min(q,b-q);z[q]+=1
    assert math.gcd(*z)==1
    return tuple(z)
groups={}
for i,j,l in itertools.combinations(range(k),3):
    A=theta[j]-theta[i];B=theta[l]-theta[j];d=math.gcd(A,B)
    groups.setdefault((A//d,B//d),[]).append((i,j,l))
for G in groups.values():
    i,j,l=G[0];L=diffvector(i,j);R=diffvector(j,l)
    assert all((diffvector(a,b),diffvector(b,c))==(L,R) for a,b,c in G)
points=list(itertools.product(range(k),repeat=2));lines={}
for i,j in itertools.combinations(range(len(points)),2):
    a,b=points[i];c,d=points[j];x,y=theta[a],theta[b];u,v=theta[c],theta[d]
    dx=u-x;dy=v-y;G=math.gcd(dx,dy);dx//=G;dy//=G
    line=(dy,-dx,dx*y-dy*x)
    lines.setdefault(line,set()).update((i,j))
hist={};pat={};checked=0
for line,S in lines.items():
    if len(S)<3:continue
    V=sorted((points[i] for i in S),key=lambda p:(theta[p[0]],theta[p[1]]))
    s=[theta[p[0]] if V[0][0]!=V[-1][0] else theta[p[1]] for p in V]
    u=[F(f[p[0]],64)+F(f[p[1]],256) for p in V]
    levels=sorted(set(u));assert len(levels)==2,(line,V,s,u)
    bits=''.join(str(levels.index(q)) for q in u);pat[(len(S),bits)]=pat.get((len(S),bits),0)+1
    hist[len(S)]=hist.get(len(S),0)+1
    assert len(S) in (4,k//2,k)
    if len(S)==k//2:assert all(bits[i]!=bits[i+1] for i in range(len(bits)-1))
    if len(S)==4:assert bits in ('0101','1010','0110','1001')
    if len(S)==k:assert all(bits[i]==str(f[i]) for i in range(k)) or all(bits[i]!=str(f[i]) for i in range(k))
    if len(S) in (4,k) and bits==bits[::-1]:assert all(s[i]+s[-i-1]==s[0]+s[-1] for i in range(len(s)))
    for j in range(len(s)-1):
        if u[j]!=u[j+1]:continue
        assert j>0 and j+2<len(s) and u[j-1]!=u[j] and u[j+2]!=u[j]
        assert s[j]-s[j-1]==s[j+2]-s[j+1]
        checked+=1
print(json.dumps(dict(theta=theta,letter_triples=math.comb(k,3),ratio_classes=len(groups),points=len(points),pair_lines=len(lines),rich_hist=hist,patterns=[(q[0],q[1],v) for q,v in sorted(pat.items())],symmetric_adjacent_checks=checked),sort_keys=True))
