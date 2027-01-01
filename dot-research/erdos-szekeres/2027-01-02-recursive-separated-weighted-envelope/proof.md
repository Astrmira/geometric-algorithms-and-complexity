# Recursive separated-stock closure and sharp minimum-cost envelope

Put S_B(r)=sum_{k=0}^{min(B,r)} binom(r,k) for B>=0,r>=0, and S_{-1}(r)=0. Define a class of real finite stock geometries recursively: a singleton belongs; any ordered finite collection of two or more already admitted inner stocks can be joined as consecutive x-order groups with all cross slopes less than all internal slopes and with cross slopes strictly increasing by target group. Any prescribed such recursive tree admits an explicit integer GP realization by the scale-and-shear joining construction; the theorem also applies to any real stock satisfying those slope properties, not only the displayed coordinates.

**Theorem.** Every member of this recursively separated class, with actual outgoing cap rank at most B, satisfies for arbitrary legal D-labels and costs t_i>=r>=0
[
\sum_i2^{-t_i}\le 2^{-r}[D S_{B-1}(r)+S_B(r)].
]
For each B>=1,D,r this is sharp within the class by the recursive uniform-cost stock of size D S_(B-1)(r)+S_B(r). Taking r=0 gives the exact full heterogeneous weighted inequality D+1. For arbitrary actual stocks outside this class the displayed formula remains a conjecture (it implies the usual weighted question at r=0); only the weaker universal rank-Kraft bound below is proved there. This is closure under a concrete geometric operation, not a claim that every order type possesses a recursive separated decomposition.

## 1. Universal rank-only truncated Kraft lemma
For any GP planar stock let u_i be the actual maximal incoming cup length and v_i the maximal outgoing cap length. For every integer R>=0, if v_i<=B,
[
\sum_i2^{-\max(R,u_i+v_i)}\le 2^{-R}S_B(R).
]

Here is a self-contained binary-prefix proof using the standard cup-cap sweep. Order all forward edges by increasing slope. Keep counters U_i,V_i initially zero, and a word for each point initially empty. At event i->j, update U_j to max(U_j,U_i+1) and V_i to max(V_i,V_j+1); append corresponding numbers of H and V letters to the respective words. Other counters are unchanged. The counters at termination are exactly u_i and v_i: an incoming cup appends its largest slope last, and an outgoing cap prepends its largest slope first, so both updates use only already processed smaller slopes. Equal-slope edges are disjoint by GP and can be ordered arbitrarily.

Immediately after the event i->j, U_j>U_i and V_i>V_j. The two current words therefore have strictly opposite inequalities in their H and V counts; neither can be a prefix of the other. Appending further letters cannot restore prefix comparability. Since each pair has an event, the final family is prefix-free, with word length u_i+v_i and at most B V letters.

For a word of length at most R pad by H to length R and retain the cylinder of that single extension, of mass 2^(-R) under fair infinite binary bits. For a longer word retain its own cylinder of mass 2^(-length). These disjoint cylinders all lie over R-letter prefixes with at most B V letters, whose total mass is 2^(-R)S_B(R). This proves the lemma including R=0. For any legal D-table with costs t_i>=r, E_i+F_i=D+t_i>=D+r and E_i+F_i>=u_i+v_i; hence the universal consequence is
[
W\le2^D\sum_i2^{-\max(D+r,u_i+v_i)}\le2^{-r}S_B(D+r).
]
Pascal expansion of S_B(D+r) gives S_B(r)+D S_(B-1)(r) plus the terms binom(D,j) S_(B-j)(r) for 2<=j<=B. The generalized sharp-envelope conjecture precisely deletes these higher-order D terms. For D=0/1 it follows already from this rank argument, so those cases are not new unbounded-cap closures.

## 2. Exact ranks across outer groups
Write inner point p in group j, and abbreviate its ranks within that group u_p,v_p. In a cup traversing groups, internal edges can occur only in the last group (their slopes exceed cross slopes), so maximal cross cup chains take one point in each intermediate group and then an incoming cup in the target. A cap can use internal edges only in its first group, and cannot cross more than once because cross slopes increase by target. Consequently the exact ranks are
[
u_{(j,p)}=j+u_p,\qquad v_{(j,p)}=v_p+1\ (j<m),\quad v_{(m,p)}=v_p,
]
and for i<j,
[
U_{(i,p),(j,q)}=j-i+u_q,\qquad C_{(i,p),(j,q)}=1+v_p.
]
These lengths are attained by the specified chains. All endpoint ranks within a group equal the inner ranks, since any intermediate point between its endpoints lies in the same group. In particular every nonfinal child has cap rank at most B-1, while the final child has cap rank at most B (no reduction for the latter is needed).

