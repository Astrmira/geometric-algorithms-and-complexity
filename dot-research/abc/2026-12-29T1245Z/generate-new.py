import ctypes as c,itertools as it,re,collections,time,sys,json,base64,zlib
def base(n):
 q,r,sep_mode=CASE
 cyc=lambda x:all((i+1)%n not in x for i in x)
 mask=lambda X:sum(1<<i for i in X)
 V=[x for x in it.combinations(range(n),3) if not sep_mode or cyc(x)];I={x:i+1 for i,x in enumerate(V)}
 B=[tuple(I[t] for t in it.combinations(f,3)) for f in it.combinations(range(n),5) if not sep_mode or cyc(f)]
 parts=[a for a in it.combinations(range(6),3) if 0 in a]
 def conflict(f,A):
  for skip in range(6):
   J=f[:skip]+f[skip+1:];m=mask(J)
   s=[(-1 if j%2 else 1)*(-1 if m^(1<<i) in (q,r) else 1)*(1 if i in A else -1) for j,i in enumerate(J)]
   if all(x==s[0] for x in s):return True
  return False
 for f in it.combinations(range(n),6):
  for a in parts:
   A=tuple(f[j] for j in a);C=tuple(j for j in f if j not in A)
   if A in I and C in I and conflict(f,A):B.append((-I[A],-I[C]))
 return V,B
def getproof(V,B):
 z=c.CDLL('libz3.so.4');z.Z3_mk_config.restype=c.c_void_p;z.Z3_mk_context.argtypes=[c.c_void_p];z.Z3_mk_context.restype=c.c_void_p;z.Z3_del_config.argtypes=[c.c_void_p];z.Z3_eval_smtlib2_string.argtypes=[c.c_void_p,c.c_char_p];z.Z3_eval_smtlib2_string.restype=c.c_char_p
 cfg=z.Z3_mk_config();ctx=z.Z3_mk_context(cfg);z.Z3_del_config(cfg)
 S=['(set-option :produce-proofs true)','(set-option :timeout 120000)','(set-logic QF_UF)']
 S.extend(f'(declare-const x{i} Bool)' for i in range(1,len(V)+1))
 def lit(i):return f'x{i}' if i>0 else f'(not x{-i})'
 S.extend('(assert (or '+' '.join(map(lit,C))+'))' for C in B)
 r=z.Z3_eval_smtlib2_string(ctx,('\n'.join(S)+'\n(check-sat)\n(get-proof)\n').encode()).decode()
 assert r.startswith('unsat\n'),r[:500]
 return r
def parse(text):
 stack=[];root=[]
 for t in re.findall(r'\(|\)|[^\s()]+',text):
  if t=='(':
   node=[];(stack[-1] if stack else root).append(node);stack.append(node)
  elif t==')':stack.pop()
  else:(stack[-1] if stack else root).append(t)
 assert not stack
 return root
def extract(P):
 F={};learn=[];unknown=collections.Counter()
 def clause(x):
  if isinstance(x,str):
   if x=='false':return ()
   if x in F:return F[x]
   if x.startswith('x') and x[1:].isdigit():return (int(x[1:]),)
   raise ValueError(('unknown formula',x))
  if x[0]=='not':
   a=clause(x[1]);assert len(a)==1;return (-a[0],)
  if x[0]=='or':return tuple(y for z in x[1:] for y in clause(z))
  raise ValueError(('nonclause formula',x[0]))
 def collect(expr):
  stack=[(expr,False)]
  while stack:
   node,seen=stack.pop()
   if not isinstance(node,list):continue
   if seen:
    if node and node[0]=='lemma':learn.append(tuple(sorted(set(clause(node[-1])))))
   else:
    stack.append((node,True));stack.extend((a,False) for a in reversed(node[1:]) if isinstance(a,list))
 e=P[1][1][1]
 while isinstance(e,list) and e[0]=='let':
  for name,expr in e[1]:
   if name.startswith('$') or name.startswith('?'):
    try:F[name]=clause(expr)
    except ValueError:unknown[expr[0] if isinstance(expr,list) else expr]+=1
   else:collect(expr)
  e=e[2]
 collect(e)
 return learn,unknown
