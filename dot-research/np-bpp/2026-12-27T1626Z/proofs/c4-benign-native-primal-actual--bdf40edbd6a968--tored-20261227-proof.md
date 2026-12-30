# Actual native odd defect tokens: affine shift certificates, capacity-one transport, and sink-triple annihilation

2026-12-27, C4. Complete restored immutable proof, including the root's terminal-basin and mod-three additions and independent N18 replay. A nonlocal constructive conditional mechanism on genuine fully odd physical words. Adjacent inspiration: graph-audit's exact integer source color transfers, but here the tokens are ACTUAL native row defects (count-three indicators), capacity one, total multiple of three. Certification is by global kernel masks and exact affine readout implications, not small-region enumeration or an abstract move assumption. No generic strongly connected network or sink theorem.

## 1. True defect dynamics under an actual kernel shift

Let A be a proper cubic ternary physical inventory, N=3m rows and materials. Fix any genuine nonempty affine odd chart Y (full Ay=1 over GF2, or with additional actual affine pins). Its homogeneous tangent K' consists of kernel directions respecting those pins. For y in Y let

    delta_r(y) = 1 if actual row r has count three, else 0;
    Q=sum_r delta_r, W=actual selected material weight.

Every row count is one or three and 3W=N+2Q. Consequently Q is a multiple of THREE, and Q=0 iff exact-one. (N multiple three and integer W imply 3 divides 2Q.) The odd internal word may be overweight until exact; a separate legal weight trim has verified D<=2Q by earlier proof.

For any genuine direction h in K', a physical row is touched iff the support of h contains exactly TWO of its three materials (otherwise zero). Let w(r,h) be the unique excluded third material of a touched row. Exact identity on EVERY y in Y:

    delta_r(y xor h) = delta_r(y) XOR y_{w(r,h)}.

Proof: if the unchanged third bit is zero, oddness implies the other two material bits opposite; toggling both leaves count one. If unchanged third is one, oddness implies the other two equal; toggling both interchanges count one and three. Untouched row defects unchanged. No approximation or local independence assumption. A single homogeneous direction may involve a large actual physical support.

## 2. Mechanical universal shift certificates from an actual direction bank

Take a supplied finite bank S of genuine masks in K', verified by actual linear equations and pins. The bank can be acquired from Gaussian basis, pair-XOR circuit splitting or any other actual method. No claim this bank contains a useful direction. Precompute for each mask its actual touched rows and third material IDs. Conditions below are affine restrictions of Y and are checked exactly by Gaussian elimination; a forced-zero material means its affine value is zero on the whole conditioned slice.

**Directed unit transfer r→s, r and s distinct rows.** Required effect on any y in Y with delta_r=1, delta_s=0 is to set delta_r=0,delta_s=1, leave EVERY other physical row count unchanged, stay in Y. To certify using the bank, enumerate the three possible onehot physical patterns at destination row s and pin donor row r's three bits to one. If that combination (including shared material consistency) is infeasible in Y, ignore it. For each feasible conditioned affine slice, find a (possibly DIFFERENT) mask h in S with:
- h touches both r and s;
- its excluded third material in s is the sole selected material in the prescribed onehot pattern (so its unchanged bit one);
- for every other touched physical row j, its excluded third material is forced zero on the entire conditioned slice.

For r the excluded third bit is one automatically by its defect pins. Section 1 then proves the required transfer, simultaneously for all words of that conditioned pattern. Store the actual pattern-specific mask. If every feasible pattern has a mask, the directed transfer is universally executable on Y when its two token conditions hold. Infeasible patterns are merely vacuous; one may also require at least one nonempty pattern to avoid adding a completely vacuous arc to the displayed certified graph. No assumption a single shift works for all three destination patterns. On actual execution use current physical s pattern and stored mask; if the condition occurs, its slice certainly was nonempty.

**Sink-triple annihilation.** For a set of THREE DISTINCT actual rows T={r1,r2,r3}, condition that all their actual material bits are one (all three defects present), verifying shared coordinates. Require this conditioned actual affine slice nonempty to call the sink a genuine nonvacuous certificate. Scan the bank for h that touches all three, and whose excluded third material is forced zero for every other touched physical row. By Section 1 it corrects EXACTLY the three sink defects, leaving all other row counts unchanged. This is an executable actual odd-word shift on the entire conditioned slice, not a proof an arbitrary word can be fixed by deleting three rows. It remains in Y by h being in its homogeneous tangent.

