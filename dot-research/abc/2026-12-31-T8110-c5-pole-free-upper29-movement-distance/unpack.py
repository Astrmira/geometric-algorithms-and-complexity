from pathlib import Path
import sys,gzip,base64,hashlib
D=Path(__file__).parent
G={
 'k4':(3,284024,'50fe2bb8baa9504cca75435d566681d7c812a3d0183150aa446e2b0d302876ab'),
 'k5':(13,1136091,'6ff972a4ae0b5ef26cdd3f794dcd8e4a656526fea88ed9567768b596a077f583'),
 'qbelow':(2,84098,'abf901b3862d044b82f89edc86ec14ff593058fb68ba73130fd790d10c536d32'),
 'above':(3,178443,'92f5ded1579541436decf6b0e8caad4d4033ba00e1eb41d86c0fd83cb8f169ea')}
name=sys.argv[1];n,s,h=G[name]
raw=gzip.decompress(base64.b64decode(''.join((D/f'{name}-{i:02}.b64').read_text().strip()for i in range(n))))
assert len(raw)==s and hashlib.sha256(raw).hexdigest()==h
sys.stdout.buffer.write(raw)