class Checker:
 def __init__(self,n,B):
  self.n=n;self.C=[];self.W=[[]for _ in range(2*n+1)];self.units=[];self.watch=[];self.dependencies=[];self.base=0
  for C in B:self.add(C,set())
  self.base=len(B)
 def add(self,C,deps):
  i=len(self.C);C=tuple(sorted(set(C)));self.C.append(C);self.dependencies.append(deps)
  if len(C)<=1:self.units.append(i);self.watch.append([0,0]);return
  self.watch.append([0,1]);self.W[C[0]+self.n].append(i);self.W[C[1]+self.n].append(i)
 def check(self,C):
  n=self.n;vals=[0]*(n+1);rs=[-2]*(n+1);Q=[];dep=set()
  def conflict(ids):
   stack=list(ids)
   while stack:
    i=stack.pop()
    if i<0 or i in dep:continue
    dep.add(i)
    for l in self.C[i]:
     j=abs(l)
     if vals[j]*(1 if l>0 else -1)<0:stack.append(rs[j])
   return dep
  def assign(l,reason):
   j=abs(l);sgn=1 if l>0 else -1
   if vals[j] and vals[j]!=sgn:return False
   if not vals[j]:vals[j]=sgn;rs[j]=reason;Q.append(l)
   return True
  for l in C:
   if not assign(-l,-1):return set()
  for i in self.units:
   if not self.C[i]:return {i}
   l=self.C[i][0]
   if not assign(l,i):return conflict([i])
  cursor=0
  while cursor<len(Q):
   f=-Q[cursor];cursor+=1;L=self.W[f+n];j=0
   while j<len(L):
    i=L[j];C0=self.C[i];w=self.watch[i];a=0 if C0[w[0]]==f else 1
    assert C0[w[a]]==f
    o=C0[w[1-a]]
    ov=vals[abs(o)]*(1 if o>0 else -1)
    if ov>0:j+=1;continue
    k=next((k for k,l in enumerate(C0) if k!=w[1-a] and vals[abs(l)]*(1 if l>0 else -1)>=0),None)
    if k is not None:
     w[a]=k;L[j]=L[-1];L.pop();self.W[C0[k]+n].append(i);continue
    if ov<0:return conflict([i])
    if not assign(o,i):raise AssertionError('assignment')
    j+=1
  return None
def main():
 V,B=base(13);print('BASE',len(V),len(B),flush=True)
 P=getproof(V,B);print('PROOF',len(P),flush=True)
 L,U=extract(parse(P));print('LEMMAS',len(L),'nonclause defs',U,flush=True)
 ch=Checker(len(V),B); seen={tuple(sorted(set(x))) for x in B}
 for i,C in enumerate(L+[()]):
  if C in seen:continue
  D=ch.check(C)
  if D is None:
   print('NOT RUP',i,C,flush=True);return
  ch.add(C,D);seen.add(C)
 print('RUP',len(ch.C)-len(B),'last',ch.C[-1],flush=True)
 # Mark dependencies used by final empty clause. Every learned clause must follow from its antecedent earlier clauses by RUP.
 needed=set();stack=[len(ch.C)-1]
 while stack:
  i=stack.pop()
  if i in needed:continue
  needed.add(i)
  stack.extend(ch.dependencies[i])
 proof=[C for i,C in enumerate(ch.C) if i>=len(B) and i in needed]
 print('TRIM',len(proof),'base used',sum(i<len(B) for i in needed),'literals',sum(map(len,proof)),flush=True)
 # Recheck trimmed proof on complete base.
 verify=Checker(len(V),B)
 for C in proof:
  D=verify.check(C);assert D is not None,C
  verify.add(C,D)
 assert proof[-1]==()
 print('CHECKED',len(proof),'end',proof[-1],flush=True)
 print('CERTJSON',json.dumps(proof,separators=(',',':')),flush=True)
if __name__=='__main__':
 for CASE in [[15,4110,True],[30,46,True],[30,120,True],[30,240,True],[30,480,True],[30,960,True],[30,1920,False],[30,3840,False],[58,60,True],[60,240,True],[60,480,True],[60,960,True],[60,1920,True],[120,184,True],[120,480,True],[232,240,True],[2055,4103,True]]:
  print('CASE',CASE,flush=True);main()
