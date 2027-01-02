
import ctypes,itertools,time,sys
L=ctypes.CDLL('libz3.so.4')
L.Z3_mk_config.restype=ctypes.c_void_p; L.Z3_mk_context.argtypes=[ctypes.c_void_p];L.Z3_mk_context.restype=ctypes.c_void_p
L.Z3_eval_smtlib2_string.argtypes=[ctypes.c_void_p,ctypes.c_char_p];L.Z3_eval_smtlib2_string.restype=ctypes.c_char_p
def nt(a):return '(not '+a+')'
def OR(*xs):
 xs=[x for x in xs if x!='false']
 if 'true' in xs:return 'true'
 return 'false' if not xs else xs[0] if len(xs)==1 else '(or '+' '.join(xs)+')'
def AND(*xs):
 xs=[x for x in xs if x!='true']
 if 'false' in xs:return 'false'
 return 'true' if not xs else xs[0] if len(xs)==1 else '(and '+' '.join(xs)+')'
def I(a,b):return '(=> '+a+' '+b+')'
def H(i,j):return f'h{i}_{j}'
def Lo(i,j):return f'l{i}_{j}'
def M(i,j):return AND(nt(H(i,j)),nt(Lo(i,j)))
def C(i,j,k):return f'c{i}_{j}_{k}'
def cap(i,j,k):return nt(C(i,j,k))
def forb(*xs):return '(assert '+nt(AND(*xs))+')'
def ass(x):return '(assert '+x+')'
def base(n):
 F=['(set-option :timeout 5000)']
 for i,j in itertools.combinations(range(n),2):
  F += [f'(declare-const {H(i,j)} Bool)',f'(declare-const {Lo(i,j)} Bool)',forb(H(i,j),Lo(i,j))]
 for i,j,k in itertools.combinations(range(n),3):
  F.append(f'(declare-const {C(i,j,k)} Bool)')
  for t in (H,Lo):
   F += [ass(I(AND(t(i,j),t(j,k)),t(i,k))),ass(I(AND(nt(t(i,j)),nt(t(j,k))),nt(t(i,k))))]
  F += [ass(I(AND(Lo(i,j),nt(Lo(j,k))),C(i,j,k))),ass(I(AND(nt(Lo(i,j)),Lo(j,k)),cap(i,j,k))),ass(I(AND(nt(H(i,j)),H(j,k)),C(i,j,k))),ass(I(AND(H(i,j),nt(H(j,k))),cap(i,j,k))),forb(H(i,j),H(j,k),C(i,j,k)),forb(Lo(i,j),Lo(j,k),C(i,j,k))]
 for z in range(n):
  F.append(f'(define-fun hi{z} () Bool '+OR(*[H(i,z) for i in range(z)])+')')
 for i,j,k,m in itertools.combinations(range(n),4):
  X=[C(i,j,k),C(i,j,m),C(i,k,m),C(j,k,m)]
  for p in itertools.product([0,1],repeat=4):
   if sum(p[z]!=p[z-1] for z in range(1,4))>1:F.append(forb(*[x if v else nt(x) for x,v in zip(X,p)]))
  F += [forb(M(i,j),M(j,k),M(k,m),cap(i,j,k),cap(j,k,m)),forb(nt(H(i,j)),nt(H(j,k)),nt(H(k,m)),cap(i,j,k),cap(j,k,m),f'hi{m}')]
 for path in itertools.combinations(range(n),5):
  tri=[C(*path[z:z+3]) for z in range(3)]
  F.append(forb(*tri))
  F.append(forb(*[nt(x) for x in tri],*[nt(H(path[z],path[z+1])) for z in range(4)]))

 return F
def U(s,z,a):
 if z<=s:return 'false'
 if a==1:return 'true'
 return OR(*[AND(*[C(*p[q:q+3]) for q in range(len(p)-2)]) for mid in itertools.combinations(range(s+1,z),a-1) for p in [(s,)+mid+(z,)]])
def D(w,z,d):
 if d==0:return 'true' if w==z else 'false'
 if z<=w:return 'false'
 return OR(*[AND(*[nt(H(p[q],p[q+1])) for q in range(len(p)-1)],*[cap(*p[q:q+3]) for q in range(len(p)-2)]) for mid in itertools.combinations(range(w+1,z),d-1) for p in [(w,)+mid+(z,)]])

