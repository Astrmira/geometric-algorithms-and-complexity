from itertools import product, permutations, combinations
from pathlib import Path
import sys
sites = """
0 0 0 0 -62
0 1 -35 -58 26
0 2 -6 -36 14
0 3 6 36 14
0 4 35 58 26
2 0 0 0 -42
2 1 18 -39 -16
2 2 -141 -200 104
2 3 141 200 104
2 4 -18 39 -16
1 0 0 0 21
1 3 -110 -6 -19
1 1 -46 19 -66
1 4 46 -19 -66
1 2 110 6 -19
"""
if len(sys.argv)>1:
    assert Path(sys.argv[1]).read_text().splitlines()[:15]==sites.strip().splitlines()
p=5
P = {(x,(-2 if x==1 else 1)*y%p):tuple(w) for x,y,*w in (map(int,line.split()) for line in sites.strip().splitlines())}
assert len(P)==15
def D(a,b):
    return sum((i-j)**2 for i,j in zip(P[a],P[b]))
good=[]
for pi in permutations(range(3)):
    for a,b,c in product(range(1,p),range(p),range(p)):
        f={(x,z):(pi[x],(a*z+(b,c,-b-c)[x])%p) for x,z in P}
        if all(D(u,v)==D(f[u],f[v]) for u,v in combinations(P,2)):
            good.append((pi,a,b,c))
assert good==[((0,1,2),a,0,0) for a in (1,4)]
print("p5 induced site symmetry group of the menu:",good)
def signed(x,p):
    return (x+p//2)%p-p//2
def vector(x,y,p):
    return (1 if y>0 else -1)*(4*abs(y)+(-1,8*p,1)[x])
total=0
for p in range(3,102,2):
    n=p//2
    for i,j in product(range(-n,n+1),repeat=2):
        k=signed(i+j,p)
        labels=[(x,y) for x,y in enumerate((i,k,j)) if y]
        if len(labels)<2:continue
        slopes=[(1 if y>0 else -1,vector(x,y,p)) for x,y in labels]
        assert any(all(v*(b-a*t)>0 for a,b in slopes) for v in (-1,1) for t in [0]+[abs(b)+1 for a,b in slopes])
        total+=1
print('angular controls',total)
