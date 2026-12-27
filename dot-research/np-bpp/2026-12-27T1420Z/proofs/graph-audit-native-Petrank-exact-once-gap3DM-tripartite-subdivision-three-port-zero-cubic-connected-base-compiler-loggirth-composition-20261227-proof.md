# Alternative fixed-gap compiler: Petrank exact-once 3DM-3 to connected cubic native base with dual three-cover

This alternative deterministic linear-size base compiler is independent of the earlier Feige exact5/triple-copy-deficit source. It starts directly from the bounded-occurrence hard-gap-at-location-one 3DM theorem, preserves an ALL-binary-word bad-row gap, and gives connected proper cubic row-simple base with true row-color tripartition (three disjoint dual exact covers) in both source cases. Composition uses the previously independently verified arbitrary connected cubic independent-lift all-word gap theorem, not a new lift claim or universal solver.

## 1. Primary source and exact source promise

Erez Petrank, *The Hardness of Approximation: Gap Location*, Computational Complexity 4 (1994), 133–157, author PDF https://csaws.cs.technion.ac.il/~erez/Papers/gap.pdf. Definition4.3 (PDF p17) MAX 3-DIMENSIONAL MATCHING-B takes triples in three disjoint element sets W,Y,Z, each element occurs at most B times. Objective counts elements occurring EXACTLY ONCE in any chosen subset of triples, not necessarily a packing. Theorem4.4 (PDF p18, parent screenshot independently checked) gives hard gap at location1 for B≥3. Thus for B=3 some fixed δ>0, NP-hard distinguish every element exactly covered from every binary subset failing exact-one on at least δ fraction of elements.

The actual theorem construction has equal parts: truth-setting and satisfaction-testing components are then copied three times with W,Y,Z cyclically permuted (garbage collection PDF pp20–21); each final part is sum of the three pre-copy sizes. Garbage collection adds triples on corresponding external elements, not new elements. All constructed elements belong to at least one triple (unused source variables omitted), and at most three by theorem. Take three parts of m elements, M actual triples, m≤M≤3m. We use this direct exact-once gap, not infer a stronger source theorem from packing approximation. General compiler works for any such balanced bounded-occurrence instance. An isolated element already precludes source perfect solution and can be handled directly on promise, but not present in primary construction.

Represent original elements as exact-one rows colored A/B/C; source triple material x has one incidence to each color, degree3, rows arity1..3. Source YES perfect, NO has ≥3δm original nonexact rows for every unrestricted binary word. Source may disconnected/duplicate row neighborhoods.

## 2. Exact subdivision of every source triple

Replace every source triple x by seven fresh materials x_A,x_B,x_C,z,w,v,t. In its original three rows replace with x_A at color A, x_B at B, x_C at C. Add nine internal binary exact-one rows, three per color:
    B:(x_A,z), C:(x_A,w),
    A:(x_B,z), C:(x_B,v),
    A:(x_C,w), B:(x_C,v),
    A:(v,t), B:(w,t), C:(z,t).
Every one of seven materials has exactly one incidence per color: x_A/x_B/x_C own original plus other two colors; z=B1,A3,C9; w=C2,A5,B8; v=C4,B6,A7; t=A7,B8,C9. All row pairs distinct. If nine internal rows exact, first/third force x_A=x_B, second/fifth force x_A=x_C, others consistent, z=w=v=1−x_A, t=x_A. Conversely any bit x has unique such extension. Thus actual source triple selection preserved. Incidence gadget connected and joins all three original endpoints, preserving each original component's connectivity.

Subdivide EVERY triple (not just one per component), ensuring original row scopes distinct even for paired element rows in Petrank construction: original rows of different colors use distinct x_A/x_B/x_C copies; same-color rows share no source triple (one element per part). Internal binary rows each contain subdivision labels absent original rows, pairs distinct. After subdivision rows3m+9M, m+3M per color, materials7M, each degree3 one per color. Missing row slots per color equal
    d=3(m+3M)−7M=3m+2M.
Each original connected component contains at least one triple and hence at least three actual binary missing slots per color.

## 3. Three-port zero completion and actual connectivity

Group missing slots, one actual slot per color. Introduce fresh p_A,p_B,p_C in respective old slots, and fresh u. Add cubic internal rows
    A:(u,p_B,p_C), B:(u,p_A,p_C), C:(u,p_A,p_B).
Every port now degree3 exactly one per color (its old slot plus two other-color rows), u degree3 one/color. If all three internal rows exactly one, subtract ordinary integer equations to get p_A=p_B=p_C=p; u+2p=1 Boolean ⇒p=0,u=1. Converse immediate. Thus actual forced-zero completion, not a padding assumption; any nonzero port implies at least one owned internal row bad.

