import random,json
from pathlib import Path
D=Path(__file__).resolve().parent
R=random.Random(712227)
banks=[]
def B(name,e,s,n=16):
 banks.append({'name':name,'exponents':e,'signs':s,'epsilon_power':48,'t':list(range(1,n+1))})
B('same-all-monotone',list(range(1,17)),[1]*16)
B('same-all-reverse',list(range(16,0,-1)),[-1]*16)
B('alternate-priority-sign',list(range(1,17)),[(-1)**i for i in range(16)])
B('bit-reversal',[(int(f'{i:04b}'[::-1],2)+1)for i in range(16)],[(-1)**(i.bit_count())for i in range(16)])
# Highly uneven exponent gaps (priorities unchanged), and signed mixed orders.
for j in range(6):
 e=list(range(1,17));R.shuffle(e);s=[R.choice([-1,1])for _ in range(16)]
 if j==0:s=[1]*15+[-1]
 if j==1:s=[-1]*15+[1]
 B('random-'+str(j),e,s)
(D/'input.json').write_text(json.dumps(banks,indent=2)+'\n')
