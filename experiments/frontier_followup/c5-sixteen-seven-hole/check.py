from itertools import combinations as choose
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def cross(x,y):
 a,b,c=x;d,e,f=y
 return b*f-c*e,c*d-a*f,a*e-b*d
def traces(P):
    E=set();T=set();A=set(range(len(P)))
    for I in choose(A,4):
        p=P[I[0]]
        x,y,z=(sub(P[i],p) for i in I[1:])
        u,v,w=cross(y,z),cross(z,x),cross(x,y)
        h=dot(x,u);assert h
        b=tuple(dot(x,x)*a+dot(y,y)*c+dot(z,z)*d for a,c,d in zip(u,v,w))
        inside=[]
        for i in A.difference(I):
            r=sub(P[i],p)
            f=(dot(b,r)-dot(r,r)*h)*h
            assert f
            if f>0:inside.append(i)
        n=len(inside)
        for l,out in [(2,E),(3,T)]:
            if n<=l:
                for c in choose(I,l-n):out.add(tuple(sorted(inside+list(c))))
    return E,T
def holes(T,n=16,h=5):return [s for s in choose(range(n),h) if T.isdisjoint(choose(s,3))]
P = [(22496262, -7103429, -18860323), (-18611799, 7451158, 1046397), (-9578434, -28068788, 33498060), (21232946, 6215046, 15356826), (17146781, -10876811, -16707330), (5415916, -18220921, 8179711), (43673553, 11477698, 29775872), (870141, 7798634, 4403223), (-14137626, 8648041, 866952), (5006989, 7009584, 6959508), (-26074734, 17854047, -5916454), (15453906, 5944092, 12383282), (8350758, -13181968, -5131130), (25341124, -6822722, -36341418), (9388375, 2254312, 10461448), (108552, 104365, 117585)]
E,T=traces(P)
F=holes(T)
print("pairs",len(E),"triples",len(T),"misses",len(F),"six misses",len(holes(T,h=6)))
assert len(E)==85 and len(T)==208 and len(F)==7 and not holes(T,h=6)
for x in F: print(*x)
def missing(i):
    _,t=traces(P[:i]+P[i+1:])
    return len(holes(t,n=15))
a=[missing(i) for i in range(16)]
print("five-misses after deletion",*a)
assert min(a)>=1
