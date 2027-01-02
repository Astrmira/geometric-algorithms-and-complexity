# Exact sink-plus-outer two-hole reduction: saturated empty and all Residual B cases excluded

This is the sink-side counterpart to the earlier source+outer two-hole reductions, with a separate argument for the actual geometric asymmetry. We retain GP d1, ordinary Xcup≤a, rotated cup≤b, convex size≤a+b, and ORIGINAL ordinary Xcap≤b+1 throughout. No bound on a different rotated cap is assumed.

To reuse the exact shape formulas, transpose all ideal coordinates: in the rest of this note write A=b and B=a for the transposed rectangle width and height. "Row", "width", "source slot" and "outer" refer to these transposed shapes unless expressly noted. A transposed full-width boundary slot is an original full-height true C-sink; its ordered nested edges form actual B-cups by nondecreasing original cap ranks, i.e. transposed cup-coordinate intervals. Opposite original cap spines give a real b-cap by the established source-ladder theorem. In particular whenever a repeated type has a fully occupied simultaneous opposite cap spine from W to its first label p, appending C p→q gives b+1 cap edges; q is a true C-sink. A full actual a-cup from the same W to q would then contradict K.

Assume exactly one transposed source-nonouter missing boundary hole M (an original sink hole) and one missing outer W_R0 in an upset U. Other boundary slots in U are occupied; arbitrary missing small types and boundary types outside U are allowed.

## 1. Exact shape reduction

The corner-cylinder and two-hole structural reduction is unchanged under transposition. For clarity the geometric pair exclusions used in that reduction also transpose correctly: for two ordinary or an ordinary+exceptional repeated pair whose own outers are occupied, each second label is a true original C-sink because all original source cap slots are present. Use the actual sink ordinary/exceptional pair arguments already proved (Bcup paths via transposed nondecreasing ranks; opposite full original cap+C provides contradiction). As in the source+outer structural reduction, their only possible additional missing outer interference is W_E' in the exceptional connector or an intermediate outer in the top-plateau detour. The exact shape formulas are identical in the transposed rectangle. The same nonmandatory rectangle and extra outer classifications therefore apply without invoking a swapped ordinary cap bound.

Consequently any Hall overage at these two holes must have one of:
* saturation: R0=empty, its excess two (three empty labels) and at least one ordinary repeated D_s=(s,1^(j−1),0,...), with M=(A,1^(j−1),0,...), 1≤j≤B−1;
* Residual A: W_empty missing, M=(A,2,1^(j−2),0,...), j≥2, repeated types empty, single cell, and one mandatory type;
* Residual B: W_cell missing, M=(A,1^(j−1),0,...), j≥2, repeated empty, single cell and D_s=(s,1^(j−1),0,...), either j=2,s=1/2, or j=B−1,s=1.

All these expressions are in transposed shapes. The three-class residuals have excess one in each class. The full classification and combinatorial checker of the preceding source+outer reduction verify the shape part; below we eliminate saturation and B by actual ORIGINAL cup/cap arguments.

## 2. Saturated empty class

Let r1<r2<r3=q0 be three empty labels, true C-chain and q0 global last. The original source hook S'=(a,1,...,1,0) in original row coordinates (transposed shape T*=(A−1,1,...,1)) is occupied: all original nonouter source slots are occupied. The source cap suffix S'→r1 is b−1 edges (only W_empty absent on that side). Appending the two C edges gives cap b+1 from S' to q0. In particular q0 is a true sink. Let p_s<q_s be a hypothetical repeated ordinary D_s. Its own W_s is occupied, opposite original source cap complete, so q_s is a true sink.

