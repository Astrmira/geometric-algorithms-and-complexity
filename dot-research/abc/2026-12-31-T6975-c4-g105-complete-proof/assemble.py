"""Lossless final G=21/2 proof assembly from frozen original packet streams.

Restore private input-manifest segments to inputs/classN/LABEL/000.b64 etc.,
then run this script. Every segment canonical base64 string, packet XZ byte
stream and raw JSONL record stream is SHA-checked. Only public-safe final
certificate files and manifest are emitted; private source-note locators
are not copied into the output manifest. No optimization is used.
"""
from pathlib import Path
import json,lzma,base64,hashlib,argparse,collections
from codec import encode,decode
D=Path(__file__).resolve().parent
H=lambda x:hashlib.sha256(x).hexdigest()
ap=argparse.ArgumentParser()
ap.add_argument('--binary-only',action='store_true',help='omit optional canonical JSONL.XZ duplicate')
opt=ap.parse_args()
M=json.loads((D/'private-input-manifest.json').read_text(encoding='utf-8'))
assert M['G']=='21/2' and sorted(c['class'] for c in M['classes'])==list(range(7))
done={'G':'21/2','format':'C4GX1 complete lossless positive-integer certificate','classes':[],'files':{}}
def save(name,data):
 p=D/name
 if p.exists():assert p.read_bytes()==data,name
 else:
  with p.open('xb') as f:f.write(data)
 done['files'][name]={'bytes':len(data),'sha256':H(data)}
for z in M['public_source_texts']:
 name=z['output'];raw=(D/name).read_bytes()
 assert len(raw)==z['bytes'] and H(raw)==z['sha256'],name
 save(name,raw)
for c in M['classes']:
 cl=c['class'];rr=[]
 for packet in c['packets']:
  A=[]
  for i,z in enumerate(packet['segments']):
   p=D/'inputs'/f'class{cl}'/packet['label']/f'{i:03d}.b64'
   lines=p.read_text(encoding='ascii').splitlines()
   assert len(lines)==z['lines']
   canonical=''.join(lines).encode('ascii')
   assert len(canonical)==z['base64_chars'] and H(canonical)==z['base64_sha256']
   A.extend(lines)
  enc=base64.b64decode(''.join(A),validate=True)
  assert len(enc)==packet['xz_bytes'] and H(enc)==packet['xz_sha256']
  raw=lzma.decompress(enc)
  assert len(raw)==packet['raw_bytes'] and H(raw)==packet['raw_sha256']
  R=[json.loads(z) for z in raw.splitlines()]
  assert len(R)==packet['records']
  rr.extend(R)
 packed=encode(cl,rr);idx,B=decode(packed);assert idx==cl
 counts=collections.Counter(z['branch'][0] if z['kind']=='branch' else 'leaf' for z in B)
 L=counts['leaf'];S=len(B)-L;W=sum(len(z['cert']['weights']) for z in B if z['kind']=='leaf')
 assert (L,S,W)==(c['leaves'],c['splits'],c['weights'])
 assert dict(counts)==c['branch_counts']
 jraw=('\n'.join(json.dumps(z,separators=(',',':')) for z in B)+'\n').encode()
 binary=f'class{cl}.c4gx.xz';human=f'class{cl}.jsonl.xz'
 bx=lzma.compress(packed,preset=6);jx=lzma.compress(jraw,preset=6)
 E=c['binary_expected']
 assert (len(packed),H(packed),len(bx),H(bx))==(E['binary_raw_bytes'],E['binary_raw_sha256'],E['binary_xz_bytes'],E['binary_xz_sha256'])
 assert (len(jraw),H(jraw),len(jx),H(jx))==(E['jsonl_raw_bytes'],E['jsonl_raw_sha256'],E['jsonl_xz_bytes'],E['jsonl_xz_sha256'])
 save(binary,bx)
 if not opt.binary_only:save(human,jx)
 done['classes'].append({'class':cl,'base_rows_including_box':c['base_rows_including_box'],'leaves':L,'splits':S,'weights':W,'holes':0,'records':len(B),'binary':binary,'binary_raw_bytes':len(packed),'binary_raw_sha256':H(packed),'jsonl':human,'jsonl_raw_bytes':len(jraw),'jsonl_raw_sha256':H(jraw),'branch_counts':dict(counts)})
 print('ASSEMBLED',cl,len(B),done['files'][binary],flush=True)
done['totals']={k:sum(c[k] for c in done['classes']) for k in ('leaves','splits','weights','holes')}
assert done['totals']==M['totals']
raw=(json.dumps(done,indent=2,sort_keys=True)+'\n').encode()
p=D/'manifest.json'
if p.exists():assert p.read_bytes()==raw
else:
 with p.open('xb') as f:f.write(raw)
print('manifest.json',len(raw),H(raw),flush=True)
