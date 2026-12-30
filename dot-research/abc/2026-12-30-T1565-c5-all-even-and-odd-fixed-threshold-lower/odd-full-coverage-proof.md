# Full odd-threshold arithmetic coverage: all odd k≥89, and sharpness within the separated alternating/trinary profile family

This addendum STRENGTHENS only the coverage conclusion in the preceding boundary-flux and general alignment proof. All geometric rank/profile arguments there remain unchanged. The main new statement is

  **For every fixed odd k≥89, actual ordinary ball traces on two fixed parallel planes can satisfy b_k≥((k+1/3)/4)n²−O_k(n).**

It is no longer restricted to three progressions or a residue density less than one. The proof below is finite exact modular arithmetic plus the previously proved alignment theorem. The finite threshold 89 is an achieved sufficient threshold, not asserted optimal. It is not an unrestricted ball-trace upper.

## 1. Complete modular coverage by explicit bounded gap families

Use the general alignment theorem of the companion odd-proof.md: for d≥2 with 3∤d and e≥3 odd, take alternating even weight A, trinary odd-multiple-three weight B. Define

 R_e(A)=2 floor((A+e)/(2e)),
 R_d(B)=1+floor^-(B/d)−floor(d/3)−(d mod 3)
              +floor^-((B+(d mod 3)d)/(3d))−floor^-(B/(3d)),
 floor^-(x)=ceil x−1.

When A>e² and B>d² these are the corresponding small-gap spike ranks (the alternating one is full as long as it is strictly above the half-spike boundary). Matching the two pairs of positive spikes means

  k=A+R_d(B)=B+R_e(A).

For completeness the modular enumeration is exactly as follows. Choose d≤40, 3∤d, and e∈{3,5,...,39}. Set g=gcd(2(e−1),6(d−1)), p_a=6(d−1)/g, p_b=2(e−1)/g, T=12(de−1)/g. Retain only pairs with T dividing the fixed modulus L=6,486,480. For every even A_0=0,2,...,2e−2 and every B_0=3,9,...,6d−3 compute

  x=A_0−R_e(A_0)−B_0+R_d(B_0).

If g divides x, solve p_b a≡−x/g mod p_a, using the integer modular inverse (p_a=1 is trivial); take 0≤a<p_a and put b=(x+2(e−1)a)/(6(d−1)). Then A=A_0+2e a, B=B_0+6d b give the formal aligned k_0=A+R_d(B)=B+R_e(A). These residue calculations use the rank expressions formally even before the small-gap regime; their increment laws hold for all integer shifts. For any integer t, the weights increase by ΔA=2e p_a, ΔB=6d p_b times t, the ranks R_e and R_d increase by 2p_a and 6p_b times t, and k shifts by T. If k_0 is odd, mark its residue modulo T as an admissible eventual progression. Keep one such representative per residue in a family.

This is a complete enumeration for the stated bounded gaps and moduli because it exhausts all A,B residues subject to their parity/multiple-of-three requirements and solves the one derived linear congruence exactly. The executable integer checker finds 83 nonempty odd families, 45 distinct T, and 2,472 family-residue progressions. It marks for each retained residue r modulo T every r+jT in [0,L). Their union contains **all 3,243,240 odd residues modulo L**, zero uncovered. This is an exact finite covering certificate. It is independent of any statistical or asymptotic density argument.

## 2. Effective starting thresholds and persistence

It is not enough merely to cover eventual residue classes: the spike regime and negative-support exclusion must hold. For each of the 2,472 progressions take an actual integer shift t with A>e², B>d², A≥16, B≥27. Increase t until the aligned ranks R=R_e(A), S=R_d(B) also satisfy

  R>1, (R−1)^2>A,        S>1, 9(S−1)^2>4(B+1).

They imply R−1>sqrt A≥floor sqrt A and S>2sqrt(B+1)/3+1≥R_0(B). Thus k−(B+1)=R−1 exceeds the alternating negative-prefix cutoff, and k−A=S exceeds the trinary nonemptiness cutoff. The alternating small gap e is below sqrt A and its spike is full: if e equals the last odd index floor sqrt A, its half-spike rank would be only floor sqrt A+1, excluded by the strict displayed inequality; the top spike A is full for A≥16. The trinary d is a same-side mixed crossing at rank S, above R_0, and its reflected crossing gives deviation≥2/3; its gap-one spike B also exceeds R_0. Both unit/2/3 matched products are therefore valid. The preceding exact geometric alignment proof applies.

All conditions persist for every subsequent integer shift. The rank increments are ΔR=ΔA/e and ΔS=ΔB/d, while

 sqrt(A+ΔA)−sqrt A = ΔA/(sqrt(A+ΔA)+sqrt A) < ΔA/(2e)
 since A>e²; and
 (2/3)(sqrt(B+ΔB+1)−sqrt(B+1)) < ΔB/(3d)
 since B>d².

Thus the required strict margins grow. Positivity, parity and the small-gap conditions are also maintained. In particular one verified starting threshold per progression suffices for every later member.

The exact replay chooses the start as stated (starting from the first shifts satisfying the square conditions), then independently verifies the four literal crossing spike ranks (both orientations in each table) at every progression's start by signed integer offset comparisons. It finds the largest of the 2,472 starting thresholds is 3613. Marking each progression only from its proven start through 3613 yields last uncovered odd threshold 351 (the complete list is saved). Every odd k>3613 is already covered by the preceding full modular residue theorem, and all those progression starts are ≤3613. Hence this alone proves all odd k≥353.