As in the previous exceptional sink proof, there is a Bcup connector q_s→q0 of length j. If j=1, q_s precedes q0 (global last) and their edge is B because q_s is a true sink; its original cap rank (transposed cup coordinate) is at least1. If j≥2, use B0=S_(j−1)(empty), the occupied transposed full-width slot below M. The original connector inner E' from D_s removing rowj singleton and bottom corner if s>1 is nonempty, so its outer W_E' is not missing W_empty. The transposed row-removal prefix W_E'→B0 is a true Bcup of a−1 edges, last original cap coordinate ≤s+1; all preterminal states retain transposed row2>1, so avoid M, and every later state is nonouter. The same inner E' is simultaneous-interlaced with D_s. If B0 precedes q_s, B0→q_s is B of exact transposed cup rank s+1 (bottom strip), yielding a full a-cup from W_E' to q_s. Its full original cap from W_E' to p_s plus C would contradict K. Hence q_s→B0 is B of exact transposed rank (1,j), and can prepend the canonical Bcup suffix B0→q0 of j−1 edges, giving the connector. Its first transposed cup coordinate is1.

### Case j<B−1=a−1

In transposed row notation put A0=S_(j+1)(empty), T=S_(B−1)(empty); T is the first surviving original sink hook, both occupied. The prefix T→A0 has a−j−2 Bcup edges (transposed col1 intervals). A0 and q_s are true original sinks and A0 contains D_s strictly, so A0 precedes q_s by B separation. The edge is low original cap rank1 (transposed row j+1), or high original cap rank s+1 (bottom strip). In the low case prepend the prefix and append the connector to obtain a−1 cup edges T→q0. Now compare original S' and T: S'\T consists of bottom col a (original cap coord1); T\S' of top col1 (original cup coord1). If S'→T is B or C it prepends the T cup by a cup turn, giving a-cup from S' and contradiction to its b+1 cap. If T→S' it must B and prepends the S' cap by cap turn (low cup1 or first negative edge), giving b+2. Thus A0→q_s must be high original cap rank s+1.

As in the source-side proof, the transposed row-by-row detour Ws→A0 has a−1 Bcup edges, last original cap coordinate≤s+1, with all preterminal row2=s+1>1 and endpoint present. It avoids both M and W_empty. Appending A0→q_s yields full a-cup from Ws, contradiction with its full original b-cap to p_s plus C.

### Case j=B−1=a−1

The connector already has a−1 cup edges q_s→q0. The actual original full-width S' contains D_s in transposed shape (A−1,1,...,1) versus (s,1,...,1,0), s≤A−1. Thus S' precedes q_s: reverse B impossible by inclusion, reverse C cannot target full width (also q_s true sink). If S'→q_s is C it prepends the positive cup; if B, its transposed rank difference is either low cup1 (top row) or high cup s+1 (bottom strip). Low rank also prepends by a cup turn, giving full a-cup from S' to q0, contradiction. Hence S'→q_s is B of exact original cap rank s+1.

Let Z=(A,s+1,1,...,1), the occupied outer of horizontal inner (s,0,...), all in transposed shape. Z contains S' and is outer, S' full original width; therefore Z→S' is B (reverse B impossible, reverse C cannot target full width). Its transposed rank lies in bottom row (original cup coord1) or row2 (original cup coord2, cap coordinate 2..s+1). In the bottom case it prepends the existing ORIGINAL b+1 cap from S' to q0 by cap (cup rank1≤first positive cap edge, or first edge negative), giving b+2. Thus its rank lies in transposed row2, with original cap coordinate≥2 and ≤s+1. The transposed row-by-row detour Ws→Z has a−2 Bcup edges, each transposed col2, all occupied (row2=s+1>1 throughout). Appending Z→S' and S'→q_s yields full a-cup from Ws and contradicts the full original b-cap to p_s plus C q_s. This works also for a=2, when Ws=Z and the detour has zero edges.

Hence the saturated empty case is fully excluded for sink+outer holes.

## 3. Residual B: all top and two-row cases

Here W0=W_empty is occupied, W_cell absent, and M transposed source-nonouter. Empty r1<r2=q0, cell p_R<q_R, and ordinary p_s<q_s each repeat. W0 inner empty is simultaneous-interlaced with empty and R (one-cell deletion), and all opposite original source slots are occupied. Thus there are full original b-caps from W0 to r1 and p_R; append their C partners to get b+1 caps ending at q0 and q_R, both true sinks. Also q_s is a true sink via full original cap from Ws. All these three last labels are B-related, so inclusion gives q_s before q_R before q0. We use this actual sink ordering instead of the source-side terminal-cell lemma.