These tests are polynomial in N and the supplied genuine bank size. There are O(N^2) ordered row pairs times three patterns, and O(N^3) candidate triples if all are inspected. Solve each conditioned linear system, determine all actual forced-zero materials once (particular solution zero and coordinate form annihilates its tangent), scan actual masks and their physical boundary lists. One may choose any declared restricted candidate pairs/triples to reduce work; keep only verified certificates. Some or all tests may fail. No generic polynomial-size useful bank or plentiful certificate graph. This acquisition uses global nonlocal shifts, not local witness counting. If one uses a bank of local shifts on high-girth cubic incidence, their nonzero physical circuit components are necessarily large by the prior actual circuit-degree/girth observation; this note asserts no availability of bounded local shifts.

## 3. Actual capacity-one occupancy path transfer

Build the directed graph on actual physical ROW IDs of the verified unit transfers. At an actual current odd word the occupancy of row r is delta_r in {0,1}. A certified arc executes exactly the move from occupied donor to empty recipient preserving every other occupancy and the actual affine chart. It is safe to combine overlapping shift supports in sequence because certification is universal on the actual CURRENT state/pattern.

Suppose a directed path runs from an occupied source to a distinct empty destination. Take it simple; internal vertices may be occupied or empty. There is an exact move schedule moving one token along the whole path and restoring ALL internal occupancies. Label its directed edges in path order. For every initially occupied internal vertex, require its outgoing move BEFORE its incoming move; for every initially empty internal vertex require incoming BEFORE outgoing. These are precedence edges between consecutive positions of the path-edge list, whose underlying graph is a line, hence no directed cycles. Execute moves in any topological order.

At each internal vertex initially occupied, its departure happens before arrival: it is one at departure, then zero for its later arrival. At an initially empty internal vertex, arrival is into zero and departure then uses the new one. There are no other incident moves in this path schedule. Source has only its outgoing move using its initial one; destination has only incoming into its initial zero. Therefore every individual certified transfer is legal in the CURRENT actual word. At completion exactly the source occupancy changed 1→0 and destination 0→1; every internal vertex restored, and all other rows unchanged by the individual certificates. Some internal occupied vertices may temporarily vacate (unavoidable for certain paths); no claim they never change during the schedule. Each completed path uses exactly one move per edge, length at most N−1. This is true capacity-one routing, not sending multiple tokens through an already occupied vertex without arranging moves.

More generally if an integral nonnegative directed flow has net out-minus-in equal to current occupancy minus a desired binary occupancy vector of the same cardinality, decompose it into source-to-deficit paths plus cycles. Choose any current mismatch source (one now, zero desired) and mismatch deficit reachable on positive residual flow (zero now, one desired). Apply the preceding path schedule and subtract its unit residual along the path. Endpoint mismatches decrease by two; cycles can be ignored. Thus exact flow reachability of equal-cardinality target occupancies becomes actual executable transport, with final internal occupancies always restored. This concerns the certified actual graph, not arbitrary hypothetical transferable rows.

## 4. Conditional exact global correction

Strong sufficient condition: the directed graph on all actual rows is strongly connected, and at least one genuine sink triple has been certified. More generally the graph on a set of rows containing all POSSIBLE defects in the chart is enough if that set is verified (row outside it has infeasible all-one affine slice), paths stay inside it, and it contains the sink triple. Given any actual odd word in this chart, if Q=0 stop. Otherwise Q is a positive multiple of three, hence >=3.

If the fixed sink triple has k<3 occupied positions, there is at least one occupied row OUTSIDE the triple because total Q>=3. Choose such a source and any unoccupied sink position as destination. Strong connectivity provides a simple directed path. Apply §3. At completed path boundary, the new destination occupied, external source emptied, and all ALREADY occupied sink positions restored (even if temporarily vacated as internal vertices during legal moves). Thus k increases by one. Repeat at most three such paths until all three distinct sink positions occupied. Apply its universally certified actual annihilation shift, reducing Q by exactly three, others unchanged. Induct; each step stays in the genuine affine odd chart, so all stored universal certificates remain applicable. After at most initial Q/3 sink operations the actual word is exact. Total unit transfers at most N^2 and sink shifts at most N/3, polynomial plus the measured certification-bank cost.

No hidden target is used, and this structural certificate itself entails an exact word for any nonempty chart satisfying its premises. Strong connectivity is only a sufficient condition. On any current actual chart one may try explicit paths from occupied outside rows to unoccupied sink positions and execute only verified operations. If this can be done for every needed fill and iteration, correction succeeds without global strong connectivity. One may also use independent strongly connected components each containing a sink triple and having current defect counts multiples of three, correcting them independently without transporting across components. More complicated reachable sink allocations require their real capacity/cardinality conditions and are not inferred from arbitrary reachability. Failure to fill any available sink or to acquire a certificate is UNKNOWN, not original NO.

