from prior import *
from collections import Counter
from math import comb
import random
words=range(27)
def cross(a,b):
 A,B=W[a],W[b]
 return A[0]==B[0]and A[2]==B[2]and A[1]!=B[1]
P14=lambda a,b:W[a][0]==W[b][0] and W[a][1]!=W[b][1] and W[a][2]!=W[b][2]
P03=lambda a,b:W[a][2]==W[b][2] and W[a][0]!=W[b][0] and W[a][1]!=W[b][1]
R0=set(T)
for a,b in product(words,repeat=2):
 assert ((a,27+a,81+b)in R0)==cross(a,b)
 assert ((27+a,81+b,108+b)in R0)==cross(a,b)
 assert ((a,27+a,108+b)in R0)==P14(a,b)
 assert ((a,81+b,108+b)in R0)==P03(a,b)
def Q9(L,R,I,J):
 assert I<=L and J<=R
 e=len(L)+len(R);m=len(I)+len(J)
 al=len(L)-len({W[i][1:]for i in L});ar=len(R)-len({W[i][:2]for i in R})
 X=sum(cross(a,b)for a in I for b in J)
 C=sum(P14(a,b)for a in I for b in R)+sum(P03(a,b)for a in L for b in J)
 Z=m-len({(W[i][0],W[i][2])for i in I|J})
 return 2054+16*e+20*m-4*(al+ar+X+C)-2*Z
rng=random.Random(314159); ct=Counter()
for k in range(8000):
 m=1+k%4; inn=rng.sample(range(54),m)
 I={v for v in inn if v<27};J={v-27 for v in inn if v>=27}
 rest=rng.sample([i for i in range(54)if i not in inn],9-2*m)
 L=I|{v for v in rest if v<27};R=J|{v-27 for v in rest if v>=27}
 O=sorted(L)+[27+i for i in I]+[81+j for j in J]+[108+i for i in R]
 assert len(set(O))==9 and Q9(L,R,I,J)==calc(O)
 ct[m]+=Q9(L,R,I,J)>=2200
def one():
 # With one paired inner on the left fixed word000, two right ab fibers have one allowed c;
 # seven have all three. Left root fiber used, eight free bc fibers have three options each.
 return 54*sum(comb(8,7-r)*3**(7-r)*sum(comb(2,j)*comb(7,r-j)*3**(r-j)for j in range(3)if 0<=r-j<=7)for r in range(8))
print('729 pair/roster identities; 8000 exact projected charges; one-inner necessary label sets',one(),'; deterministic stress passing counts',dict(sorted(ct.items())))
