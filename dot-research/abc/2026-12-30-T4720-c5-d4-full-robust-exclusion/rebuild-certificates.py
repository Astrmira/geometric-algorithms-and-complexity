from pathlib import Path
from hashlib import sha256
p=Path(__file__).resolve().parent
data=b''.join(q.read_bytes() for q in sorted((p/'certificates-parts').iterdir()))
assert len(data)==185249 and sha256(data).hexdigest()=='255b1821a18f7598f88ff94fafb587de04b84c77d7d463088b0d550a6f497acd'
(p/'certificates.json').write_bytes(data)
print('certificates.json SHA256 verified')