Connectivity: order original incidence components in a chain. After subdivision each remains connected. For consecutive i,i+1 choose one fresh A and one C missing binary slot in comp i, one B slot comp i+1, complete by a zero gadget. Each comp uses at most one outgoing A,C and incoming B, available three per color from subdivision. Gadget internal connected via u, attaches each port to its actual outside row, hence chain connects all. Remaining deficits equal per color (one each used per link); group arbitrarily and complete, each new gadget attaches existing rows. No target knowledge. Final rows/materials equal
    n=3m+9M+3d=7M+4d=12m+15M≤57m.
Every row three distinct materials and every material three distinct row incidences, one per color. Rows distinct: original rows use disjoint source identifiers as above, old missing slots get fresh ports; internal binary rows distinct, contain labels absent original rows and each padded by unique port; filler rows within gadget distinct and private u occurs only there. Base may share row pairs (zero gadget) but proper connected cubic bipartite with no duplicate row scopes. Each whole row color is true dual exact cover, three disjoint equal-size covers, both source cases.

## 4. True completeness and all-word gap

Source exact subset extends through subdivisions with copies x, complements 1−x, and every zero gadget p=0,u=1. Actual all rows exact; degree count selected weight n/3.

For ANY binary word on cubic base, no weight condition, let B=#actual nonexact rows. A zero gadget faulty if any owned internal row bad; count≤B_fill by disjoint ownership. Mark a modified row (original source row or padded subdivision binary row) dirty if its own full row bad OR touched by port of faulty gadget. Each faulty gadget touches exactly three slots on at most three modified rows, hence b_dirty≤B_modified+3B_fill≤3B. On a clean modified row all ports from nonfaulty gadgets are zero, so ignoring them gives exact-one on original binary/source variables.

A subdivision faulty if any of its nine modified binary rows dirty, count≤#dirty subdivision rows due disjoint owner rows. Decode each source triple from its x_A bit (arbitrary for faulty subdivision). Nonfaulty subdivision all binary equations clean, so x_A=x_B=x_C. Clean original source row incident only to nonfaulty subdivisions decodes exact-one. Thus number b_src of source nonexact rows satisfies
    b_src ≤ #dirty original rows +3·#faulty subdivisions ≤3 b_dirty ≤9B,
because each faulty original triple affects only its three source element endpoints. Source NO arbitrary-subset exact-once gap gives b_src≥3δm, so EVERY binary native base word has
    B≥δm/3≥(δ/171)n.
This directly provides all-word ordinary row gap, not just legal weight or exact infeasibility.

For native legal selected weight W≤n/3, row multiplicity histogram n_j satisfies 3W=n−n_0+n_2+2n_3≤n ⇒n_0≥n_2+2n_3. Actual complement parity D=n_0+n_2, B=n_0+n_2+n_3≤(3/2)D. Thus every legal word in NO has D≥(2/3)B≥2δ n/513. No packing approximation assumption or hidden target. Gap constants conservative and source δ fixed.

## 5. Composition with prior verified generic independent lift

Earlier root theorem root-b2-native-independent-feige-triple-deficit-compiler-all-word-entropy-loggirth-promise-reduction-20261227-proof.md, §§3–4 (archived #3693), uses only proper connected cubic base with exact word OR all-binary-word bad-row gap B_base≥βn. It independently uniformly matches fibers for each actual base incidence with polynomial L, excludes all low-B NO words by row-type entropy/majority, then same-type short-cycle switching and component connection preserving repeated YES and fixed gap. Our base meets generic proof inputs with β=δ/171, not relying on Feige selector labels. Compose with that previously audited randomized promise lift (same bounded randomness/abort analysis). It gives final connected simple linear cubic physical inventory with logarithmic Berge girth and fixed positive legal gap in NO with high probability, YES exact repetition always. No new universal lift theorem or solver inferred.

Moreover the actual dual three-cover partition survives EVERY same-base-incidence lift/repair: each physical material copy has one neighboring row copy of each of the base row colors. Thus alternative randomized NP→native B2 promise bridge holds even with a supplied true dual three-cover partition on BOTH source cases, distinguishing primal exact vs fixedgap NO. This does not imply all dual-cover instances hard or NP⊆anything; hypothetical polynomial or quasipolynomial promise solver would give corresponding randomized NP implication under earlier reduction analysis only. Absolute constants cannot compare directly with Feige δ from different source theorem.

## 6. Independent finite base compiler checks

Parent independently generated actual row-colored cubic outputs: source part size2,M2 disconnected YES→N54 connected exact solver7 nodes; part2, source triples000/011/101 NO→N69 exact solver16 nodes; part3,M5 YES→N111 solver13 nodes. Verified all actual row scopes proper/distinct, degree3, each material one incidence per actual row color, connectivity. Script independent-row-colored-3DM-base-compiler.py in staged bundle. These are finite base correctness checks, not loggirth/asymptotic fixed-gap empirical proof. The gap and connectedness claims above are analytic. No raw large-lift run or application.