def onehot(F,nm,n):
 xs=[f'{nm}{i}' for i in range(n)]
 for x in xs:F.append(f'(declare-const {x} Bool)')
 F.append(ass(OR(*xs)))
 for x,y in itertools.combinations(xs,2):F.append(forb(x,y))
 return xs
def ordered(F,A,B):
 for i in range(len(A)):
  for j in range(i+1):F.append(forb(A[i],B[j]))
def chain(F,n,A,Z,name,typ):
 P=[f'{name}{i}' for i in range(n)]
 for p in P:F.append(f'(declare-const {p} Bool)')
 for i in range(n):
  F.extend([ass(I(A[i],P[i])),ass(I(Z[i],P[i]))])
  for j in range(i):F.append(forb(A[i],P[j]))
  for j in range(i+1,n):F.append(forb(Z[i],P[j]))
 for i,j in itertools.combinations(range(n),2):
  if typ=='cap':F.append(forb(P[i],P[j],*[nt(P[k]) for k in range(i+1,j)],H(i,j)))
 for i,j,k in itertools.combinations(range(n),3):
  F.append(forb(P[i],P[j],P[k],*[nt(P[q]) for q in range(i+1,j)],*[nt(P[q]) for q in range(j+1,k)],cap(i,j,k) if typ=='cup' else C(i,j,k)))
 # prefix cardinality threshold dynamic program up to five members.
 for i in range(n+1):
  for k in range(6):
   x=f'{name}cnt{i}_{k}'
   V='true' if k==0 else 'false' if i==0 else OR(f'{name}cnt{i-1}_{k}',AND(P[i-1],f'{name}cnt{i-1}_{k-1}'))
   F.append(f'(define-fun {x} () Bool {V})')
 F.append(forb(f'{name}cnt{n}_5'))
 return P,[AND(f'{name}cnt{n}_{k+1}',nt(f'{name}cnt{n}_{k+2}')) for k in range(4)]