## 3. Frontier reduction to inner tables
Prove the theorem by structural induction on the finite recursive decomposition, a singleton being immediate. Let groups 0,...,m occur. Write S_p=D-F_p as the actual after-cost label. Define
[
z_j=\max_{p\text{ in }j}(S_p-j+v_p),\quad
q_j=\max(0,z_0,\ldots,z_{j-1}),\quad g_j=j+q_j,\quad k_j=z_j-q_j.
]
Using individual incoming ranks and exact cross ranks in the full pair inequality E_q>=S_p+H_pq-1 gives E_p>=g_j+u_p in group j.

Within group j set E'_p=E_p-g_j and F'_p=z_j+j-S_p. These satisfy E'>=u,F'>=v, and E'+F'=t_p+k_j. Every inner pair satisfies F'_p+E'_q>=k_j+H_pq-1 by direct substitution, since the full outer pair bound holds on the same inner geometry. Thus if k_j>=0 the inner table is legal with D'=k_j and the identical costs. If k_j<0, we do not treat it as a legal nonnegative D table: use the rank-only lemma instead, since E'+F'>=u+v and >=r+k_j.

Specifically for an inner cap bound C, a nonnegative k gives mass at most 2^(-r)[k S_(C-1)(r)+S_C(r)] by induction. For negative k the mass is 2^k sum 2^(-E'-F'), at most
[
f_C(k)=\begin{cases}2^{-r}S_C(r+k)&r+k\ge0,\\2^k&r+k<0,\end{cases}
]
by the lemma. The function f_C is nondecreasing on negative integers and matches at k=-r.

## 4. Telescoping prefix and binomial tail
For nonfinal groups C<=B-1. Put c=2^(-r)S_(B-1)(r). Their outgoing ranks imply z_j<=D-1-j. The frontier evolves g_(j+1)=j+1+max(q_j,z_j). If g_j<D, then g_(j+1)<=D. For k>=0 the inner affine bound is <=c(k+1); for k<0 the bound f_(B-1)(k)<=c. Thus this prefix consumes mass at most c times its frontier advance. Initially g_0=0.

Once g_j>=D, the nonfinal condition implies k_j<=D-1-g_j<0, so q stops increasing and g advances by one. The group mass is at most f_(B-1)(D-1-g_j). If H=g_m-D>=0, the nonfinal tail hence contributes at most sum_{a=1}^H f_(B-1)(-a). For the final group z_m<=D-m, so k_m<=D-g_m. If g_m<=D, the induction bound with the actual child cap <=B or the rank bound for a negative k gives final mass at most
[
2^{-r}[(D-g_m)S_{B-1}(r)+S_B(r)].
]
Together with prefix mass <=c g_m this proves the theorem in that case.

If g_m>D, final k<=-H<0 and its cap bound may be B. By the rank lemma it contributes at most f_B(-H). The exact binomial-tail identity
[
f_B(-H)=\sum_{a>H} f_{B-1}(-a)
]
holds for all H>=0 when f_C(0) is read as 2^(-r)S_C(r): for H>=r both sides are 2^(-H) by a geometric sum; for H<r, put R=r-H and use sum_{l=0}^{R-1} S_(B-1)(l)+1=S_B(R). Thus final and nonfinal tail together contribute at most sum_{a>=1}f_(B-1)(-a)=2^(-r)S_B(r). The prefix reaches exactly D because it cannot jump across D, so its mass is <=cD. This proves the stated envelope including the full heterogeneous r=0 case. B=0 means a singleton; any genuine join of two groups has B>=1.

## 5. Scope, sharpness and controls
The uniform lower stock from the separate cap-vector count note is obtained by this same recursive operation at each level. Its cardinality D S_(B-1)(r)+S_B(r), legal uniform cost r, and cap bound B make the weighted upper attained. The result therefore gives exact minimum-cost optimality and arbitrary heterogeneous weighted validity on the recursive geometric class, in addition to the general no-four-cap and other restricted results previously proved.

The native replay checks random recursive trees with up to four nested levels and 81 points. Across 120 stocks and their nodes it verifies 430,667 exact nonzero determinants, 38,516 exact endpoint-rank pairs, every binary prefix pair and 29,809 truncated rank-Kraft inequalities. For 720 legal arbitrary heterogeneous tables it validates 3,076 recursive proof calls, 7,784 exact frontier group checks including 5,428 negative-k rank-bounds and 2,356 nonnegative-k induced inner tables. It is a computational control only; the symbolic proof is standalone.
