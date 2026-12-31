"""Coordinate-free necessary candidate checker from ordinary true masks through order four."""
import sys,itertools,collections,json,math,hashlib,gzip,base64
from pathlib import Path
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'polar';sys.path.insert(0,str(D))
from core import mask
from codim import lower_cells,truth_witnesses
C=itertools.combinations
def check(x,msg):
 if not x:raise ValueError(msg)
def conn(V,E):
 V=set(V)
 if not V:return False
 A={i:set()for i in V}
 for u,v in E:
  if u not in A or v not in A:return False
  A[u].add(v);A[v].add(u)
 L=[min(V)];S=set(L)
 while L:
  for q in A[L.pop()]-S:S.add(q);L.append(q)
 return S==V
def sub(t):
 a=t;R=[]
 while True:
  R.append(a)
  if not a:return R
  a=(a-1)&t
def labels(t,n):return tuple(i for i in range(n)if t>>i&1)
def faces(T,k):return {p for t in T for p in C(t,k)}
def incidence(T):
 F=collections.defaultdict(list)
 for i,J in enumerate(T):
  for Q in C(J,3):F[Q].append(i)
 return F
def complex_check(T,V,name):
 T=sorted(T);F=incidence(T);E=faces(T,2);p=name+':'
 check(set(i for T0 in T for i in T0)==set(V),p+'missing vertex in full cells')
 check(all(len(v)in (1,2)for v in F.values()),p+'nonmanifold triangle')
 check(len(V)-len(E)+len(F)-len(T)==1,p+'wrong ball Euler')
 dual=[tuple(v)for v in F.values()if len(v)==2]
 check(conn(range(len(T)),dual),p+'disconnected tet dual')
 B={t for t,v in F.items()if len(v)==1};BE=collections.Counter(e for t in B for e in C(t,2));BV={i for t in B for i in t}
 check(all(c==2 for c in BE.values())and conn(BV,BE)and len(BV)-len(BE)+len(B)==2,p+'wrong boundary sphere')
 for v in V:
  L=[tuple(i for i in J if i!=v)for J in T if v in J];W={i for Q in L for i in Q};Q=collections.Counter(e for J in L for e in C(J,2));check(all(x in (1,2)for x in Q.values())and conn(W,Q),p+'bad vertex link')
  b={e for e,x in Q.items()if x==1}
  if v in BV:
   A=collections.Counter(i for e in b for i in e);check(A and set(A.values())=={2}and conn(A,b)and len(W)-len(Q)+len(L)==1,p+'non-disk vertex link')
  else:check(not b and len(W)-len(Q)+len(L)==2,p+'non-sphere vertex link')
 for e in E:
  L=[tuple(i for i in J if i not in e)for J in T if set(e)<=set(J)];W=collections.Counter(i for q in L for i in q);b=e in BE
  check(conn(W,L)and all(k in (1,2)for k in W.values())and (sum(k==1 for k in W.values())==2 if b else all(k==2 for k in W.values())),p+'bad edge path/cycle')
 return dict(T=T,F=F,E=E,B=B,BE=set(BE),BV=BV)
