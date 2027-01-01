from pathlib import Path
from collections import defaultdict
import sys,itertools

from geometry import types,cr,ins,child,root,inc,add,side,ext
from witness import parse
H={(m,b):h for m,b,h in types()}
def mirror(s):
 i=0
 def f():
  nonlocal i
  c=s[i];i+=1
  if c=='.':return c
  a,b=f(),f()
  return c+b+a
 r=f();assert i==len(s);return r
def read(f):
 A=Path(f).read_text().splitlines();ty=tuple(map(int,A[0].split()[1:]));i=1;F={}
 while not A[i].startswith('END'):
  _,p,r,n=A[i].split();p,r,n=map(int,(p,r,n));F[p,r]=[(int(a),tuple(map(int,b)),c)for a,b,c in (t.split()for t in A[i+1:i+1+n])];i+=n+1
 return ty,F
def mirror_bank(ty,F):
 t=(2,{10:20,12:18}[ty[1]])
 for p in range(1,6):assert all(cr(2*p,ins(H[ty][i],p))==-cr(2*p,ins(H[t][(i+3)%6],p))for i in range(6))
 return t,{(p,1-r):[(n,(v[0],)+tuple(v[1+(i+3)%6]for i in range(6)),mirror(s))for n,v,s in A]for(p,r),A in F.items()}
def Rmask(t,p):return tuple(i for i in range(6)if cr(2*p,ins(H[t][i],p))<0)
def guards(S):
 R=list(S);L=[i%6 for i in range(R[-1]+1,R[0]+6)]
 K=[(0,0,6)]
 for X,le in [(R,0),(L,1)]:
  for i in range(len(X)):
   for j in range(i,len(X)):
    K.append((1+(X[j]if le else X[i]),1+(X[i]if le else X[j]),5+i-j))
 return K
def dom(A):
 D={}
 for n,v,*rest in A:
  if v not in D or n>D[v][0]:D[v]=(n,v,*rest)
 A=sorted(D.values(),key=lambda x:(-x[0],sum(x[1]),x[1]))
 D=[]
 for q in A:
  if not any(a[0]>=q[0]and all(x<=y for x,y in zip(a[1],q[1]))for a in D):D.append(q)
 return D
def join(A,B,K):
 best=0;W=None;pairs=0
 for x in sorted(A,reverse=True):
  if x[0]+max(y[0]for y in B)<=best:break
  for y in sorted(B,reverse=True):
   if x[0]+y[0]<=best:break
   pairs+=1
   if all(x[1][i]+y[1][j]<=k for i,j,k in K):best=x[0]+y[0];W=(x,y)
 return best,W,pairs

def check_profile(t,p,r,s):
 # Independent local full profile evaluator; exact same-side contexts via actual leading geometry.
 h=H[t];Q=child(root(h),p,6)[r]
 def rec(T,U,n):
  if T is None:return 1,{C:1 for C,k in U}
  f,L,R=T;D=child(U,f,n);assert D is not None
  a,X=rec(L,D[0],n+1);b,Y=rec(R,D[1],n+1);M={}
  for C,k in U:
   z=inc(C,f);u=max(X[z],Y[z])
   if side(z,2*f):u=max(u,X[add(z,2*f,n+1)]+Y[add(z,2*f+1,n+1)])
   assert u<=6-k;M[C]=u
  return a+b,M
 n,M=rec(parse(s),Q,7)
 v=(M[2*p+r,2*p+r],)+tuple(M[ext([2*p+r,ins(h[i],p)],7)]for i in range(6))
 return n,v
from witness import check_tree
from module_check import ordered,mod_dp,htype_at,hgaps,mask
import json,hashlib
P=Path(__file__).resolve().parent
def bank_stats(f):
 t,F=read(f)
 z=Path(f).read_text().splitlines()[-1].split()
 assert z[0]=='END'
 return {'type':list(t),'states':int(z[1]),'splits':int(z[2]),'merges':int(z[3]),'peak':int(z[4]),'local_profiles':sum(map(len,F.values())),'front_counts':[[p,r,len(A)]for(p,r),A in sorted(F.items())]}
def alljoin(A,B,K):
 best=0;W=None;ok=0
 for x in A:
  for y in B:
   if all(x[1][i]+y[1][j]<=k for i,j,k in K):
    ok+=1
    if x[0]+y[0]>best:best=x[0]+y[0];W=(x,y)
 assert W is not None
 return best,W,{"all_pairs":len(A)*len(B),"feasible_pairs":ok}
