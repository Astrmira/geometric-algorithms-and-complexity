# Sharp three- and four-live-port collisions occur in literal three-row navigation

For one nonprotected free cut, if r≥3 different proper shared suffix owners choose it, they must point from both sides: at most two remotely paid row slots are available for either orientation by the exact A2 neighbor/live theorem. Choose the participating source closest to the cut on each side. Its nearest forward middle-row neighbor must also be exceptional, lies strictly on the same side of the cut (otherwise the cut is protected), and is not participating in this block by the closest-source choice. The two witnesses are distinct, so k≥r+2. This does not require the prefixes to be live; with live prefixes the same bound follows. The two exact fixed-price examples below attain k=5 for r=3 and k=6 for r=4. They show the two-live-port colored-matching restriction is a real property of the geometry, not a redundant formal caveat. They do not prove hardness or failure of all other algorithms.

Both examples use rows −1,0,500 and physically ordinary columns 40,140 at their collision cut. Use the following ordered demands to force physical edges, exactly as for the k=3 certificate. In each line (source S, endpoint U : a,b), the two demanded payers are edge S–U for pair (S,a) and for pair (U,b). Forbid every alternate physical payer of one of these demands by price 1; all other edges get price 0 simultaneously. In each exact replay the union of all zero edges covers every original ordered demand, so every optimum has cost zero and all listed owners are unavoidable.

Shared left sources:
    (0,0) – (−400,500):   (2,500), (−400,0)
    (0,0) – (140,0):      (140,500), (40,0)
    (2,0) – (−399.5,500): (4,500), (−399.5,0)
    (2,0) – (140,−1):     (140,500), (40,−1)

Third live source (other side):
    (180,0) – (580,500):  (178,500), (580,0)
    (180,0) – (40,0):     (40,500), (140,0)

For r=3 use X={−400,−399.5,0,2,4,40,140,178,180,580}, exactly five exceptional columns {0,2,4,178,180}. For r=4 add columns 176,579.5 and the final fourth live source:
    (178,0) – (579.5,500): (176,500), (579.5,0)
    (178,0) – (40,−1):     (40,500), (140,−1)
The exceptional columns then are {0,2,4,176,178,180}. In all four cases the first local marked upper-row target is at normalized forward distance 2, and the later target at 138 or 140 lies in the retained horizon [2,252). Only the displayed opposite-horizontal prefix and suffix can pay those targets among zero-price edges, so no full payer or sign removal can cover the chosen unresolved row alone. Each prefix separately must own the displayed down demand of its unique ordinary upper endpoint, and each suffix owns the respective ordinary horizontal demand on the same free cut, using both eligible rows on both sides in the four-owner example. Exact arithmetic checks every physical ordered pair, every unique role and the original local exception tests. No counting of heuristic owner candidates.

Run python -B check.py | diff - RESULTS.txt.
