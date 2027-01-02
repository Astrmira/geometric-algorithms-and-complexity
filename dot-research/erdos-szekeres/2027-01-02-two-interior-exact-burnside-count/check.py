from math import comb
from itertools import combinations,product
from pathlib import Path
import json,sys,hashlib
P=Path(__file__).resolve().parent

def cat(n):return comb(2*n,n)//(n+1)
def formula(h):
 m=h//2;F=cat(h+1)-2**(h+1)+h+1;B=comb(2*m+1,m)
 T=(cat(m)-1)if h%2==0 else 0
 R=(B-2**(m+1)+1)if h%2==0 else 0
 U=2**(h%2)*B-(h+1)
 assert (F+T)%2==0 and(F+T+R+U)%4==0
 return {'h':h,'ordered_representations':F,'swap_fixed':T,'mirror_fixed':R,'swap_mirror_fixed':U,'orientation_preserving_unlabeled':(F+T)//2,'reflection_merged_unlabeled':(F+T+R+U)//4}

def words(h,r):
 R=[]
 for Z in combinations(range(h),r):
  v=sum(1<<(h-1-k)for k in Z)
  if v in((1<<r)-1,((1<<r)-1)<<(h-r)):continue
  a=[];z=0
  for k in range(h):z+=bool(v>> (h-1-k)&1);a.append(z)
  R.append((v,a))
 return R

def reverse(v,h):return sum(((v>>i)&1)<<(h-1-i)for i in range(h))
def exhaustive(h):
 F=T=R=U=O=M=0;A=(1<<h)-1;rev=[reverse(v,h)for v in range(1<<h)]
 for r in range(1,h):
  W=words(h,r)
  for a,s in W:
   for b,t in W:
    if not all(x<=y for x,y in zip(s,t)):continue
    X=(a,b);Y=(b^A,a^A);Z=(rev[a]^A,rev[b]^A);W0=(rev[b],rev[a]);F+=1
    T+=X==Y;R+=X==Z;U+=X==W0;O+=X<=Y;M+=X==min(X,Y,Z,W0)
 D={'h':h,'ordered_representations':F,'swap_fixed':T,'mirror_fixed':R,'swap_mirror_fixed':U,'orientation_preserving_unlabeled':O,'reflection_merged_unlabeled':M}
 assert D==formula(h);return D

def prefix_count(m):
 # Independent DP over height difference, two distinct stay symbols.
 Q={0:1}
 for _ in range(m):
  R={}
  for a,x in Q.items():
   for delta,w in((-1,1),(0,2),(1,1)):
    if a+delta>=0:R[a+delta]=R.get(a+delta,0)+w*x
  Q=R
 n=sum(Q.values());assert n==comb(2*m+1,m);return n

if __name__=='__main__':
 R=[];C=[]
 for h in range(3,13):
  x=exhaustive(h);print(x,flush=True);R.append(x)
 for h in range(3,101):C.append(formula(h))
 B=[prefix_count(m)for m in range(0,101)]
 O={'exhaustive':R,'closed_formula_h3_to_100':C,'prefix_pair_dp_m0_to_100':B}
 f=P/'result.json'
 if '--make'in sys.argv:f.write_text(json.dumps(O,separators=(',',':'))+'\n')
 else:assert json.loads(f.read_text())==O
 if (P/'manifest.json').exists():
  M=json.loads((P/'manifest.json').read_text());assert all((P/k).stat().st_size==v['bytes']and hashlib.sha256((P/k).read_bytes()).hexdigest()==v['sha256']for k,v in M['files'].items())
 print('MATCH all exact orbit counts and prefix DP',sum(x['ordered_representations']for x in R),flush=True)
