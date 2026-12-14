from itertools import combinations as choose
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def cross(x,y):
 a,b,c=x;d,e,f=y
 return b*f-c*e,c*d-a*f,a*e-b*d
P = [(22496262, -7103429, -18860323), (-18611799, 7451158, 1046397), (-9578434, -28068788, 33498060), (21232946, 6215046, 15356826), (17146781, -10876811, -16707330), (5415916, -18220921, 8179711), (43673553, 11477698, 29775872), (870141, 7798634, 4403223), (-14137626, 8648041, 866952), (5006989, 7009584, 6959508), (-26074734, 17854047, -5916454), (15453906, 5944092, 12383282), (8350758, -13181968, -5131130), (25341124, -6822722, -36341418), (9388375, 2254312, 10461448), (108552, 104365, 117585)]
from functools import lru_cache
from pathlib import Path
@lru_cache(None)
def orient(i,j,k,l):
 a,b,c=(sub(P[v],P[i]) for v in (j,k,l))
 z=dot(a,cross(b,c));assert z;return z>0
def pierce(e,t):
 i,j=e;a,b,c=t
 return orient(a,b,c,i)!=orient(a,b,c,j) and orient(i,j,a,b)==orient(i,j,b,c)==orient(i,j,c,a)
T=list(choose(range(16),3))
D={t:i+1 for i,t in enumerate(T)}
F=[tuple(D[t] for t in choose(f,3))for f in choose(range(16),5)]
neg=set()
for t in T:
 for e in choose(range(16),2):
  if set(e).isdisjoint(t) and pierce(e,t):
   for x in range(16):
    if x not in e+t:
     neg.add(tuple(sorted((-D[t],-D[tuple(sorted(e+(x,)))]))))
F+=sorted(neg)
print('cover',4368,'crossing conflicts',len(neg))
U=[619, 648, 653, 686, 689, 693, 726, 727, 738, 743, 748, 772, 781, 789, 809, 815, 822, 824, 825, 833, 836, 840, 854, 884, 900, 963, 966, 969, 970, 975, 987, 1157, 1164, 1171, 1175, 1377, 1379, 1380, 1391, 1417, 1564, 1662, 1663, 1674, 1734, 1748, 1760, 1785, 1786, 1789, 1792, 1841, 1842, 1865, 1866, 1887, 1888, 1890, 1907, 1909, 1912, 1928, 1936, 1963, 2215, 2234, 2250, 2266, 2281, 2294, 2431, 2436, 2444, 2480, 2483, 2506, 2526, 2529, 2533, 2534, 2600, 2652, 2654, 2695, 2711, 2735, 2744, 2779, 2800, 2847, 2866, 2948, 2955, 2967, 2971, 2975, 3093, 3094, 3110, 3125, 3221, 3241, 3244, 3265, 3435, 3450, 3465, 3492, 3606, 3659, 3672, 3676, 3736, 3755, 3760, 3856, 3874, 4076, 4098, 4099, 4118, 4120, 4140, 4162, 4175, 4186, 4202, 4240, 4275, 4290, 4379, 4488, 4498, 4534, 4540, 4742, 4745, 4764, 4784, 4799, 4828]
assert len(U)==len(set(U))==141 and min(U)>=561 and max(U)<561+4368
C=[list(F[x-561])+[i+561] for i,x in enumerate(U)]
V=set(abs(x) for r in C for x in r)
C.extend(r for r in sorted(neg) if all(-x in V for x in r))
for i in range(len(U)):
 a=i+561; c=561+len(U)+6*i
 C.append([-a,c])
 if i:
  for l in range(6): C.append([6-c-l,c+l])
  for l in range(5): C.append([-a,6-c-l,c+l+1])
  C.append([-a,1-c])
print('variables',c+5,'clauses',len(C))
assert (len(F),len(neg),len(C),c+5)==(4368+17886,17886,14837,1547)
assert len(C)-141-(1+140*13)==12875
assert len(set(map(tuple,C)))==len(C)
assert all(len(set(map(abs,r)))==len(r) and all(1<=abs(x)<=1547 for x in r) for r in C)
# Replay
from pysat.solvers import Solver
import subprocess,tempfile
with Solver(name='g4',bootstrap_with=C,with_proof=True) as solver:
 assert not solver.solve()
 proof=[line for line in solver.get_proof() if not line.startswith("d ")]
with tempfile.TemporaryDirectory() as d:
 exe=d+'/verify'
 subprocess.run(['g++','-std=c++17','-O3',str(Path(__file__).with_name('verify.cpp')),'-o',exe],check=True)
 data=str(len(C))+'\n'+''.join(' '.join(map(str,r))+' 0\n' for r in C)+'\n'.join(proof)+'\n'
 from hashlib import sha256
 print("CNF SHA256",sha256(data.splitlines(keepends=True)[0].encode()+''.join(data.splitlines(keepends=True)[1:len(C)+1]).encode()).hexdigest(),flush=True)
 print("RUP SHA256",sha256(('\n'.join(proof)+'\n').encode()).hexdigest(),flush=True)
 subprocess.run([exe],input=data,text=True,check=True)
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
_,Tphys=traces(P)
missing=holes(Tphys)
sel=list(choose(range(16),5))
assert len(missing)==7 and all(561+sel.index(x) in U for x in missing)
print('physical candidate:',len(Tphys),'triples, misses exactly',len(missing),'all in test panel')
