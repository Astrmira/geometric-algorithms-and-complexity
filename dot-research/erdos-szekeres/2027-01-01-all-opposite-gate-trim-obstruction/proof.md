# One real six-outer-vertex stock defeating consecutive periodic trimming for every opposite gate choice

## 1. The statement

The previous gates6_flexible_trim9_final proves that a particular six-outer-vertex gate choice admits no flexible consecutive-six-step trim assignment, even after arbitrary legal angular-event positions and arbitrary padding. Here we strengthen that obstruction to **all opposite gate choices simultaneously on one real stock**.

Use the actual six hull vertices H in counterclockwise order:

    (100000000,0),
    (50000000,86602540),
    (-50000000,86602540),
    (-100000000,0),
    (-50000000,-86602540),
    (50000000,-86602540).

The eleven inner points Q are

    (-1363,9634), (-1424,-7763), (-5107,-734),
    (3062,8559), (-7083,3887), (1388,3963),
    (-8079,3679), (6352,7773), (-2733,-8778),
    (4901,-9320), (3080,909).

The resulting one fixed real stock has 17 points, general position, exactly those six hull vertices, and maximal convex-subset size χ=6. Every line through two inner points strictly separates **all three opposite pairs** (v_0,v_3),(v_1,v_4),(v_2,v_5), so all are genuinely available first/second three-edge gate choices.

For each of those gate choices, even allowing every long label, all actual gate-inequality-compatible event positions with coordinatewise angular monotonicity (not just the canonical gate scan), every consecutive six-step T-periodic crop of that label, and permission to discard recorded events outside its chosen crop, no assignment can give distinct short interior codes to all eleven inner points. This is an exact simultaneous obstruction on one real stock, not a choice-dependent family of stocks.

For each single-inner-point deletion, at least one choice of the three gate pairs becomes feasible again, with explicit actual event-position/path/code witnesses. Thus this stock is deletion-minimal for the **all gate choices fail** property relative to its prescribed fixed hull; we do not claim globally smallest cardinality of any such real stock.

The result only falsifies this particular consecutive-crop route toward a 26-inner-point bound. It is not a counterexample to the Erdős–Szekeres conjecture, which would require more than 32 total points here, and does not rule out arbitrary nonconsecutive step deletion, another encoding, or a different geometric argument.

## 2. Exact flexible model and geometry

Use exactly the 54 full path labels, their 62 admissible (label, consecutive crop code) choices, and the finite Boolean formula proved equivalent to the flexible event-coordinate model in gates6_flexible_trim9_final. We recall its essential constraints.

A full gate path goes from (0,3) to (4,7), consists of eight unit right/up steps, and lies in the band 1≤Y−X≤5. A chosen six-step consecutive crop from vertex k to vertex k+6 (k=0,1,2) is admissible when the final vertex is T of the first, where T(X,Y)=(Y,X+6). Its twisted periodic extension determines one of the 26 interior periodic codes. The finite label/code choice universe is computed from these paths exactly (no other padding restriction).

For each fixed actual gate pair, sort its actual forward inner edges in their actual angular order; forward means entering the first three-edge hull chain and leaving the second. At x→y with actual entry index a and exit b in that gate numbering, choose integer vertex positions on the selected full paths of x and y satisfying

    a≤X_x<X_y<b≤Y_y<Y_x<6+a.

Positions for each point must be coordinatewise nondecreasing along its true ordered incident events. The chosen six-step crop itself is **not** required to contain these event positions. Distinctness applies only to the periodic code of each chosen crop. This is the broadest model tested in the preceding packet and includes arbitrary coordinate slack/redistribution while keeping the actual gate inequalities and literal consecutive trim rule.

check.py independently checks 680 triple determinants for general position, that the six H vertices are precisely the actual hull, and all 55 inner pairs for each of the three gate separations (165 strict products). It also checks both sides of every inner line contain at least two H vertices. It exhaustively computes the true convex hull of all 19,448 seven-element subsets of H∪Q; the hull-size histogram is

    3: 2249, 4: 12225, 5: 4663, 6: 311.

No subset of seven is convex; hereditary convex position and the six outer vertices certify χ=6. Thus all three exact formula instances apply to one genuine geometric stock.

## 3. Why three checks account for all six ordered gate directions

