WORDS=["ABAZACADAEAFAGAHAIAIHGFEDCZBJBKBLBMBMLKZ[Z[KJCNCOCPCPONJDQDRDSDSRQJETEUEUTJFVFVJVTQNKGWGWKWNWQWTROLHXHXLXOXRXTXWVUSP[MIYIYMY[YPYSYUYVYWYXY","ABAZ\\ZACADAEAFAGAHAIAIHGFEDCZBJBKBLBMBMLKZ[Z[KJC\\N\\NCOCPCPONJDQDRDSDSRQJETEUEUTJFVFVJVTQNKGWGWKWNWQWTROLHXHXLXOXRXTXWVUSP[MIYIYMY[YPYSYUYVYWYXY","ABAZACADAEAFAGAHAIAIHGFEDCZBJBKBLBMBMLKZ\\Z[Z[\\KJCNCOCPCPONJDQDRDSDSRQJETEUEUTJFVFVJVTQNKGWGWKWNWQWTRO\\LHXHXLX\\XOXRXTXWVUSP[MIYIYMY[YPYSYUYVYWYXY","ABACADAEAFAGAHAHGFEDCBIBJBKBLBLKJICMCNCOCONMPMIDQDRDRQIESESISQMJFTFTJTMTQNKGUGUKUNUQUTSRPOLHVHVLVOVPVRVSVTVUV","ABACADAEAFAGAHAIAIHGFEDCBJBKBLBMBMLKJCNCOCPCPONDQDQNJERESESRJFTFTJTRNKGUGUKUNUROLHVHVLVOVRVUTSQPMIWIWMWPWQWSWTWUWVW"]
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import random,json
C=Counter()
def mul(a,b):
 p=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):p[i+j]+=x*y
 return p
def ev(p,t):
 v=F(0)
 for a in p[::-1]:v=v*t+a
 return v
