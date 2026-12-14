from itertools import product
from random import Random
R=Random(173)
def partition(j,r,end):
 i=j+1;blocks=[]
 while i<=end:
  if i==r+1:i+=1;continue
  cap=min(r,end) if i<=r else end
  g=1
  while i%(2*g)==0 and i+2*g-1<=cap and (i>r or i-j>=2*g):g*=2
  blocks.append((i,i+g-1,i<=r));i+=g
 assert len(blocks)<=16*end.bit_length()+16
 assert [v for f,e,_ in blocks for v in range(f,e+1)]==[v for v in range(j+1,end+1) if v!=r+1]
 return blocks
count=0
for end in range(65):
 for r in range(-1,end+2):
  for j in range(end+1):partition(j,r,end);count+=1
def width(S):
 S=set(S)
 return sum(not any(b!=a and b.startswith(a) for b in S) for a in S)
def words(l):return [''.join(x) for x in product('01',repeat=l)]
d=6;V=words(d)
wide=narrow=queries=0
for rep in range(4):
 U=[[(x,y) for x in words(d-i) for y in words(i) if R.random()<(.2+.25*rep)] for i in range(d+1)]
 for a in range(d+1):
  l=[max(0,d-i-a) for i in range(d+1)]
  C=[sorted(set((x[:l[i]],y) for x,y in U[i])) for i in range(d+1)]
  for step in range(700):
   s=R.choice(V);t=R.choice(V)
   hits=[(s[:l[i]],t[:i]) in C[i] for i in range(d+1)]
   if not any(hits):continue
   w=[width(y for k in range(i+1,d+1) for x,y in C[k] if x==s[:l[k]] and y.startswith(t[:i])) for i in range(d+1)]
   assert w==sorted(w,reverse=True)
   r=max((i for i,x in enumerate(w) if x>=4),default=-1)
   j=hits.index(True);queries+=1
   for f,e,iswide in partition(j,r,d):
    root=[];lists=[];matched=[]
    order=range(f,e+1) if iswide else range(e,f-1,-1)
    for i in order:
     for x,y in C[i]:
      if iswide:
       if y!=t[:i] or not x.startswith(s[:l[e]]):continue
       if not any(xx.startswith(x) and y.startswith(yy) for k in range(f-(e-f+1)+1) for xx,yy in C[k]):continue
       if width(yy for k in range(e+1,d+1) for xx,yy in C[k] if yy.startswith(y) and x.startswith(xx))<4:continue
       word=x;wide+=1
      else:
       if x!=s[:l[i]] or not y.startswith(t[:f-1]):continue
       if width(yy for k in range(i,e+1) for xx,yy in C[k] if x.startswith(xx) and yy.startswith(y[:f-1]))>3:continue
       word=y;narrow+=1
      c=next((p for p,z in enumerate(root) if z.startswith(word)),len(root))
      if c==len(root):root.append(word);lists.append([])
      assert len(root)<=(7 if iswide else 3)
      m=(s.startswith(x) and t.startswith(y))
      if m:matched.append(i)
      lists[c].append(m)
    assert sorted(matched)==[i for i in range(f,e+1) if hits[i]]
    for L in lists:assert L==sorted(L)
assert min(wide,narrow)>0
print('dyadic covers',count,'nonempty queries',queries,'wide activations',wide,'narrow activations',narrow)