class LabelCatalogue:
 def __init__(self,n,TM):
  self.n=n;self.V=set(range(n));self.TM=TM
  self.list={k:[(J,mask(J))for J in C(range(n),k)]for k in range(5)}
  self.proper={t:tuple(z for z in sub(t)if z!=t)for k in range(5)for J,t in self.list[k]}
  self.lower={k:{J for J,t in self.list[k]if TM[t]and all(TM[z]for z in self.proper[t])}for k in (1,2,3,4)}
  L=self.lower[4]
  for k in (1,2,3):check(faces(L,k)==self.lower[k],'original nonextendible lower face')
  self.old=complex_check(L,self.V,'original')
  for J,t in self.list[3]:
   if not TM[t]:continue
   p=[e for e in C(J,2)if e not in self.lower[2]]
   check(len(p)<=1,'true triple two missing pairs')
  self.pairs={a:{J for J,t in self.list[2]if a not in J and not TM[t]and TM[t|1<<a]}for a in self.V}
  self.triples={a:{J for J,t in self.list[3]if a not in J and not TM[t]and TM[t|1<<a] and all(TM[z]for z in self.proper[t])}for a in self.V}
 def delete(self,a,changed=None):
  TM=self.TM;p='delete '+str(a)+':'
  if changed:assert not changed[a] # unused
  abit=1<<a;V=self.V-{a};A={t:bool(TM[t]or TM[t|abit])for k in range(4)for J,t in self.list[k]if not t&abit}
  DL={k:{J for J,t in self.list[k]if not t&abit and A[t]and all(A[z]for z in self.proper[t])}for k in (1,2,3)}
  CV={}
  for J,t in self.list[3]:
   if a in J:continue
   # Only lower proper facets on deletion are considered, use T/a original truth through size 4.
   CV[J]=not all(TM[z]for z in sub(t)) or tuple(sorted(J+(a,)))in self.lower[4]
  N={J for J,t in self.list[4]if a not in J and all(A[z]for z in self.proper[t])and all(CV[S]for S in C(J,3))}
  survivor={J for J in self.lower[4]if a not in J}
  check(not N&survivor,p+'old tet misclassified new')
  T=N|survivor
  for k in (1,2,3):check(faces(T,k)==DL[k],p+'new/deleted lower-face inventory mismatch at size '+str(k))
  B=complex_check(T,V,p+'Delaunay')
  VH=B['B']-self.old['B'];B0={t for t in self.old['B']if a not in t}
  check(B0<=B['B'],p+'old hull facet lost')
  J={v for S in VH for v in S}-self.old['BV']
  inv=N|{tuple(sorted((a,*q)))for q in VH}
  neighbors={v for e in self.old['E']if a in e for v in e if v!=a};IB=a in self.old['BV'];expected=neighbors|({a}if IB else set())
  I=complex_check(inv,expected,p+'inverse')
  expectface={tuple(i for i in t if i!=a)for t in self.lower[4]if a in t}|{t for t in self.old['B']if a in t}
  check(I['B']==expectface and I['BV']==expected,p+'inverse boundary does not match old link')
  EI=I['E']-I['BE'];check({e for e in EI if a not in e}==self.pairs[a],p+'inverse interior pairs do not match repaired pairs')
  check({i for e in EI if a in e for i in e if i!=a}==J,p+'wrong hull activation edges')
  Q={t for t,vs in I['F'].items()if len(vs)==2 and a not in t and not any(e in EI for e in C(t,2))}
  check(Q==self.triples[a],p+'inverse split tri inventory does not match repaired triples')
  return dict(new=sorted(N),visible=sorted(VH),upper=sorted(inv),deletion=sorted(T))
 def second_repairs(self,a,T):
  V=self.V-{a};p='second deletion after '+str(a)+': '
  L={k:faces(T,k)for k in range(1,5)};B={t for t,qs in incidence(T).items()if len(qs)==1};BE={e for t in B for e in C(t,2)};BV={i for t in B for i in t}
  A=lambda U:bool(self.TM[mask(U)]or self.TM[mask(U)|(1<<a)])
  R2=collections.defaultdict(list);m=collections.Counter();st=collections.Counter();maxseen=set()
  for e in C(sorted(V),2):
   assert A(e)==(e in L[2])
   if A(e):continue
   R=tuple(i for i in sorted(V-set(e))if A(e+(i,)))
   check(len(R)<=3,p+'repair capacity exceeds three')
   if not R:continue
   check(R in L[len(R)] and all(tuple(sorted(R+(z,)))in L[len(R)+1]for z in e),p+'true repair lower-star absent')
   if len(R)==3:
    check(R not in maxseen,p+'maximal repair triangle not injective');maxseen.add(R)
    S={tuple(sorted(R+(z,)))for z in e}
    check(S=={J for J in T if set(R)<=set(J)},p+'maximal repair triangle star mismatch');st['maximal_repair_stars']+=1
   for q in C(R,2):R2[q].append(e)
   m.update(R);st['all_repair_pairs']+=len(R)
  for b in V:
   v=sum(b in e for e in L[2]);h=sum(b in e for e in BE)
   cap=(math.comb(v-2,2)-(v-h))if b in BV else math.comb(v-3,2)
   check(m[b]<=cap,p+'single repair pair capacity overflow')
  for R,S in R2.items():
   J=[tuple(i for i in t if i not in R)for t in T if set(R)<=set(t)]
   N=collections.defaultdict(list)
   for i,j in J:N[i].append(j);N[j].append(i)
   boundary=R in BE
   if boundary:root=next(i for i,v in N.items()if len(v)==1)
   else:root=min(N)
   O=[root];prev=None
   while True:
    u=O[-1];k=next((v for v in N[u]if v!=prev and v!=root),None)
    if k is None:break
    prev=u;O.append(k)
   assert set(O)==set(N)and len(O)==len(N)
   ix={i:j for j,i in enumerate(O)}
   check(len(S)<=len(O)-3+boundary,p+'shared repair chords exceed true link capacity')
   for e in S:check(set(e)<=set(O)and tuple(e)not in J,p+'repaired pair not chord')
   for e,f in C(S,2):
    if set(e)&set(f):continue
    i,j=sorted(ix[k]for k in e);u,v=[ix[k]for k in f]
    check((i<u<j)==(i<v<j),p+'crossing shared-repair chords in actual link');st['noncrossing_checks']+=1
  st.update(dict(affected_repair_links=len(R2),second_levels=1));return dict(st)