def add(p,q):
 return [(p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(max(len(p),len(q)))]
def proj(W,a,b):
 rr=[]
 for i,x in enumerate(W):
  if x not in (a,b):continue
  if not rr or rr[-1][0]!=x:rr.append([x,i,i])
  else:rr[-1][2]=i
 return rr
def run(W):
 n=len(set(W));L=len(W);I=sorted(set(W));first={c:W.index(c) for c in I};last={c:W.rindex(c) for c in I}
 assert all(len(proj(W,a,b))<=4 for a,b in combinations(I,2))
 cand=[i for i in range(1,L-1) if all(j not in (first[W[j]],last[W[j]]) for j in (i-1,i,i+1))]
 assert len(cand)>=L-6*n
 ordinary=[i for i in range(L) if i not in (first[W[i]],last[W[i]])]
 ordinaryset=set(ordinary);midpairs=set();blocks=[];block=[]
 for i in range(L):
  if i in ordinaryset:block.append(i)
  elif block:blocks.append(block);block=[]
 if block:blocks.append(block)
 for i in range(L-1):
  if i in ordinaryset and i+1 in ordinaryset:
   a,b=W[i],W[i+1];p=tuple(sorted((a,b)))
   assert p not in midpairs and first[a]>first[b]
   rr=proj(W,a,b);assert [z[0] for z in rr]==[b,a,b,a] and rr[1][2]==i and rr[2][1]==i+1
   midpairs.add(p);C['ordinary_middle_boundary_checks']+=1
 seenpairs=set()
 for block in blocks:
  A=[W[i] for i in block]
  assert len(set(A))==len(A) and all(first[a]>first[b] for a,b in zip(A,A[1:]))
  for a,b in combinations(A,2):
   p=tuple(sorted((a,b)));assert p not in seenpairs;seenpairs.add(p)
   rr=proj(W,a,b);assert [z[0] for z in rr]==[b,a,b,a]
   assert rr[1][1]<block[0] and rr[2][2]>block[-1]
   C['ordinary_block_pair_checks']+=1
  C['ordinary_block_checks']+=1
 parity=max(([i for i in cand if i%2==p] for p in (0,1)),key=len)
 marks=[];used=set();marked={}
 for i in parity:
  assert first[W[i-1]]>first[W[i]]>first[W[i+1]]
  p=(min(W[i-1],W[i]),max(W[i-1],W[i]));q=(min(W[i],W[i+1]),max(W[i],W[i+1]))
  assert p!=q
  assert p not in used and q not in used
  used.update((p,q));marks.append(i);marked[p]=i;marked[q]=i+1
 assert all(b-a>=2 for a,b in zip(marks,marks[1:])) and len(marks)==len(parity) and 2*len(marks)>=len(cand)
 C['candidate_marks']+=len(cand);C['selected_marks']+=len(marks)
 fam={}
 for A,B in combinations(I,2):
  a,b=(A,B) if first[A]>first[B] else (B,A);rr=proj(W,a,b)
  roots=[F(z[2]+1+zz[1],2) for z,zz in zip(rr,rr[1:])]
  p=[F(1)]
  for r in roots:p=mul(p,[-r,F(1)])
  if (ev(p,F(rr[0][1])+F(1,2))<0)!=(rr[0][0]==a):p=[-v for v in p]
  fam[A,B]=(a,b,rr,roots,p)
  if (A,B) in marked:
   r=marked[A,B];assert r in roots
   assert ev(p,F(r)-F(1,16))<0<ev(p,F(r)+F(1,16))
  C['genuine_pair_polynomials']+=1
 h=F(1,32)
 while True:
  params={};ok=True
  for AB,(a,b,rr,roots,p) in fam.items():
   c=ev(p,F(marked[AB])+h) if AB in marked else h
   if c<=0:ok=False;break
   if not all((ev(p,r-F(1,8))-c)*(ev(p,r+F(1,8))-c)<0 for r in roots):ok=False;break
   params[AB]=c
  if ok:break
  h/=2
  C['common_h_halvings']+=1
  assert h>F(1,2**80)
 assert h<F(1,4)
 New={};info={};qfun={}
 for AB,(a,b,rr,roots,p) in fam.items():
  c=params[AB];delta=first[a]-first[b];qp=[v*delta/c for v in p];qfun[a,b]=qp;qfun[b,a]=[-v for v in qp]
  J=[]
  for r in roots:
   if AB in marked and r==marked[AB]:
    t=r+h;assert ev(p,t)==c;lo=hi=t
   else:
    lo=r-F(1,8);hi=r+F(1,8);sig=ev(p,lo)>c
    for z in range(50):
     t=(lo+hi)/2;v=ev(p,t)-c
     if not v:lo=hi=t;break
     if (v>0)==sig:lo=t
     else:hi=t
    assert lo==hi and ev(p,lo)==c or (ev(p,lo)-c)*(ev(p,hi)-c)<0
   J.append((lo,hi));C['literal_new_root_brackets']+=1
  assert len(J)==len(p)-1
  info[AB]=J
  for z,(ra,rb) in enumerate(zip(rr,rr[1:])):
   if rb[1]==ra[2]+1:
    k=rb[1];assert k not in New;New[k]=J[z];C['direct_threshold_switches']+=1
 assert sorted(New)==list(range(1,L))
 assert all(New[k][1]<New[k+1][0] for k in range(1,L-1))
 for AB,(a,b,rr,roots,p) in fam.items():
  J=info[AB]
  for z,(ra,rb) in enumerate(zip(rr,rr[1:])):
   k,l=ra[2]+1,rb[1]
   if k==l:assert New[k]==J[z]
   else:
    assert New[k][1]<J[z][0]<=J[z][1]<New[l][0]
    C['literal_hidden_root_gap_checks']+=1
 # All strict old/new comparison samples, at switches third-label checks.
 for i,a in enumerate(W):
  t=F(i)+F(1,2)
  lo=New[i][1] if i else New[1][0]-2
  hi=New[i+1][0] if i+1<L else New[L-1][1]+2
  v=(lo+hi)/2
  for b in I:
   if b==a:continue
   assert ev(qfun[a,b],t)<0
   assert ev(qfun[a,b],v)+first[b]-first[a]<0
   C['literal_strict_winner_checks']+=2
 for k in range(1,L):
  a,b=W[k-1:k+1];assert ev(qfun[a,b],F(k))==0
  lo,hi=New[k]
  for c in I:
   if c in (a,b):continue
   for z in (a,b):
    assert ev(qfun[z,c],F(k))<0
    assert ev(qfun[z,c],lo)+first[c]-first[z]<0
    assert ev(qfun[z,c],hi)+first[c]-first[z]<0
    # No root of this third comparison lies within the new switch bracket.
    AB=tuple(sorted((z,c)))
    assert all(ee<lo or ss>hi for ss,ee in info[AB])
    C['literal_third_label_checks']+=3
 for i in marks:
  assert New[i]==(i+h,i+h) and New[i+1]==(i+1+h,i+1+h)
  assert New[i+1][0]-New[i][0]==1
  C['exact_equalwidth_mark_checks']+=1
 bad=0
 for a,b,c in combinations(I,3):
  d=add(add(qfun[a,b],qfun[b,c]),[-v for v in qfun[a,c]])
  if any(d):bad+=1
  C['literal_triangle_consistency_tests']+=1
 C['failed_triangle_identities']+=bad
 C['complete_word_controls']+=1
for w in WORDS:run(w)
R=random.Random(20261229)
def allowed(w,c):
 return all(len(proj(w+c,c,z))<=4 for z in set(w) if z!=c)
for trial in range(25):
 n=3+trial%8;w='A'
 while True:
  v=[chr(65+i) for i in range(min(n,len(set(w))+1)) if chr(65+i)!=w[-1] and allowed(w,chr(65+i))]
  if not v:break
  w+=R.choice(v)
 run(w)
print(json.dumps(C,indent=2,sort_keys=True))

