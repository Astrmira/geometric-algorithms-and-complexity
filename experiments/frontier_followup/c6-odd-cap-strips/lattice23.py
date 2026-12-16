"""Concrete hexagonal-strip witnesses at cap 23, b=0, m even."""
from collections import Counter, defaultdict
from itertools import combinations
from check import tree

def witness(a,b,t):
    assert a in (2,3,4) and b in (2,4) and t>=2
    m = a+b+6*(t+2)
    rings = [[6*j+i for i in range(6)] for j in range(t+2)]
    faces, pairs = [], []
    def pair(x,y):
        pairs.append(tuple(sorted((x,y))))
    for L,U in zip(rings,rings[1:]):
        for i in range(6):
            j = (i+1)%6
            faces.extend([(L[i],L[j],U[i]),(L[j],U[i],U[j])])
    def end(X,Y,start,s):
        C = list(range(start,start+s))
        if s==2:
            for i in range(6):
                faces.append((X[i],X[(i+1)%6],C[i//3]))
            for i in (0,3):
                faces.append((X[i],*C))
                pair(X[i],Y[i])
                pair(X[i+1],X[i+2])
                pair(Y[i+1],Y[i+2])
            pair(*C)
        elif s==3:
            assert X==rings[0]
            for i in range(6):
                faces.append((X[i],X[(i+1)%6],C[i//2]))
                if i%2==0:
                    faces.append((X[i],C[i//2-1],C[i//2]))
                else:
                    pair(X[i],C[i//2])
            faces.append(tuple(C))
            pair(0,6)
            pair(4,9)
            pair(10,11)
        else:
            # Rim edges indexed 0,...,5 belong to inner hubs 0,0,1,2,2,3.
            seq = (0,0,1,2,2,3)
            for i in range(6):
                faces.append((X[i],X[(i+1)%6],C[seq[i]]))
                if seq[i-1]!=seq[i]:
                    faces.append((X[i],C[seq[i-1]],C[seq[i]]))
            faces.extend([(C[0],C[1],C[3]),(C[1],C[2],C[3])])
            pair(X[1],C[0])
            pair(X[4],C[2])
            pair(C[1],C[3])
            pair(X[2],X[3])
            pair(X[5],X[0])
            for i in (0,2,4):
                pair(Y[i],Y[i+1])
    end(rings[0],rings[1],m-a-b,a)
    end(rings[-1],rings[-2],m-b,b)
    for X in rings[2:-2]:
        for i in (0,2,4):
            pair(X[i],X[i+1])
    deg = tree.count_sphere(faces)
    assert Counter(deg.values())=={5:12,6:m-12}
    assert sorted(x for e in pairs for x in e)==[i for i in range(m) if a!=3 or i not in (2,7,8)]
    assert all(deg[x]==deg[y] for x,y in pairs)
    pairs = set(pairs)
    expanded = []
    v = m
    for f in faces:
        if a==3 and set(f) in ({2,7,8},{1,2,7},{7,8,13}):
            if set(f)=={2,7,8}:
                val = {x:0 for x in f}
            elif set(f)=={1,2,7}:
                val = {x:2+int(x==2) for x in f}
            else:
                val = {x:2+int(x!=13) for x in f}
            tri,v = tree.patch(f,val,v)
            expanded.extend(tri)
            continue
        r = v
        v += 1
        for e in tree.boundary(f):
            x,y = e
            length = 1
            if e in pairs:
                pairs.remove(e)
                length = 4 if deg[x]==5 else 0
            prev = r
            for _ in range(length):
                expanded.extend([(x,prev,v),(y,prev,v)])
                prev = v
                v += 1
            expanded.append((x,y,prev))
    assert not pairs
    D = tree.count_sphere(expanded)
    assert all(D[i]==23 for i in range(m))
    assert all(D[i]<=6 for i in range(m,v))
    stars = defaultdict(list)
    for i,f in enumerate(expanded):
        for x in f:
            stars[x].append(i)
    W = len({p for star in stars.values() for p in combinations(star,2)})
    assert len(expanded)==12+17*m and 2*W==84+543*m-m%2
    return m,len(expanded),W

if __name__=='__main__':
    for t in (2,3,5,11):
        for a,b in ((2,2),(3,2),(2,4),(3,4),(4,4)):
            print('cap 23, b=0: m,k,W =',witness(a,b,t))