def verify(P,name):
 n=len(P);truth,_,sc=truth_witnesses(P);TM=bytearray(truth);A=LabelCatalogue(n,TM);old=set(lower_cells(P));assert A.lower[4]==old
 out=[];cnt=collections.Counter()
 for a in range(n):
  R=A.delete(a);L=sorted(A.V-{a});T={tuple(L[i]for i in J)for J in lower_cells([P[j]for j in L])};assert set(map(tuple,R['new']))==T-{J for J in old if a not in J}
  H={J for J,v in collections.Counter(q for J in T for q in C(J,3)).items()if v==1}
  assert set(map(tuple,R['visible']))==H-A.old['B'];cnt.update(A.second_repairs(a,list(map(tuple,R['deletion']))));out.append(R);cnt.update(dict(new=len(R['new']),visible=len(R['visible']),inverse=len(R['upper']),full_deletion_tables=1))
 return dict(name=name,stats=dict(cnt),n=n),TM
def mutate(P,TM,name):
 n=len(P);base=LabelCatalogue(n,TM);O=[];C0=collections.Counter()
 # False 4-label traces whose original proper family includes an absent triple
 # or pair, so toggling only the 4-indicator does not change original lower faces.
 candidates=[(J,t)for J,t in base.list[4]if not TM[t] and any(not TM[z]for z in base.proper[t])]
 # Prefer cases creating a first new repair of an absent triple rather than
 # altering pair/triple table or violating elementary maximal repair capacity.
 P0=[]
 for J,t in candidates:
  new=[]
  for a in J:
   T=tuple(i for i in J if i!=a);z=mask(T)
   if not TM[z]and all(TM[p]for p in base.proper[z]):
    old=sum(bool(TM[z|1<<i])for i in base.V-set(T))
    if old>=2:break
    new.append((a,T,old))
  else:
   if new:
    compatible=True
    for a,T,oldn in new:
     R=tuple(sorted([a]+[i for i in base.V-set(T)-{a}if TM[mask(T)|1<<i]]))
     if not all(tuple(sorted(R+S))in base.lower[len(R)+2]for S in C(T,2)):compatible=False;break
     if len(R)==2:
      if {U for U in base.lower[4] if set(R)<=set(U)}!={tuple(sorted(R+S))for S in C(T,2)}:compatible=False;break
    if compatible:P0.append((J,t,new))
 # Sample all such first repair candidates limited to the first 48 by lex order.
 for J,t,new in P0[:48]:
  Q=bytearray(TM);Q[t]=1;Z=LabelCatalogue(n,Q);assert Z.lower==base.lower and Z.pairs==base.pairs
  fail=[]
  for a in J:
   try:
    vv=Z.delete(a)
    Z.second_repairs(a,list(map(tuple,vv['deletion'])))
   except ValueError as e:fail.append(str(e))
  C0['tested_fake_4_trace']+=1
  if fail:C0['rejected_fake_4_trace']+=1
  else:C0['not_rejected_fake_4_trace']+=1
  O.append(dict(added=J,new_triangle_repairs=new,diagnostics=fail))
 return dict(name=name,stats=dict(C0),available_mutations=len(P0),mutations=O)
