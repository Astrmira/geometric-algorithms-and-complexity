# Two-ray articulation kernel and exact five-branch law

## Theorem
Let G be a strict navigating graph of distinct planar sites without three collinear, with arbitrary distance ties. At any articulation p, list all other actual sites by cyclic polar angle about p, marking the component of G−p. The number of consecutive inter-component transitions is at most FIVE. Thus the removal of p leaves at most five components, which is sharp, and if five occur each occupies exactly one circular run.

Fix any one component A of G−p and aggregate all others into a single foreign class. In this binary circular word there are at most four transitions and hence at most TWO foreign runs. Pick one actual vertex b in each foreign run. The at most two actual radial segments p-b form an EXACT visibility kernel:
for **every actual chord xy with x,y∈A**, avoiding these selected segments is equivalent to avoiding ALL foreign radial segments p-t with t∉A∪{p}. The same holds for radial edges from p trivially, since they share p. Two representatives can be genuinely necessary.

This new theorem reduces the visibility-only external-gate base in T16030 and T16050 to at most two rays per articulation of a block. For K, the inward component at its gate p is the component of G−p containing K\{p}; all sites assigned outside this gate are the foreign class. Thus at most 2 a_K actual outward segments suffice, where a_K counts articulation gates in K. This is exact geometric constraint compression, not a claim that arbitrary external-query/test target lists compress to two labels. All true navigation rows remain.

## 1. Five transitions
For x,y belonging to different components G−p, the original strict decreasing routes x→y and y→x must pass p. Hence |xy|>max(|xp|,|yp|). With p as origin this gives

    2 x·y < min(|x|²,|y|²) ≤ |x||y|,

so the smaller angle between the two rays exceeds π/3. In the circular ray order, every adjacent pair from different components therefore has a directed angular gap strictly greater than π/3. Those gaps sum to at most 2π, so there are at most five transitions. If there are k≥2 nonempty components, there are at least k transitions; if k=5 each occurs in exactly one run.

For the binary A/foreign classes, the transition count is even, positive, and at most five, hence either two or four. Foreign runs therefore number one or two.

## 2. Exact visibility equivalence
If chord xy with endpoints in A avoids every foreign segment, it avoids their subset. Conversely suppose it properly crosses foreign segment p-t. The open minor angle interval from x-p to y-p of length <π contains the actual ray t-p. No three collinear ensures that both chord directions are distinct and not opposite, and that no foreign ray lies at an interval endpoint. All chord endpoint labels are inward A; therefore the entire maximal circular foreign run containing t is contained in this angular interval. This remains valid if the angular order wraps through 0; unwrap about any ray inside the interval. The representative b of that run also lies strictly inside, so the straight segment xy meets the positive ray p+λ(b−p) with λ>0.

That intersection is on the FINITE representative segment. For every z∈conv(A∪{p}), the cross-route property gives |zp|<|zb|, since each vertex of A and p lies in that open halfplane and it is convex. In particular on the ray, |zp|²<|zb|² implies λ²<(1−λ)² and λ<1/2. Consequently 0<λ<1/2 is a proper intersection with p-b. This contradicts selected visibility. No approximation to angular direction or target distance has been made.

The two-ray reduction can therefore replace the full B_K ray base in the preceding cactus and general block theorems: it is a subset of the already proved plane outward base. At any selected outward first contact its inward gate shortens and jointly covers all assigned true targets exactly as before. Every locally chosen edge visible to the reduced base is visible to the full base by this theorem. Thus whole-plane interblock separation and exact costs/row guarantees remain unchanged.

## 3. Sharp physical examples
Two representatives can be needed even for a true vertex-biconnected block. Take

    p=(0,0), a1=(100,3), a2=(98,−5),
    a3=(−99,4), a4=(−102,−2),
    b=(2,100), c=(−3,−100).

Use the complete graph on p,a1,a2,a3,a4 plus leaves p-b,p-c. All original ordered rows strictly navigate (exact native check), all triples noncollinear. The inward component of the complete block at p has two foreign runs, singleton b and c. Chord a1-a3 properly crosses p-b but not p-c; chord a2-a4 crosses p-c but not p-b. Thus no one-ray subset of the full finite foreign rays is an equivalent visibility kernel for all block chords. A two-ray representative set is necessary in this exact sense; this is not a graph-edge or cost lower bound for the navigating output.

For sharpness of five branches, take p=(0,0) and ten stations in order of the following five pairs:

    (9997,−250),(10001,260);
    (3329,9437),(2845,9598);
    (−7952,6087),(−8255,5676);
    (−8252,−5686),(−7954,−6101);
    (2859,−9612),(3347,−9457).

Connect p with both stations in each pair and include the within-pair edge. This exact integer five-triangle windmill is strictly navigating, has no three collinear, and deleting p leaves five two-point components. The circular word has five transitions. Hence the planar articulation-component bound cannot be reduced.

## 4. Independent gate shortening remark
The same cross-angle geometry yields the earlier angular gate transfer: any chord xy spanning a foreign ray has angle at p >120 degrees and p jointly strictly improves every actual target improved by either directed chord. If a true target is foreign, a strict route through p proves it. If inward and y improves x but p does not, both x·t,y·t>0; the overlapping positive-dot angular hemispheres force t's ray within 30 degrees of the foreign ray (x,y each >60 degrees away on opposite sides, separation via foreign ray <180), contradicting the cross-branch >60 bound. Both replacement radial lengths are shorter, and their total ≤(2/√3)|xy|. This does not imply that independently purchasing p-spokes within a component automatically keeps it plane; the established first-contact constructions supply that separate compatibility.

## 5. Exact controls
Self-contained Python verifier sorts rays via integer half-plane/orientation comparisons, computes all actual articulation components, and checks cross-angle and strict route consequences. For EVERY potential chord within an entire inward component (even not originally selected and beyond any specific block), compares intersection with all foreign radial segments versus the selected representative subset, using actual integer determinants. Checks the two-necessary and five-sharp fixtures explicitly. 532 actual navigating stocks, 619 articulation points, 1,287 inward-component controls, 4,924 cross-angle comparisons, 12,595 all-chord visibility comparisons, 63 real foreign-spanning chords, 636 true gate transfer rows. Full 5,023 rays compressed to 1,288 representatives. The two-run physical stock is the current exact example where two are genuinely needed. Analytic proof covers arbitrary cardinality, not only finite experiments.