Verify every final actual physical row exact-one and W=m. At intermediate odd word, optional independent legal parity-weight trim gives D<=2Q but should not be fed back as an odd chart state unless independently odd; no conflict-free packing claim.

## 5. Genuine fixed analytic N18 nonvacuous two-step carrier

No new random stock or tuning. This is a proper connected cubic short-girth analytic inventory illustrating actual defect movement followed by a different genuine annihilation. It does NOT claim the entire directed graph on its rows strongly connected.

Take actual materials a,b,c,d,z,p_1,...,p_4,A_1,...,A_4,B_1,...,B_4,T (eighteen labels). Six physical core rows are

    r=(a,b,z),  s=(c,d,z),
    (a,c,p_1), (a,d,p_2), (b,c,p_3), (b,d,p_4).

For i cyclic modulo four add the two actual good rows

    (p_i,A_i,B_i), (p_i,A_(i+1),B_i).

Finish with four rows

    R2=(A_1,A_2,z), R3=(A_3,A_4,T),
    (T,B_1,B_2), (T,B_3,B_4).

Every label degree three: a,b,c,d each their position and two cross rows; z r,s,R2; p_i one cross and two added; A_i two added and one R2/R3; B_i two added and one T-row; T R3 and two T-rows. All triples proper and distinct, and graph connected via the displayed shared incidences; short cycles/repeated pairs allowed. N=18,m=6.

The genuine odd word y selects a,b,z, all four A_i and T (W=8). Its three defects are exactly r,R2,R3; every other row count one. The genuine exact target x selects z, all four p_i, and T (W=6), checked directly: z covers r/s and R2; p_i cover their cross/additional rows; T covers R3 and its two additional rows. All other material bits zero.

Define actual direction h_C supported on {a,b,c,d}. It is homogeneous: touches r,s and all four cross rows in two positions, no other row. Certify transfer r→s on ANY odd word with r defective and s good. r all-one gives a=b=z=1; s good with z=1 requires c=d=0. Every cross row then has one selected C material, and its odd equation forces p_i=0. The shift touches r,s with selected third z and the four cross rows whose excluded third p_i forced zero. Thus exactly r and s defects interchange, no other physical count changes, satisfying §2. Reverse s→r likewise by swapping a,b versus c,d roles. No vacuity: y and y xor h_C realize the two conditions. The universal certificate is valid in the full odd space and in any restricted slice respecting h_C.

Use the actual nonempty affine slice additionally pinning B_1=0 (this holds at the displayed y and target). This is a stated CONDITION of the next certificate, not an asserted universally safe target pin on arbitrary inventories. The physical direction h_* supported on {a,b,p_1,p_2,p_3,p_4,A_1,A_2,A_3,A_4} is homogeneous: it touches r, all four cross rows, all eight p/A/B rows, and R2,R3 in two positions each, touches no other rows. Both h_C and h_* leave B_1 unchanged, hence in the slice tangent.

Certify sink triple {r,R2,R3} universally within this slice. If all three count three, we have a=b=z=1, A_1=A_2=A_3=A_4=T=1. With B_1=0, actual odd row (p_1,A_1,B_1) forces p_1=0. Actual cross row (a,c,p_1) then forces c=0, and s with z=1 forces d=0. Every other cross row now forces its p_i=0. Hence all p/A/B rows force every B_i=0. All these are true GF2 consequences of the actual pinned condition, not hidden target values. For h_* the excluded third labels on its three sink rows are z,z,T, all one. On its other touched rows the excluded labels are c or d in cross rows, and B_i in the p/A/B rows, all forced zero. Thus h_* corrects EXACTLY the three sink defects and changes no other physical row count in any word of this conditioned slice. It also preserves B_1=0. The condition is nonempty witnessed by the displayed y, and indeed those pins determine its complete word. The pin condition matters: all-ones without it would generally cause additional changed rows; do not claim this sink certificate over the unrestricted odd space.

