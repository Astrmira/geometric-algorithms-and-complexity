import sys,gzip,base64,hashlib
from pathlib import Path
D=Path(__file__).parent
G={'scan':('scan.b64',220518,'0adb9f700efd7d7b1dc1b6b37caf2d41d833fcac282e9d5b357af2704e6cb25c'),'60':('low-60.b64',70916,'da75ca35e2addb8acd17bcecfd8aa64dfc3ce1c459675a1f0314e2f65a130b59'),'61':('low-61.b64',70717,'4558ff9d4305a473e6709327cc7a4bf269970fd30c83122c56e6438a845a55d5'),'126':('low-126.b64',2230,'b4ddae4d7fd54b26eedf974747acacf37b075669066586d5be446f0f419c8355')}
f,s,h=G[sys.argv[1]];raw=gzip.decompress(base64.b64decode((D/f).read_text()));assert len(raw)==s and hashlib.sha256(raw).hexdigest()==h
sys.stdout.buffer.write(raw)
