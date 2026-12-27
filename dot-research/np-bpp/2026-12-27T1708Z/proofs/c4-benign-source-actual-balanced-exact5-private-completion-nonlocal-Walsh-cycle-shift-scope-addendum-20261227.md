# Actual connected balanced exact-five completion of the nonlocal source Walsh-shift carrier

2026-12-27. C4 immutable scope addendum to the main guarded sparse-Walsh unary-syndrome acquisition proof. The main direct OR3 control has root degree eight and is not exact-five. This separate explicit completion gives a genuine connected proper exact-five family, on a specified certified source subcube. No generic blind raw pin acquisition or speed separation is asserted; no new numerical run.

## 1. Partial formula and signed deficits

Choose m≥5, m≡2 mod 3. Use distinct cycle variables x_0..x_{m-1}, private z_0..z_{m-1} and two distinct private root variables u,v. For every cyclic i include the two actual proper OR3 clauses

(¬x_i OR x_{i+1} OR z_i),
(¬x_i OR x_{i+1} OR ¬z_i).

Include a single additional proper root clause (x_0 OR u OR v), rather than the four unary-encoding clauses of the direct bounded-occurrence control. There are 2m+2 initial variables and 2m+1 actual clauses. Their incidence is connected.

Require every final variable to have exactly five occurrences, with three positive and two negative (in particular the balanced exact-five source sign condition). Initially x_0 already has 3+/2−; every other x_i has 2+/2− and requires one positive occurrence. Each z_i has 1+/1− and requires two positive, one negative. Each u,v has 1+/0− and requires two positive, two negative. The total missing signed slots is

t=(m-1)+3m+8=4m+7,

divisible by three by the condition on m. Every missing slot is a concrete occurrence ID with its specified old variable and sign. Enumerate these slots in any fixed order.

## 2. Fresh private slot triples

For each missing slot i with its required signed literal ell_i on an original variable, introduce two distinct fresh actual variables A_i,B_i, unique to that slot, and add the proper clause (ell_i OR A_i OR B_i), with both private literals positive. This fulfills exactly that original occurrence demand.

Group the t slots into disjoint triples in the fixed order. Within each group relabel its six fresh private symbols as A0,A1,A2,B0,B1,B2 (these are distinct from every other group's variables and all original variables). Add eight actual proper clauses, whose unsigned variable triples are the following four pairs of complementary triples:

P1: (A0,A1,B0), (A2,B1,B2).
P2: (A0,A1,B1), (A2,B0,B2).
P3: (A0,A2,B0), (A1,B1,B2).
P4: (A0,A2,B1), (A1,B0,B2).

In partitions P1 and P3 assign all A literals positive and B literals negative. In P2 and P4 assign all B literals positive and A literals negative. Each private variable occurs exactly once in each partition, hence has two positive and two negative occurrences in these eight clauses, in addition to its one positive slot occurrence. Thus every new variable also has exactly 3+/2−. Every private row has at least one A and at least one B, so at least one positive literal; setting all fresh private variables to one satisfies all eight private rows and also every slot row, independently of the original variables.

All eight triples within a group are distinct, each proper, and different groups have disjoint fresh labels. Slot rows contain their own two unique fresh labels and an old label, so they are also proper and pairwise distinct, and cannot duplicate an all-private row or a base row. For connectivity, the initial directed-cycle pair rows connect x variables cyclically and attach each z_i; the root row attaches u,v. Each six-variable private group is connected by the eight rows: A0 shares rows with A1,B0,B1,A2, and the row (A2,B1,B2) reaches B2. Every slot row attaches a private group to its initial-variable literal. Thus the entire actual formula is connected.

The final number of variables is n=(2m+2)+2t=10m+16, divisible by three, and the final number of clauses is

(2m+1)+t+8t/3=(50m+80)/3=5n/3.

All actual physical variable degrees and specified signs check directly from the construction. This is a genuine proper connected balanced exact-five source, not a weighted or repeated-clause idealization.

## 3. Specified certified subcube has exactly the desired source objective

Specify the affine source subcube X with u=v=0 and all introduced A_i,B_i=1. Leave every x_i and z_i unrestricted. These are stipulated chart pins for this particular explicit carrier, not conclusions asserted for every target of an arbitrary source input. Each filler/slot/private row is identically satisfied on X for the actual reason checked above. On X the root clause has defect 1-x_0, and every pair of implication clauses has combined defect x_i(1-x_{i+1}), irrespective of z_i. Thus the true total unsatisfied count of the *whole exact-five physical formula* on this chart equals precisely

F = sum_i x_i(1-x_{i+1}) + 1-x_0.

The subcube contains an exact source word: assign all x_i=1, arbitrary z_i, and its specified private pins. Hence on this easy YES carrier the subcube preserves existence of an exact optimum. It need not contain every source satisfying assignment; no target-completeness of these pins is claimed for general inputs. A solver can use the supplied explicit pins and verify the objective reduction by checking that each removed physical clause has a literal pinned true, retaining all genuine rows for final verification. The uniform shift optimizer is not supplied a satisfying source word or a chosen shift.

Now exactly the preceding main proof applies: take the additional one-bit guard x_0=0 within X, and use the true sparse Fourier coefficients on that chart. Cycle edge character keys restrict to a parity code of rank m−1 and nullity one, and the two guard direction evaluations yield upper bound U=−alpha+0.5 times the number of changed cycle edges. A complete exact two-syndrome-state DP chooses alpha=1 and no changed edges, reconstructing a genuine shift of all m unpinned cycle variables (the private pins unchanged). Every input in the guard has its *actual entire exact-five source* defect count decreased by exactly one. For the same actual all-zero-cycle guard word, any shift not flipping all cycle variables cannot uniformly strictly decrease F, by the root penalty plus existence of a down transition in any nonconstant cycle. Thus the uniform strict-progress support lower m and polynomial acquisition both persist in a balanced exact-five physical formula of size linear in m.

This confirms an actual nonlocal source shift on a certified explicit chart relevant to an accepted exact-five source compiler. It does not solve arbitrary source guards or certify small global Fourier residual. The family is easy by other means; there is no algorithmic lower bound or speed separation. No new experiment, no claim that one can blindly obtain these same pins in arbitrary raw sources, and no automatic high-girth native lift assertion. If a previously verified synchronized native compiler/selector backfill applies, the output is handled using its true physical recourse as in the main theorem.