def macro_obstruction_control(F):
 # A genuine proper-node tree whose root is not uniform, and masks incomparable.
 # The actual two local child profile constructions reproduce exact inner-pair/outer signs.
 from module_check import H0,det,sub
 A=ordered(H0+[(-4251,5414),(-4250,5415),(1434,-1627),(1435,-1625)])
 T,unif,g=mod_dp(A,True);assert T and not unif and mod_dp(A,False)[0]is None
 S={mask(A,i,j)for i,j in itertools.combinations(range(6,len(A)),2)};assert (1,3)in S and (0,4)in S
 X=[]
 # both proper children have exactly two leaves and are actual true uniform modules
 assert all(len(C)==2 and all(len(z)==1 for z in C)for C in T)
 for role,child0 in enumerate(T):
  i,j=[z[0]for z in child0];p0=A[i];k=T[1-role][0][0];q=A[k]
  h=htype_at(A,p0);ty=next(t for t,H0_ in H.items()if H0_==h)
  cross_mask=tuple(range(mask(A,min(i,k),max(i,k))[0]+1,mask(A,min(i,k),max(i,k))[1]+1))
  p=hgaps(h)[(cross_mask[0]-1,cross_mask[-1])]
  hh=[ins(r,p)for r in h]+[2*p+role]
  W=A[:6]+[q];target=tuple((det(A[i],A[j],z)>0)and 1 or -1 for z in W)
  opts=[s for s in range(7)if tuple(cr(2*s,ins(r,s))for r in hh)==target]
  assert len(opts)==1;s=chr(65+opts[0])+'..'
  n,v=check_profile(ty,p,role,s);assert n==2
  X.append({'type':list(ty),'gap':p,'role':role,'tree':s,'seven_vector':list(v),'cross_mask':list(cross_mask),'childpoints':[i,j]})
 assert X[0]['cross_mask']==X[1]['cross_mask']
 assert all(X[0]['seven_vector'][i]+X[1]['seven_vector'][j]<=c for i,j,c in guards(tuple(X[0]['cross_mask'])))
 from geometry import verify
 assert verify(A)['convexity']==6
 return {'actual_points':A,'masks':[list(s)for s in sorted(S)],'local_profiles':X,'true_boundary':'root nonuniform, incomparable masks, all proper nodes uniform'}

def main(F0):
 F={};summary=[];total=0
 for f in F0:
  t,X=read(f);F[t]=X;u,Y=mirror_bank(t,X);F[u]=Y
  for ty,Q in ((t,X),(u,Y)):
   for(p,r),B in Q.items():
    assert B and len({v for n,v,s in B})==len(B)
    assert len(dom(B))==len(B)
    for n,v,s in B:assert (n,v)==check_profile(ty,p,r,s)
    total+=len(B)
  summary.append(bank_stats(f));print('verified complete raw+transferred local witnesses',t,u,sum(map(len,X.values()))*2,flush=True)
 whole=[];coords=[]
 for t,X in sorted(F.items()):
  for p in range(1,6):
   M=Rmask(t,p);v,W,c=alljoin(X[p,0],X[p,1],guards(M))
   assert v==26
   L,R=W;tree=(p,parse(L[2]),parse(R[2]))
   D,G,Y=check_tree(tree,H[t],False);assert G=={'points':32,'triples':4960,'convexity':6,'inner_pairs':325}and D['leaves']==26
   whole.append({"type":list(t),"gap":p,"mask":list(M),"maximum":v,"join":c,"witness_counts":[L[0],R[0]],"profile_witness_vectors":[list(L[1]),list(R[1])]})
   coords.append({'type':list(t),'gap':p,'tree':tree,'physical':G,'actual_coordinates_hex':Y})
 G=defaultdict(list)
 for t,X in F.items():
  for(p,r),A in X.items():
   S=Rmask(t,p)
   for n,v,s in A:G[S,r].append((n,v,t,p,s))
 J=[]
 for S in sorted({s for s,r in G}):
  A,B=map(dom,[G[S,0],G[S,1]])
  z,W,c=alljoin(A,B,guards(S));assert z==26
  J.append({'mask':list(S),'maximum':z,'pooled_frontier_counts':[len(A),len(B)],'unpruned_counts':[len(G[S,0]),len(G[S,1])],'join':c,'winner':W})
  # Separate union optimization check without any pooled Pareto removal or count cutoff.
  z0,_,c0=alljoin(G[S,0],G[S,1],guards(S));assert z0==z;J[-1]['unpruned_join']=c0
  print('proper-root necessary relaxed join',S,z,len(A),len(B),c,'unpruned',c0,flush=True)
 # Independent depth4 projected-vs-original reduced output checks (ignore different equally good tree representatives).
 _,a=read(P/'depth4-local-unprojected.txt');_,b=read(P/'es-proj-closure-2-12-d4.txt')
 assert {k:{(n,v)for n,v,s in A}for k,A in a.items()}=={k:{(n,v)for n,v,s in A}for k,A in b.items()}
 assert sum(map(len,a.values()))==326
 # Actual boundary beyond root-uniform/chain assumptions; source and proof from independent module packet.
 B=macro_obstruction_control(F)
 return {'raw_native_banks':summary,'all_local_witnesses_verified':total,'same_type_whole_roots':whole,'actual_sharp_stocks':coords,'cross_type_relaxed_joins':J,'depth4_matching_local_profiles':326,'nonuniform_nonchain_actual_macro_control':B}
if __name__=='__main__':
 if '--make'not in sys.argv:
  for f,v in json.loads((P/'manifest.json').read_text())['files'].items():
   z=(P/f).read_bytes();assert len(z)==v['bytes']and hashlib.sha256(z).hexdigest()==v['sha256'],f
 R=main([P/'es-proj-closure-2-12-full.txt',P/'es-proj-closure-2-10-full.txt'])
 if '--make'in sys.argv:(P/'result.json').write_text(json.dumps(R,indent=2)+'\n')
 else:assert json.loads(json.dumps(R))==json.loads((P/'result.json').read_text())
 print('MATCH full demand-DAG and proper-root necessary join, all',R['all_local_witnesses_verified'],'local witnesses,',len(R['actual_sharp_stocks']),'true optimal physical 32-point whole stocks, all 7 cross masks max26.',flush=True)