Take the nonexact starting odd word y'=y XOR h_C, still W=8,Q=3, defects s,R2,R3 and B_1=0. The specified sink triple is not fully occupied. Execute the genuine universal transfer s→r using h_C; y restored, now all three sink positions occupied. Execute the universally certified sink shift h_* within the same actual slice, obtaining the displayed exact target x. All intermediate words remain odd and true actual row counts checked analytically. This is a nonvacuous actual defect-transport operation followed by annihilation, not a fake flow on unknown labels. The actual pin may be supplied as a verified restricted chart; one could also test zero pins of a given incumbent as separate candidate charts, but no general existence-safe arbitrary pin assumption. No claim that these two moves are uniquely necessary or a runtime lower for other solvers.

## 6. Boundary

The conditional global solver requires real universally executable shifts and a real sink on the correct affine chart, not merely a graph with arcs. The N18 carrier explicitly shows certificates can coexist and yield a two-step exact correction even when sink initially unfilled; overall strong connectivity is not asserted there. On large high-girth inventories these shifts may be nonlocal, and their discovery or a sufficient reachable network remains open. No generic fixedgap/native/QP/BPP theorem; no NP inclusion.

## 7. Terminal-basin extension and independent actual control

A strictly weaker routing condition than global strong connectivity: in the finite digraph of certified transfers, suppose every actual row vertex reaches EXACTLY ONE terminal SCC of its condensation DAG, and that each terminal SCC contains a certified sink triple of distinct rows. Group vertices into basins by this terminal SCC. Every arc stays in its basin: if c→d, every terminal reachable from d reachable from c, so the unique terminal is the same. Thus actual defect count in each basin is invariant under transfers, and its annihilation changes that count by exactly three. If EACH basin's measured initial defect count is divisible by three, solve it independently. If nonzero (at least three), fill the sink triple of its own terminal SCC by the path argument: whenever a sink position is empty and fewer than three occupied, some occupied vertex of that basin lies outside the triple. It reaches the terminal and hence any specific empty sink vertex inside the SCC. Use a simple path, temporary occupancy changes valid, other sink positions restored on completion. When all three occupied, annihilate immediately (especially if they were already occupied initially). Repeat until basin count zero. Hence the entire genuine odd word exactifies under these verified conditions, with same polynomial transfer bound. If there are multiple reachable terminal sinks per vertex, a modulo-three allocation/flow issue remains; no inference from mere reachability. If some basin's initial count not divisible by three, these exclusively basin-local transfer/triple operations cannot empty it (method obstruction, not native NO).

Independent root finite replay of exactly the N18 inventory in §5: enumerated all 2^18 physical words; found eight actual odd words, four in B_1=0 slice. Verified both transfer-precondition states and the single sink-precondition state against complete actual original row defect sets. Starting defects s,R2,R3 transported to r,R2,R3 then annihilated to empty set, true W=6 and all eighteen rows exact. No hidden prior word or arbitrary input claim, low-girth analytic control only. Root will archive independent replay. No other numerical run.

## 8. Mechanical universal mod-three basin-count test (root observation)

For a particular given odd word, divisibility of its actual basin defect counts in §7 is checked by direct physical row counts. The root adds a stronger universal test for the entire actual affine odd chart. Let B be a basin of physical ROW IDs and m_{B,v} its actual incidence count of material v. Because every row is odd, in ordinary integer arithmetic

    delta(B) = (sum_v m_{B,v} y_v - |B|)/2.

Therefore its residue modulo THREE is a linear expression in actual material bits over GF3 (inverse of 2 exists). Write the exact GF2 affine chart with basis variable t, y_v=c_v XOR f_v(t). As a 0/1 element of GF3 this equals

    y_v = (1 - (-1)^c_v chi_{f_v}(t))/2,
    chi_f(t)=(-1)^{f(t)}.

Substitute into the preceding linear formula using GF3 coefficient arithmetic, and group all physical material incidence coefficients by their exact homogeneous signature f_v, with f=0 added to the constant. This gives an exact sparse character representation over GF3. Distinct characters on GF2^d are linearly independent over GF3: their inner products over every binary t vanish when different (pair t with a vector toggling their nonzero difference), and equal 2^d for identical, which is nonzero in GF3. Thus delta(B) is identically zero modulo three on EVERY odd word in the actual chart iff each nonconstant grouped coefficient and the constant coefficient vanish mod3. This does not require enumerating 2^d t values; exact Gaussian signatures, physical incidence counts and modular grouping suffice in polynomial time. Applied separately to every verified unique-terminal basin of §7, this certifies the divisibility condition for ALL actual initial odd words (and transports/annihilations preserve the residue). No general guarantee the coefficient tests pass or such a network exists. This additional all-word certificate is due to the root; it is about the true actual odd chart, not a guessed probability law.