## 3. Closing the remaining finite interval [89,351]

For each odd k=9..351, a second finite search directly enumerates even A<k (A≥4), odd e≥3 with e²<A, sets R=R_e(A), B=k−R, and requires B≥3, B≡3 mod 6 and (R−1)^2>A with R>1. Let S=k−A; require S>1 and 9(S−1)^2>4(B+1). Enumerate d≥2 with 3∤d and d²<B, and seek R_d(B)=S. These are explicit sufficient conditions of the same physical alignment proof, now for a single threshold; no modular-period membership needed. The top spikes are full for A≥4 and above the trinary nonemptiness bound for B≥3. The strict square inequalities guarantee the same low-negative support exclusion and full secondary alternating spike.

Every odd k from 89 to 351 has such a pair. The replay performs 82,283 finite candidate d checks, finds 151 small-threshold witnesses total, and the last miss among 9..351 for these sufficient conditions is 87. This closes the finite gap. Some smaller thresholds such as k=29,33,35,37,39,49,53,55,61,63,65,... are also certified. The failed smaller alignments do NOT prove no other scalar table or physical construction can improve those thresholds.

The two parts together prove the main all-odd k≥89 lower theorem. All arithmetic is integer/fraction floor or integer square inequality; no large real-coordinate numerical optimizer is trusted. Direct crossing checks at the actual starts and small finite witnesses total 2,548,316 exact signed offset comparisons (10,492 spike-orientation checks). Two additional actual rational sphere replay stocks at k=29 (A=24,B=21,d=4,e=3) and k=53 (A=42,B=45,d=4,e=5) provide literal physical controls beyond the earlier d=2,e=3 family.

## 4. Matching upper within the particular weight-separation method class

These observations clarify precisely what has and has not been optimized by newly aligning the peaks.

For two alternating even-weight profiles of weights A,B both <k, k≥8, the exact deviation formula implies the convolution is k−1 plus their reflected deviation product. Negative-negative products are impossible because sqrt A+sqrt B<k, and mixed-sign products only decrease it. Two positive spikes R_d(A),R_e(B) with both odd gap indices ≥3 cannot sum to k: their sum is at most (A+B)/3+2<k. Thus every positive-positive matched pair contains d=1 or e=1, permitting at most two distinct matches, each with amplitude≤1. Consequently the convolution is at most k+1 in this restricted alternating-above-both-weights family. The preceding all-even k≥22 construction attains equality (and k20 attains its stated improved coefficient). No upper for alternating weights ≥k or other scalar families follows from this argument.

For the alternating/trinary pairing, suppose k−(B+1)>floor sqrt A and k−A>R_0(B) with k>6. These conditions isolate the negative supports as in the main proof, and only trinary ranks above R_0 can contribute to matched deviations. By the boundary-flux identity, positive deviations there come only from mixed small gaps d not divisible by three with d²<B. For any such increasing gap sequence the ranks R_d(B) in (2) are strictly decreasing: between d=3a+1 and d+1=3a+2 the term floor^-(B/d) drops at least one and −a−r drops one, whereas the floor-difference indicator can increase by at most one. Between d=3a+2 and d+2=3(a+1)+1 the first term drops at least two, the −a−r term is unchanged, and the indicator can increase by at most one. The bounds on the reciprocal gaps use B>(d+1)^2 or B>(d+2)^2 respectively. Thus the high trinary deviation at every spike is exactly 2/3 (one mixed gap, two reflected crossings). For d≥2, the mixed formula gives R_d(B)≤B/d (because a+r≥2); while an alternating spike e≥3 gives R_e(A)≤A/e+1. Since A,B<k, their sum is <k/2+k/3+1<k when k>6. Therefore all positive-positive matches involve d=1 or e=1, at most two distinct matches of magnitude≤2/3. The convolution is at most k+1/3. Our aligned constructions realize two full such matches and attain equality within this separated weight family.

These are sharpness statements within specified periodic weight-separation families, not upper bounds for all scalar rank tables, and certainly not unrestricted physical two-plane/sphere upper statements. They supplement the earlier full scalar method optima at k=4,5,6.

Exact aggregate:
{
  "L": 6486480,
  "coveredResidues": 3243240,
  "totalOddResidues": 3243240,
  "families": 83,
  "moduli": 45,
  "progressions": 2472,
  "maxStart": 3613,
  "steps": 2755,
  "misses": [
    1,
    3,
    5,
    7,
    9,
    11,
    13,
    15,
    17,
    19,
    21,
    23,
    25,
    27,
    29,
    31,
    41,
    43,
    45,
    47,
    51,
    53,
    57,
    59,
    67,
    69,
    75,
    77,
    87,
    89,
    117,
    119,
    145,
    167,
    177,
    351
  ],
  "smallMiss": [
    9,
    11,
    13,
    15,
    17,
    19,
    21,
    23,
    25,
    27,
    31,
    41,
    43,
    45,
    47,
    51,
    57,
    59,
    67,
    75,
    87
  ],
  "smallCases": 151,
  "smallSearchTests": 82283,
  "offsetChecks": 2548316,
  "spikeTested": 10492,
  "extraPhysical": {
    "n": 200,
    "witnessed": 84189,
    "physicalChecks": 10011624,
    "rankChecks": 292944,
    "rankWitnessChecks": 6641184
  }
}