### j=2,s=1

In transposed shapes let A0=S_3(empty), A2=(A,2,0,...), B0=(A,0,...). These are full-width transposed (true original sinks). W0→A0 is a−3 Bcup edges. If A0 precedes A2, their rank is transposed (1,3) then A2→B0 transposed cup rank≤2, and B0→q_R B rank≥2. All are actual cup turns (transposed rank coordinate = original cap coordinate); total a−3+3=a edges from W0 to q_R, contradiction its b+1 cap. Hence A2→A0 B rank (2,2). Ws→A2 is a−2 Bcup edges via the earlier row removal path (rows≥4 col1, row3 interval [1,2]); append A2→A0 rank2. A0→q_s is necessarily B by true sinks and inclusion. High rank2 produces full a-cup from Ws, impossible. Thus A0→q_s has low original cap rank1 (transposed (1,3)).

q_s→q_R B rank transposed (1,2), and q_R→q0 B rank (1,1), by the established true-sink order and ideal differences. The prefix W0→A0, low A0→q_s, and these two positive edges form a-cup from W0 to q0, contradiction its b+1 cap. This is valid in all A≥2,B≥3.

### j=2,s=2

Ws→A0 has a−1 Bcup edges, all intermediate transposed row2=3, so avoids W_cell and M. High A0→q_s of original cap rank3 would give full a-cup Ws→q_s and its b+1 cap contradiction. Thus A0→q_s low rank (transposed (1,3)).

Z=(A,3,1,...,1) outer of horizontal transposed inner (2,0,...) is simultaneous-interlaced with D_s=(2,1,0,...). The true Bcup Z→A3→B0 of a−1 edges (A3=(A,3,0,...)) has last transposed cup rank≤3. If B0 precedes q_s, B edge has exact original cap rank3, giving a-cup Z→q_s and contradiction with full original b-cap from Z to p_s plus C. Thus q_s→B0 is B rank transposed (1,2). B0 before q0 (global last and true-sink) gives B edge transposed cup rank≥1. Prepend W0→A0 length a−3 and low A0→q_s, append these two B edges, giving full a-cup W0→q0, contradiction. All dimensions A≥3,B≥3.

### j=B−1≥3,s=1

Let A'=S_(B−1)(R)=(A,2,1^(B−3),0), the first nonouter slot below missing W_cell. Its canonical Bcup suffix to q_R has a−1 edges; all slots occupied as row2=2 until last removal and M row2=1. If W0 precedes A', their rank transposed (1,B) prepends this suffix by cup, giving full a-cup W0→q_R and cap contradiction. Thus A'→W0 B rank (2,2). Ws→A' transposed Bcup prefix a−2, with first interval [1,2] then col2; append A'→W0. High W0→q_s rank2 gives full a-cup Ws→q_s and contrad, so W0→q_s low transposed (1,B).

The old exceptional sink connector from q_s to q0 of length j=B−1=a−1 is now fully available exactly as in Section 2, because E'=D_s minus last singleton has vertical transposed height j−1≥2 (outer W_E' is not missing W_cell). Its full cup prefix to B0=S_(j−1)(empty) and opposite original cap to p_s force q_s→B0 rank transposed (1,j); suffix B0→q0 length j−1 completes connector. Prepending W0→q_s low original cap rank1 gives full a-cup W0→q0 and cap contradiction. This closes all tall cases.

## 4. Scope and independent controls

For one sink plus one outer boundary vacancy, the only remaining possible Hall overage is now Residual A in transposed shape; saturation and all B cases are analytically eliminated. The same is already true for one source plus one outer boundary vacancy by the separately proved original-cap arguments. No equivalence of physical source and sink caps is invoked.

The independent replay checks all transposed shape interval and occupancy assertions, and verifies the paired chain length identities with the ORIGINAL two directional cup bounds and whole X-cap. It includes a=2 for saturation, all A≥2,B≥3 for B, and both highest/nonhighest source-index cases. The structural classification uses the independently frozen shape checker whose transpose is exact.