Interchanging the roles of the two gate chains for this same opposite vertex pair reverses every actual forward edge, changes the gate numbering by three, and preserves the chronological order of the forward events (both directions in each pair comparison are negated, so cross-product comparison is unchanged on the shifted open half-circle).

In the old numbering, an edge x→y has entry a∈{0,1,2}, exit b∈{3,4,5}. The new edge y→x has entry a'=b−3, exit b'=a+3.

Apply to every full path vertex the invertible involution

    R(X,Y)=(Y−3, X+3).

It sends (0,3) to itself and (4,7) to itself, exchanges horizontal/vertical steps, and sends band gap Y−X to 6−(Y−X), preserving the band. The old gate inequalities transform into the new ones because, with the edge endpoints exchanged,

    a'=b−3 ≤ Y_y−3 < Y_x−3 < a+3=b'
          ≤ X_x+3 < X_y+3 < b+3=6+a'.

These are exactly a'≤X'_y<X'_x<b'≤Y'_x<Y'_y<6+a' for R on the old source/target coordinates. The map preserves local coordinatewise angular monotonicity. It also commutes exactly with the twist:

    R(T(X,Y))=(X+3,Y+3)=T(R(X,Y)).

Therefore a consecutive-six-step crop satisfying endpoint T equality remains such a crop at the same vertex positions. Applying R to the periodic extension gives a bijection on the 26 interior periodic paths, hence on their unique codes. It preserves code distinctness across points. It is its own inverse, so feasibility of the flexible model is equivalent under gate-role reversal in either direction. This proves that the three opposite-pair tests exhaust all six ordered 3+3 gates of the fixed cyclic hull. No projective metric or sign-order possibility within these six gate choices was omitted.

## 4. Independent exact finite exclusions

For each of the three gate choices, the checker rebuilds the full Boolean formula of §2 from its actual stock event order and gate entry/exit indices, using the exact equivalent construction established in gates6_flexible_trim9_final. Each formula has 2,002 variables and 141,922 clauses. CaDiCaL 3.0.0 under python-sat 1.9.dev28 generated the three traces. Independent watched-literal reverse unit propagation replay proves all three UNSAT:

| gate start | records | RUP additions | deletions | RAT additions |
|---|---:|---:|---:|---:|
| 0 | 160,482 | 79,884 | 80,598 | 0 |
| 1 | 160,537 | 79,911 | 80,626 | 0 |
| 2 | 160,549 | 79,930 | 80,619 | 0 |

Each reaches the empty clause. The proof stream checks the raw SHA-256 separately for all three gate instances and validates every added clause. Thus the all-gate failure is a finite exact theorem, not a search failure.

Raw proof sizes and digests:

* gate 0: 4,097,951 bytes, f2a1963f613c545f0aa5407598b450031c44b1c48f0b8390bffcfdb247e8b5a3;
* gate 1: 4,098,430 bytes, 76d1e41bd327dc6ea9ffd0781b6deaaa6c1bee2c6b8518fb6e263c184a766717;
* gate 2: 4,098,466 bytes, 017ef9eaf94e7eb66004f6245e2f2ab769869d91f17d8177fce37f202dab12b7.

We join the three raw traces in gate order with a single zero byte between them, compress with xz/LZMA, base64 encode and split into the manifest-listed pieces. Replaying check.py reconstructs each original trace, checks these three individual hashes and does the independent exact verification with Python standard library only. The compressed concatenation is much smaller than three independent zipped traces.

## 5. True deletion witnesses and reproducibility

For each of the eleven possible single-inner-point deletions, witness.json specifies a gate choosing the first chain starting at the following original hull index (indexed by deleted inner point 0,...,10):

    1,0,0,1,0,1,0,1,1,1,0.

The same file gives ten actual (full label, short code) choices and all 45 actual angle-event endpoint positions for each deletion. The standard-library checker verifies every such choice against the finite path/crop universe, all distinct codes, all real gate inequalities with the actual event order, and the local monotonic positions. Hence every single deletion permits some gate choice, and restricting that assignment also gives feasibility for any further inner deletions. This establishes deletion minimality of **all three choices failing**, relative to the fixed stock and hull; it is not global minimum cardinality.

Concatenate proof-*.b64 in numeric order to proof.b64 and run

    python check.py proof.b64 witness.json

with Python standard library. All geometry, model generation, deletion witnesses, hashes and RUP verification are performed by this replay. The separate proof of gate reversal equivalence in §3 explains why no additional three reversed-role formulas are needed.
