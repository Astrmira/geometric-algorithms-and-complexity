import ctypes as c,itertools as it,re,collections,time,sys,json,base64,zlib
def base(n):
 cyc=lambda x:all((i+1)%n not in x for i in x)
 V=[x for x in it.combinations(range(n),3) if cyc(x)];I={x:i+1 for i,x in enumerate(V)}
 B=[tuple(I[t] for t in it.combinations(f,3)) for f in it.combinations(range(n),5) if cyc(f)]
 B.extend((-I[f[::2]],-I[f[1::2]]) for f in it.combinations(range(n),6))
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
 V,B=base(16);B=[B[i] for i in [0,2,3,4,6,13,15,17,21,22,24,27,49,51,53,58,60,63,73,74,76,79,83,140,142,144,149,151,152,154,165,167,170,174,195,197,200,204,209,210,212,213,214,216,223,225,227,232,234,236,237,259,261,263,268,270,273,284,286,289,293,312,342,350,352,354,359,361,364,375,377,380,384,385,392,404,405,407,410,414,419,420,422,424,431,433,436,438,456,458,463,472,511,513,518,527,541,546,547,548,549,550,555,557,559,560,571,573,576,580,601,603,606,610,611,615,616,618,619,623,632,646,650,651,653,656,660,665,666,671,672,674,676,678,679,680,682,693,695,697,698,699,701,709,710,712,714,716,723,724,725,729,731,732,734,737,779,781,789,793,795,797,798,799,801,810,812,814,816,823,824,825,827,832,834,837,847,849,860,862,873,874,876,878,880,887,889,891,896,898,901,902,909,911,923,925,927,932,934,937,948,950,953,956,957,1178,1180,1182,1184,1186,1195,1197,1199,1201,1208,1210,1212,1217,1219,1222,1234,1245,1259,1261,1263,1265,1272,1274,1276,1281,1283,1286,1287,1294,1308,1310,1312,1317,1319,1322,1333,1335,1338,1342,1463,1465,1467,1469,1476,1478,1480,1485,1487,1490,1512,1514,1516,1521,1523,1526,1537,1539,1542,1546,1603,1605,1612,1614,1617,1628,1630,1633,1637,1653,1657,1658,1660,1663,1667,1672,1947,1949,1951,1960,1969,2002,2009,2011,2018,2038,2043,2183,2213,2215,2222,2242,2247,2321,2338,2388,2390,2392,2394,2395,2396,2405,2407,2409,2411,2418,2420,2422,2425,2427,2428,2429,2430,2432,2469,2471,2475,2482,2486,2491,2493,2496,2518,2520,2522,2527,2529,2532,2543,2545,2548,2552,2673,2675,2677,2679,2686,2688,2690,2697,2700,2722,2724,2726,2731,2733,2736,2749,2752,2756,2813,2815,2817,2822,2824,2827,2838,2840,2847,2868,2870,2873,2876,2877,2882,3038,3040,3051,3076,3107,3146,3163,3167,3198,3203,3207,3212,3213,3215,3217,3219,3226,3228,3230,3234,3237,3239,3240,3262,3264,3266,3271,3273,3276,3287,3289,3292,3296,3353,3355,3357,3362,3364,3367,3378,3380,3383,3408,3410,3413,3416,3417,3422,3439,3443,3499,3503,3534,3536,3549,3551,3553,3558,3560,3563,3574,3576,3579,3583,3604,3606,3609,3612,3613,3618,3654,3656,3659,3663,3668,3669,3674,3675,3677,3678,3679,3681,3683,3694,3696,3698,3700,3710,3711,3713,3720,3722,3727,3775,3777,3779,3781,3790,3791,3792,3794,3801,3803,3808,3836,3839,3841,3843,3850,3852,3857,3875,3877,3882,3891,4060,4062,4063,4064,4066,4075,4077,4079,4086,4088,4093,4124,4126,4128,4135,4137,4142,4160,4162,4167,4176,4217,4264,4266,4268,4275,4277,4282,4300,4302,4307,4316,4323,4355,4357,4362,4371,4385,4390,4392,4417,4426,4601,4603,4610,4612,4617,4646,4648,4653,4665,4667,4669,4786,4788,4793,4809,4864,4881,4885,4887,4889,4891,4900,4902,4904,4911,4913,4918,4949,4951,4953,4960,4962,4967,4985,4987,4992,5001,5089,5091,5093,5100,5102,5107,5125,5127,5132,5141,5180,5182,5187,5196,5210,5215,5217,5228,5236,5241,5272,5277,5326,5328,5333,5345,5349,5404,5421,5425,5427,5429,5436,5438,5443,5461,5463,5468,5477,5516,5518,5523,5532,5546,5578,5600,5606,5616,5620,5621,5623,5628,5637,5656,5658,5670,5676,5677,5679,5681,5682,5683,5685,5694,5696,5698,5699,5700,5707,5709,5711,5716,5718,5721,5758,5760,5762,5764,5771,5773,5775,5780,5782,5785,5793,5795,5807,5809,5811,5816,5818,5821,5822,5827,5832,5834,5837,5841,5962,5964,5966,5968,5975,5977,5979,5984,5986,5989,6011,6013,6015,6020,6022,6025,6026,6036,6038,6041,6045,6102,6104,6106,6113,6116,6127,6129,6132,6136,6157,6159,6162,6166,6171,6327,6329,6336,6361,6435,6452,6502,6504,6505,6506,6508,6515,6517,6519,6524,6526,6529,6551,6553,6555,6562,6565,6576,6578,6581,6585,6642,6644,6646,6651,6653,6656,6667,6669,6672,6676,6697,6699,6702,6706,6711,6728,6788,6838,6840,6842,6847,6849,6852,6863,6865,6868,6872,6893,6895,6898,6902,6906,6943,6945,6948,6952,6957,6963,6964,6966,6967,6968,6970,6971,6979,6983,6984,6990,6992,6997,7028,7030,7032,7039,7041,7046,7055,7057,7062,7064,7066,7071,7074,7078,7080,7168,7170,7172,7179,7181,7186,7195,7197,7206,7211,7220,7259,7261,7266,7275,7289,7405,7407,7412,7424,7426,7428,7483,7504,7506,7508,7517,7522,7547,7556,7559,7595,7597,7602,7609,7611,7614,7625,7630,7679,7700,7702,7705,7707,7716,7730,7750,7755,7756,7758,7759,7760,7762,7769,7771,7773,7777,7778,7780,7782,7783,7805,7807,7809,7814,7816,7819,7830,7832,7835,7839,7896,7898,7900,7907,7910,7921,7923,7926,7930,7951,7956,7960,7965,8042,8092,8094,8096,8101,8103,8106,8117,8119,8122,8126,8147,8149,8152,8156,8160,8161,8162,8164,8169,8197,8199,8202,8211,8212,8217,8218,8220,8222,8231,8236,8254,8256,8261,8268,8270,8273,8309,8311,8312,8316,8323,8325,8328,8339,8393,8414,8416,8419,8421,8430,8444,8464,8470,8472,8473,8474,8479,8481,8484,8497,8500,8504,8525,8527,8530,8534,8538,8539,8575,8577,8580,8584,8589,8590,8595,8596,8598,8599,8601,8603,8612,8626,8645,8646,8651,8652,8654,8657,8661,8666,8672,8673,8679]];print('BASE',len(V),len(B),flush=True)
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
 print('CERT64',base64.b64encode(zlib.compress(json.dumps(proof,separators=(',',':')).encode(),9)).decode(),flush=True)
if __name__=='__main__':main()
