from collections import defaultdict
from itertools import product

# Elementary small incidence model; use 3 coarse levels and 2 fine levels.
def table(p,levels):
    return [(i,a,b) for i in levels for a in range(0,1<<(p-i),2) for b in range(0,1<<i,2)]
def rows(p,i,a,b):
    return tuple((x,y) for x in range(a<<i,(a+1)<<i) for y in range(b<<(p-i),(b+1)<<(p-i)))
d,g=8,4
coarse=table(d,[5,6,7])
fine=table(g,[2,3])
m,n=len(coarse),len(fine)
weights=[2,1]
r=[defaultdict(int) for _ in weights]
p=[defaultdict(set) for _ in weights]
def L(h,a):
    z=1
    for j in range(h):z|=((a>>j)&1)<<(2*j+1)
    return z
inc={}
for i,u,b in coarse:
    for j,a,t in fine:
        group=(i,u,b,j,a,t)
        mask=(b>>1)^(L(g-j,a)<<(i-1-2*(g-j)))
        key=(i,u,mask)
        p[0][i,u,b].add(group)
        p[1][key].add(group)
        inc[group]=[rows(d,i,u,b),tuple((key,q) for q in rows(g,j,a,t))]
        for a0 in (0,1):
            for row in inc[group][a0]:r[a0][row]+=1
assert all(len(S)==n for parts in p for S in parts.values())
alive=set(inc)
for group in list(sorted(inc))[:7]:
    alive.remove(group)
    for a0,bank in enumerate(inc[group]):
        for row in bank:r[a0][row]-=1
print("after external deletion",len(alive))
def failed(group):
    return any(2*sum(r[a0][row]>=weights[a0] for row in bank)<len(bank) for a0,bank in enumerate(inc[group]))
while True:
    kill={group for group in alive if failed(group)}
    for parts in p:
        for S in parts.values():
            if 0<8*len(S&alive)<=n:kill.update(S&alive)
    if not kill:break
    for group in kill:
        for a0,bank in enumerate(inc[group]):
            for row in bank:r[a0][row]-=1
    alive-=kill
assert alive and not any(failed(group) for group in alive)
print('toy groups, survivors',m*n,len(alive))
for s in [64,128,256,512,1024]:
    N=1<<(3*s)
    K,k=1<<(2*s),1<<s
    d=(N//K).bit_length()-7
    m=(d-d//2-1)*(1<<(d-2))
    g=(N//(k*m)).bit_length()-7
    n=min(g//2,d//4)*(1<<(g-2))
    q=N//(m*n)
    assert 2*q*m*n>=N
    assert 16*(K*(1<<d)+k*m*(1<<g))<=m*n*q
    assert 64*K*(1<<d)<=N and 64*k*m*(1<<g)<=N
    print('endpoint logN,d,g',3*s,d,g)
