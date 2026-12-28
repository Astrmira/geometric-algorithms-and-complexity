# Exact one-step GF3 translation on actual homogeneous GF2 complementary chart.
# Use symmetric-square quotient of linear relations, then collisions of frequencies.
import json,sys,hashlib,collections,itertools
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];n=len(R)
G={}
for r in R:
 z=sum(1<<i for i in r)
 while z:
  k=z.bit_length()-1
  if k in G:z^=G[k]
  else:G[k]=z;break
A=[];d=0
for i in range(n):
 if i not in G:A.append(1<<d);d+=1;continue
 z=G[i]^(1<<i);w=0
 while z:
  b=z&-z;w^=A[b.bit_length()-1];z^=b
 A.append(w)
assert all(A[i]^A[j]^A[k]==0 for i,j,k in R)
T=sorted(set(A)|{0});idx={t:i for i,t in enumerate(T)};m=len(T)
def add(v,k,c):
 z=(v.get(k,0)+c)%3
 if z:v[k]=z
 elif k in v:del v[k]
def sub(v,w,a=1):
 for k,c in w.items():add(v,k,-a*c)
def reduce(v,B):
 v=dict(v)
 # eliminate high pivot entries individually; keep free ones
 for k in sorted(v,reverse=True):
  if k in B and k in v:sub(v,B[k],v[k])
 # new bits may be smaller and absent in original set: repeat until no pivot
 while True:
  z=[k for k in v if k in B]
  if not z:return v
  k=max(z);sub(v,B[k],v[k])
def insert(v,B):
 v=reduce(v,B)
 if not v:return False
 k=max(v);a=v[k];B[k]={j:c*a%3 for j,c in v.items()};return True
# x=(1+chi)/2, hence exact row equation chi_a+chi_b+chi_c+1=0 in F3.
L={}
for r in R:
 v={idx[0]:1}
 for i in r:add(v,idx[A[i]],1)
 insert(v,L)
free=[i for i in range(m)if i not in L];fidx={i:j for j,i in enumerate(free)};q=len(free)
V=[{fidx[k]:c for k,c in reduce({i:1},L).items()}for i in range(m)]
def prod(a,b):
 v={}
 for i,c in a.items():
  for j,e in b.items():add(v,(min(i,j),max(i,j)),c*e)
 return v
P={};H={};nc=0;zero0=None
for i in range(m):
 for j in range(i,m):
  f=T[i]^T[j];v=prod(V[i],V[j])
  if f in P:
   nc+=1;sub(v,P[f]);insert(v,H)
  else:P[f]=v
print('gf2 dim',d,'actual labels',m,'linear rank',len(L),'quotient',q,'frequency count',len(P),'collision count',nc,'collision rank',len(H),flush=True)
# canonical quotient signatures after eliminating collisions
sig={};pins=[];zero=[]
for f,p in P.items():
 z=reduce(p,H)
 if not z:zero.append(f);continue
 k=max(z);a=z[k];key=tuple(sorted((i,c*a%3)for i,c in z.items()))
 if key in sig:
  f0,a0=sig[key];pins.append((f^f0,0 if a==a0 else 1))
 else:sig[key]=(f,a)
# Compare actual frequencies: reduced symmetric-square representatives; track linear relations.
J={};actualrels=[]
for j,t in enumerate(T):
 v=reduce(P[t],H);a={j:1}
 # elimination in product coordinates, carry combination in actual labels
 while v:
  k=max(v);c=v[k]
  if k in J:
   z,zr=J[k];sub(v,z,c);sub(a,zr,c)
  else:J[k]=({i:e*c%3 for i,e in v.items()},{i:e*c%3 for i,e in a.items()});break
 if not v:actualrels.append(a)
# Closed character multipliers: membership of χ_(s+t) in image of singleton quotient.
JR={k:v for k,(v,a)in J.items()};closed=[];failed={}
for s in T:
 for t in T:
  if reduce(reduce(P[s^t],H),JR):
   failed[s]=t;break
 else:closed.append(s)
CG={}
for s in closed:
 z=s
 while z:
  j=z.bit_length()-1
  if j in CG:z^=CG[j]
  else:CG[j]=z;break
# Exact linear multiplier subspace M={f : f Q lies in C+image singleton Q}.
Dspace=dict(H)
for k,v in JR.items():insert(v,Dspace)
assert len(Dspace)==len(H)+len(J)
# intersect D with q_0 Q by tracking every collision on the complement coordinates
j=0;E0={};F0=[]
for v in Dspace.values():
 z={k:c for k,c in v.items()if j not in k};w=dict(v)
 while z:
  k=max(z);a=z[k]
  if k in E0:b,h=E0[k];sub(z,b,a);sub(w,h,a)
  else:E0[k]=({i:c*a%3 for i,c in z.items()},{i:c*a%3 for i,c in w.items()});break
 if not z:
  assert all(j in k for k in w)
  F0.append({k[1] if k[0]==j else k[0]:c for k,c in w.items()})
M0={}
for a in F0:insert(a,M0)
Mlist=list(M0.values());dimtrace=[len(Mlist)]
for j in range(1,q):
 E0={};N0=[]
 for f in Mlist:
  z=reduce(prod(f,{j:1}),Dspace);w=dict(f)
  while z:
   k=max(z);a=z[k]
   if k in E0:b,h=E0[k];sub(z,b,a);sub(w,h,a)
   else:E0[k]=({i:c*a%3 for i,c in z.items()},{i:c*a%3 for i,c in w.items()});break
  if not z:N0.append(w)
 Mlist=N0;dimtrace.append(len(Mlist))
