from itertools import combinations
import sys
H=list(map(int,open(sys.argv[1]).read().split()[1:]))
assert len(H)==16
T=sorted(set(map(int,open(sys.argv[2]).read().split())))
G=[65535^(1<<i)^h for i,h in enumerate(H)]
def bits(m):
 return [i for i in range(16) if m>>i&1]
def conn(m):
 if not m:return True
 f=m&-m;seen=0
 while f:
  v=f&-f;seen|=v;f=(f|G[v.bit_length()-1])&m&~seen
 return m==seen
assert H[5]>>12&1
s=(1<<3)|(1<<5)|(1<<9)
for i in (3,9):assert ((1<<5)|(1<<12)|(1<<i)) in T
C=[]
for m in range(65536):
 if m&s!=s:continue
 d=[(m&G[i]).bit_count() for i in bits(m)]
 if min(d)<3 or sum(d)>6*len(d)-12:continue
 C.append(m)
print(len(T),len(C))
C=[m for m in C if all(conn(m&t) for t in T)]
assert C==[12842]
for m in C:
 e=sum((m&G[i]).bit_count() for i in bits(m))//2
 f=0
 for a in range(1,65536):
  if a&m==a and conn(a) and conn(m^a) and all((a&G[i]).bit_count()==2 for i in bits(a)):f+=1
 expect=2+e-m.bit_count()
 print(m,bits(m),e,f,expect)
 assert f!=expect