def model(n,full=False):
 F=base(n);F[0]='(set-option :timeout 60000)'
 # Boolean threshold predicates for boundary lower cups and LM cap tails.
 for u in range(n):
  L=OR(*[Lo(u,j) for j in range(u+1,n)])
  M1=OR(*[M(u,j) for j in range(u+1,n)])
  M2=OR(*[AND(M(u,j),M(j,k),cap(u,j,k)) for j in range(u+1,n) for k in range(j+1,n)])
  for name,V in [('lc',L),('mc1',M1),('mc2',M2)]:F.append(f'(define-fun {name}{u} () Bool {V})')
 for u in range(n):
  for z in range(u,n):
   for a in (0,1,2,3):
    V='true' if a==0 and z==u else 'false' if a==0 else U(u,z,a)
    F.append(f'(define-fun gu{u}_{z}_{a} () Bool {V})')
 for w in range(n):
  for z in range(w,n):
   for d in (0,1,2,3):F.append(f'(define-fun gd{w}_{z}_{d} () Bool {D(w,z,d)})')
 for r in range(n):
  for z in range(r,n):
   for k in range(1,7):
    q=OR(*[AND(f'gu{r}_{g}_{a}',f'gd{z}_{g}_{d}') for g in range(z,n) for a in (0,1,2,3) for d in (0,1,2,3) if a+d>=k])
    F.append(f'(define-fun gqt{r}_{z}_{k} () Bool {q})')
 def Q(r,z,k):return 'true' if k<=0 else 'false' if k>6 else f'gqt{r}_{z}_{k}'
 def rank(r,z,k):
  return OR(*[AND('true' if c==0 else f'lc{r}','true' if m==0 else f'mc{m}{z}') for c in range(2) for m in range(3) if c+m>=k])
 if full:
  for r in reversed(range(n)):
   for z in range(r,n):
    for k in range(1,7):
     V=H(r,z) if k==1 and r<z else 'false' if r==z else OR(*[AND(H(r,p),f'hpath{p}_{z}_{k-1}') for p in range(r+1,z)])
     F.append(f'(define-fun hpath{r}_{z}_{k} () Bool {V})')
 def path(r,s,k):
  if k==0:return 'true' if r==s else H(r,s)
  if r==s:return 'false'
  if not full:return H(r,s) if k==1 else 'false'
  return f'hpath{r}_{s}_{k}'
 # Deficiency good iff all short physical predecessor/successor extensions respect rank/convex bounds.
 for s in range(n):
  for t in range(s+1,n):
   for delta in range(7):
    bad=[]
    for r in range(s+1):
     for z in range(t,n):
      ks=[0] if r==s else range(1,7) if full else [1]
      ls=[0] if z==t else range(1,7) if full else [1]
      for k in ks:
       for l in ls:
        V=AND(path(r,s,k),path(t,z,l))
        bad.append(AND(V,OR(rank(r,z,delta+1-k-l),Q(r,z,delta+3-k-l))))
    F.append(f'(define-fun good{s}_{t}_{delta} () Bool {nt(OR(*bad))})')
 A,B,W,Z=[onehot(F,t,n) for t in ['A','B','W','Z']]
 ordered(F,A,B);ordered(F,B,W);ordered(F,W,Z)
 for i,j in itertools.combinations(range(n),2):
  for X,Y in [(A,B),(W,Z)]:F.append(forb(X[i],Y[j],H(i,j)))
  for X,Y in [(A,W),(A,Z),(B,W),(B,Z)]:F.append(forb(X[i],Y[j],nt(H(i,j))))
 X,Y=onehot(F,'X',n),onehot(F,'Y',n)
 for i in range(n):
  for j in range(i):F.extend([forb(Z[i],X[j]),forb(W[i],Y[j])])
 P1,R1=chain(F,n,A,X,'P1','cup');T1,D1=chain(F,n,Z,X,'T1','cap')
 P2,R2=chain(F,n,B,Y,'P2','cup');T2,D2=chain(F,n,W,Y,'T2','cap')
 for i in range(n):
  F += [ass(OR(P1[i],T1[i],P2[i],T2[i])),ass(I(AND(P1[i],T1[i]),X[i])),ass(I(AND(P2[i],T2[i]),Y[i]))]
 d1,d2,d3,d4=[onehot(F,'df'+str(i)+'_',7) for i in range(4)]
 for k in range(7):
  for d,R,J in [(d1,R1,D1),(d2,R2,D2)]:
   F.append(ass(I(d[k],OR(*[AND(R[r],J[j]) for r in range(1,4) for j in range(4) if r+j==k+2]))))
 F.append(ass(OR(*[AND(d1[i],d2[j],d3[k],d4[l]) for i in range(5) for j in range(5) for k in range(7) for l in range(7) if k+l<=i+j-2])))
 for i,j in itertools.combinations(range(n),2):
  for X,Y,d in [(A,Z,d1),(B,W,d2),(A,W,d3),(B,Z,d4)]:
   for k in range(7):F.append(ass(I(AND(X[i],Y[j],d[k]),f'good{i}_{j}_{k}')))
 return F,(A,B,W,Z,P1,T1,P2,T2,d1,d2,d3,d4)
def run(n,full=False):
 F,R=model(n,full);F.append('(check-sat-using (then simplify tseitin-cnf sat))')
 Cfg=L.Z3_mk_config();Ctx=L.Z3_mk_context(Cfg);res=L.Z3_eval_smtlib2_string(Ctx,('\n'.join(F)).encode()).decode().strip();print('N',n,'full',full,res,flush=True)
 if res=='sat':
  names=[H(i,j) for i,j in itertools.combinations(range(n),2)]+[Lo(i,j) for i,j in itertools.combinations(range(n),2)]+[C(i,j,k) for i,j,k in itertools.combinations(range(n),3)]+[x for Q in R for x in Q];F.append('(get-value ('+' '.join(names)+'))')
  Cfg=L.Z3_mk_config();Ctx=L.Z3_mk_context(Cfg);y=L.Z3_eval_smtlib2_string(Ctx,('\n'.join(F)).encode()).decode();import re,json
  D=dict(re.findall(r'\(([^() ]+) (true|false)\)',y));out=dict(n=n,sector=['H' if D[H(i,j)]=='true' else 'L' if D[Lo(i,j)]=='true' else 'M' for i,j in itertools.combinations(range(n),2)],turn=[int(D[C(i,j,k)]=='true') for i,j,k in itertools.combinations(range(n),3)],roles=[[i for i,x in enumerate(Q) if D[x]=='true'] for Q in R]);print(json.dumps(out),flush=True)
 return res
for n in map(int,sys.argv[2:]):
 r=run(n,sys.argv[1]=='full')
 if r=='sat':break