def main():
 b=[x for x in json.load(open(D/'banks.json'))if len(x['P'][0])==3]
 # Four small stocks with true nontrivial boundary hull stars.
 B=[[[40,-50,-41],[-42,-21,-8],[-9,35,-26],[19,-5,32],[36,-48,-35],[3,48,19],[-20,30,23],[26,-14,33]],[[33,39,41],[-22,-34,25],[-17,-21,-27],[-15,44,-44],[-35,37,44],[-44,26,24],[-16,-40,45],[-28,45,8],[-12,-5,-49]],[[13,43,-12],[35,-34,44],[-7,7,-29],[-3,39,-17],[-30,48,-50],[35,23,27],[-17,-4,41],[27,46,-26],[26,-31,10],[-39,15,-16]],[[-24,3,-12],[-20,-23,-45],[-17,-42,-3],[33,28,-7],[-40,-21,-5],[-40,4,48],[-12,28,44],[-6,-33,7],[50,25,-36],[-41,-29,16]]]
 b.extend(dict(name='hull_star_'+str(i),P=p)for i,p in enumerate(B))
 B2=[[[-55,-55,-42],[55,-96,65],[-17,-60,56],[66,65,-1],[-59,5,93],[-45,-34,-19],[78,-60,71],[99,7,-23],[56,95,-32],[33,-40,-89]],[[-25,-7,69],[-52,-66,-62],[-68,-18,-86],[71,-83,98],[77,-94,15],[-97,38,27],[23,-34,-75],[-64,17,62],[37,9,32],[70,-70,70],[-22,48,-63]],[[35,36,-56],[67,-92,-49],[-52,-79,32],[96,-78,-94],[46,71,32],[-75,58,13],[-92,-99,-42],[-100,-59,-99],[53,-78,-27]],[[26,-79,-46],[10,25,66],[30,-7,35],[48,-58,48],[81,-7,70],[-16,-74,-37],[-80,-21,47],[20,70,80],[98,10,-45],[38,-80,53]],[[-77,-44,60],[36,-92,19],[-46,3,-57],[54,79,-75],[50,-7,100],[-75,-11,-53],[33,0,11],[71,60,26],[66,61,60],[79,-94,-68],[-44,-98,35]],[[-54,46,-76],[-35,12,94],[8,36,-82],[63,57,72],[-40,-83,-91],[-98,94,-84],[-12,3,-28],[-64,51,-68],[-92,-17,-74]],[[-38,69,-90],[86,-9,-67],[-37,54,20],[-7,-56,87],[47,-14,55],[54,66,55],[-49,94,-49],[67,20,76],[-23,17,-28],[-77,53,95]],[[-17,-88,-99],[97,-2,92],[20,36,11],[77,11,-87],[63,-91,-10],[-42,-15,79],[-94,-65,-92],[92,-41,21],[49,-89,-75],[57,51,26],[-27,90,-98]]]
 b.extend(dict(name='maximal_ear_'+str(i),P=p)for i,p in enumerate(B2))

 b.append(dict(name='interior_tetrahedron',P=[[0,0,0],[3,0,0],[0,3,0],[0,0,3],[-3,-3,-3]]))
 O=[];S=collections.Counter();M=[]
 for x in b:
  q,tm=verify(x['P'],x['name']);O.append(q);S.update(q['stats']);print(q,flush=True)
  if x['name'] in ('main7','walk209','alternative16','near15'):
   z=mutate(x['P'],tm,x['name']);M.append(z);S.update(z['stats']);print(z['name'],z['stats'],flush=True)
 r=json.dumps(dict(total=dict(S),true_controls=O,synthetic_mutations=M),sort_keys=True,separators=(',',':'))+'\n';print('TOTAL',dict(S));print('SIZE',len(r),'SHA',hashlib.sha256(r.encode()).hexdigest());print('GZ',base64.b64encode(gzip.compress(r.encode(),mtime=0)).decode())
if __name__=='__main__':main()
