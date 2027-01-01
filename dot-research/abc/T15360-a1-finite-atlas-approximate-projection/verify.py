import json,random,itertools,bisect,math
from fractions import Fraction as F
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def n2(a):return dot(a,a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(t,a):return tuple(t*x for x in a)
def stereo(t):
 r=n2(t);return tuple(2*x/(1+r) for x in t)+((1-r)/(1+r),)
def pair2(v,w):return n2(sub(v[0],w[0]))+n2(sub(v[1],w[1]))
def xi(v,e):
 x,n,d,s=v;return n2(sub(e,x))+2*d*dot(n,sub(x,e))
def sqrtlo(x,L=40):
 a=math.isqrt((x.numerator << (2*L))//x.denominator);lo=F(a,1<<L)
 assert lo*lo<=x<(lo+F(1,1<<L))**2
 return lo
def run():
 rng=random.Random(60570);B=F(1,2**24);A2=64;C0=1000;Cd=12;M=F(100);rho=1+F(Cd,M)
 stats={k:0 for k in ('banks','queries','atlas_entries','residuals','squared_projection','approx_pair','pass_checks','cover_containment','passing_containment','default_controls','code_pairs','raw_lowers','wet_explicit','wet_default','exact_scans','exact_reads')}
 for b in (2,3,4):
  for axis in (0,1):
    widths=tuple(F(1)+F((i+axis)%2,2) if axis else F(1) for i in range(b))
    def K(e):return all(abs(x)<=w for x,w in zip(e,widths))
    normals=[tuple(F(s) if i==j else F(0) for i in range(b)) for j in range(b) for s in (-1,1)]
    normals += [stereo(tuple(F(rng.randrange(-4,5),rng.randrange(2,9)) for i in range(b-1))) for j in range(12)]
    normals=list(dict.fromkeys(normals));Q=[]
    for n in normals:
      assert n2(n)==1
      free=sum(x==0 for x in n)
      for rep in range(4 if free else 2):
        x=tuple(w if z>0 else -w if z<0 else F(rep,2048) for z,w in zip(n,widths))
        d=F(rng.randrange(2,9),4);s=B*2**(4+rep%2)
        assert K(x) and dot(n,x)==sum(abs(z)*w for z,w in zip(n,widths))
        Q.append((x,n,d,s))
    # finite dyadic representative cover at pair radius sqrt(s)
    atlas=[]
    for i,v in enumerate(Q):
       if not any(Q[j][3]==v[3] and pair2(v,Q[j])<=v[3] for j in atlas):atlas.append(i)
    assert all(any(Q[j][3]==v[3] and pair2(v,Q[j])<=v[3] for j in atlas) for v in Q)
    E=[tuple(F(0) for i in range(b))]
    for x,n,d,s in Q:
      for t in (F(0),B/8,B/4,4*B,s/4,s,16*s):
        e=mul(1-t,x);assert K(e);E.append(e)
      e=mul(1-B/2,x)
      for j in range(b):
        v=tuple(F(1,16)*B if i==j else F(0) for i in range(b))
        if K(add(e,v)):E.append(add(e,v))
    for _ in range(20):
        E.append(tuple(F(rng.randrange(-4,5),8) for i in range(b)))
    E=list(dict.fromkeys(E));stats['banks']+=1;stats['queries']+=len(Q);stats['atlas_entries']+=len(atlas);stats['residuals']+=len(E)
    rows=[[xi(v,e) for e in E] for v in Q];assert all(min(row)>=0 for row in rows)
    wet=[any(rows[j][i]<=C0*Q[j][3] for j in atlas) for i in range(len(E))]
    group={};rep=[]
    for e,w in zip(E,wet):
      if w:
        key=tuple(x//B for x in e);group.setdefault(key,e);rep.append(group[key]);stats['wet_explicit']+=1
      else:rep.append(None);stats['wet_default']+=1
    proj=[F(rng.randrange(0,11),1024)**2 for e in E]
    for i,v in enumerate(Q):
      x,n,d,s=v;query=add(x,mul(d,n))
      XP=tuple(max(-w-B,min(w+B,y)) for y,w in zip(query,widths))
      dp2=n2(sub(query,XP));lo=sqrtlo(dp2);NP=mul(1/lo,sub(query,XP))
      assert 0<=d*d-dp2<=Cd*B and n2(sub(x,XP))<=d*d-dp2;stats['squared_projection']+=1
      assert n2(sub(XP,x))+n2(sub(NP,n))<=100*B;stats['approx_pair']+=1
      found=[]
      for j in atlas:
        xj,nj,dj,sj=Q[j]
        if n2(sub(XP,xj))+n2(sub(NP,nj))<=A2*sj:
          found.append(j);stats['pass_checks']+=1
          assert pair2(v,Q[j])<=121*sj
          for va,vr in zip(rows[i],rows[j]):
             if va<=sj:assert vr<=C0*sj;stats['passing_containment']+=1
      assert any(Q[j][3]==s and pair2(v,Q[j])<=s for j in found)
      for j in found:
         if Q[j][3]==s and pair2(v,Q[j])<=s:
           for va,vr in zip(rows[i],rows[j]):
              if va<=s:assert vr<=C0*s;stats['cover_containment']+=1
      Ldef=max(Q[j][3] for j in found);assert Ldef>=s/2
      raw=[];lower=[]
      for e,u,val,p in zip(E,rep,rows[i],proj):
         if u is None:
            L=dp2+Ldef;assert val>Ldef;stats['default_controls']+=1
         else:
            rs=n2(sub(query,u))
            assert xi(v,u)<=M*val+M*B and val<=M*xi(v,u)+M*B
            stats['code_pairs']+=1
            z=max(0,(rs-dp2)/M-rho*B);L=dp2+z
            assert val<=M*M*z+(M*M*rho+M)*B
         assert L<=val+d*d;stats['raw_lowers']+=1
         raw.append(p+val+d*d);lower.append(p+L)
      order=sorted(range(len(E)),key=lambda i:(lower[i],i))
      for k in (1,3):
        actual=sorted((s,i) for i,s in enumerate(raw))[:k];held=[];reads=0
        for j in order:
           if len(held)==k and lower[j]>held[-1][0]:break
           bisect.insort(held,(raw[j],j));held=held[:k];reads+=1
        assert held==actual and reads==sum(L<=actual[-1][0] for L in lower)
        stats['exact_scans']+=1;stats['exact_reads']+=reads
 print(json.dumps(stats,indent=2,sort_keys=True))
if __name__=='__main__':run()