assert all(not reduce(prod(f,{j:1}),Dspace)for f in Mlist for j in range(q))
assert not reduce(V[idx[0]],{max(f):f for f in Mlist}) 
print('noncharacter multiplier dimension',len(Mlist),'first intersection dimension',dimtrace[0],flush=True)
# Measured local closed packet acquisition on all actual singleton seeds (including unit).
def preimage(z):
 z=reduce(z,H);v={}
 while True:
  L0=[k for k in z if k in J]
  if not L0:break
  k=max(L0);a=z[k];q0,rel=J[k];sub(z,q0,a)
  for t,c in rel.items():sub(v,V[t],-a*c)
 return None if z else v
def canonical(U):
 # triangular basis made fully reduced (same rank regardless pivot order)
 A0={k:dict(v)for k,v in U.items()}
 for k in sorted(A0):
  for j in sorted(A0):
   if j>k and k in A0[j]:sub(A0[j],A0[k],A0[j][k])
 return tuple((k,tuple(sorted(v.items())))for k,v in sorted(A0.items()))
def local_closure(U,cap=40):
 U=dict(U)
 while True:
  B0=list(U.values());progress=False
  for i,a in enumerate(B0):
   for b in B0[i:]:
    v=preimage(prod(a,b))
    if v is None:return None
    if insert(v,U):progress=True
    if len(U)>cap:return None
  if not progress:return U
compatible_edges=[];packets={}
for i in range(m):
 U={};insert(V[idx[0]],U);insert(V[i],U)
 z=local_closure(U)
 assert z is not None
 packets[canonical(z)]=len(z)
for i in range(1,m):
 for j in range(i+1,m):
  if preimage(prod(V[i],V[j])) is None:continue
  compatible_edges.append((i,j))
  U={};insert(V[idx[0]],U);insert(V[i],U);insert(V[j],U)
  z=local_closure(U)
  if z is not None:packets[canonical(z)]=len(z)
print('local pair-compatible',len(compatible_edges),'closed packets',dict(collections.Counter(packets.values())),flush=True)
# Mechanical max-overlap tree of distinct rank3 packets; include uncovered singleton packets if needed.
U=[dict((i,dict(v))for i,v in key)for key,r in packets.items()if r==3]
covered=[False]*m
for U0 in U:
 for i,v in enumerate(V):
  if not reduce(v,U0):covered[i]=True
for i in range(m):
 if not covered[i]:
  B0={};insert(V[idx[0]],B0);insert(V[i],B0);U.append(B0)
A0={}
for u in U:
 for v in u.values():insert(v,A0)
edges=[]
for i,u in enumerate(U):
 for j,v in enumerate(U[:i]):
  a=dict(u)
  for w in v.values():insert(w,a)
  ov=len(u)+len(v)-len(a);edges.append((ov,i,j))
parent=list(range(len(U)))
def root(i):
 while parent[i]!=i:parent[i]=parent[parent[i]];i=parent[i]
 return i
wt=0;wh=collections.Counter()
for w,i,j in sorted(edges,reverse=True):
 a=root(i);b=root(j)
 if a!=b:parent[a]=b;wt+=w;wh[w]+=1
deficit=sum(map(len,U))-wt-len(A0)
print('packet cover',len(U),'initial rank3 covers',sum(covered),'global span',len(A0),'max tree weight',wt,'deficit',deficit,flush=True)
# GF2 affine pins rank/consistency; chi_f=±1 => phase functional f dot phi = 0/1.
E={};contr=False
for f,b in pins:
 while f:
  k=f.bit_length()-1
  if k in E:g,c=E[k];f^=g;b^=c
  else:E[k]=(f,b);break
 else:
  if b:contr=True;break
out={'scope':'exact one-step cross-field symmetric-square frequency-quotient over actual raw odd chart; zero quotient or contradictory binomial implies exact NO only','N':n,'raw_sha256':hashlib.sha256(raw).hexdigest(),'GF2_dimension':d,'actual_characters_including_constant':m,'F3_linear_relation_rank':len(L),'F3_linear_quotient_dimension':q,'frequency_count':len(P),'pair_collision_count':nc,'symmetric_square_dim':q*(q+1)//2,'collision_relation_rank':len(H),'zero_frequency_count':len(zero),'proportional_signature_pins':len(pins),'GF2_pin_rank':len(E),'GF2_pin_contradiction':contr,'actual_frequency_relation_rank':m-len(J),'zero_example':hex(zero[0])if zero else None,'closed_character_count':len(closed),'closed_character_rank':len(CG),'closed_character_labels_hex':[hex(s)for s in closed],'noncharacter_multiplier_dim':len(Mlist),'multiplier_dimension_trace':dimtrace,'multiplier_basis':[sorted(x.items())for x in Mlist],'compatible_actual_nonzero_pairs':len(compatible_edges),'closed_packet_histogram':dict(collections.Counter(packets.values())),'max_pair_seed_packet_rank':max(packets.values()),'rank3_packets_cover_actual_labels':sum(covered),'packet_cover_count':len(U),'packet_global_span_rank':len(A0),'max_overlap_tree_weight':wt,'max_overlap_tree_edge_histogram':dict(wh),'hidden_syndrome_deficit':deficit}
print(out,flush=True);open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
