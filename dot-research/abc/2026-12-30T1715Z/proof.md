# Free three-dimensional ball stocks: polynomial-window transport by independent copies and true clones

This gives a scale-composition reduction for C1/C3 that uses only finite actual ball incidences, not special cylinder, order table, bit precision or prefix assumptions. It does not construct the first full-logarithm source bank. It shows that a full-logarithm bank on **any nontrivial fixed polynomial threshold interval** would already settle every fixed polynomial interior interval, even on a subsequence, by a size-polynomial composition. It also makes the constant-many-stock C3 and one-stock C1 questions equivalent in their qualitative constant-fraction formulation for unrestricted free balls.

## 1. Exact finite physical copy-and-clone lemma

For a finite distinct real point stock \(P\subset\mathbb R^3\) of size \(M\), let \(\tau_r(P)\) denote the minimum number of its own labels hitting every actual ball trace with at least \(r\) labels. Select one actual finite-radius ball witness for every nonempty trace realized on \(P\). The family is finite even if enormous (at most \(2^M\) masks). Each witness may be chosen with strict separation from all source labels: for a closed-ball trace increase its radius less than the positive minimum outside-distance slack, possible because the complement is finite; the all-label trace poses no issue. For an open-ball trace reduce the radius less than the positive minimum inside slack instead. All witnesses then have a positive common finite separation margin from all source labels. No fixed uniform bit-height or radius bound across all stocks is required.

For any integer \(t\ge1\), replace each source label by \(t\) distinct sufficiently close points, called its clones. The clones may all be made rational (including if the original source was not rational), by sufficiently small perturbations in pairwise disjoint source neighborhoods. Preserve every chosen strict ball witness for the original trace; each such witness now hits exactly all \(t\) clones of every original hit label, and none of the other clones. Any chosen-label hitting set for these witness balls maps, by replacing each clone identifier with its original label, to an actual source hitting set for the corresponding traces. Consequently
\[
                         \tau_r(P^{(t)})\ge
                                  \tau_{\lceil r/t\rceil}(P)
                     \qquad (1\le r\le tM).                   \tag{1}
\]
This is a lower transfer; the perturbed stock may have additional true ball traces beyond the chosen witnesses, which can only increase its original strong-net requirement.

Now take finitely many copies of such cloned stocks, possibly with different sources and clone multiplicities. For each copy choose a similarity that fits its source point neighborhoods **and every chosen witness ball itself** inside a small bounded ball, and translate these bounded enclosing balls to pairwise disjoint locations. Finiteness of each copy's actual witness family makes this possible regardless of its original radius span. All original witness balls in one copy preserve their old incidences within that copy and hit no label of another copy. Any additional padding labels can be placed outside all chosen witness balls. A global hitting set, restricted to each copy, must therefore hit every required witness in that copy. The resulting all-ball lower bound is the sum
\[
      \boxed{\displaystyle
                \tau_r(P_{\rm union})\ge
                    \sum_j \tau_{\lceil r/t_j\rceil}(P_j) ,
                 }                                            \tag{2}
\]
where copies of source \(P_j\) have multiplicity \(t_j\), and a term is zero when \(r>t_j|P_j|\). This is a genuine free three-dimensional construction using true balls, not independent abstract trace tables with query mixing assumptions. Queries mixing copies do not weaken the lower bound because the entire selected local witness balls are disjoint from other copies. If desired the finitely many final labels and ball parameters can be approximated rationally with strict signs retained. There is no quantitative polynomial-bit claim.

## 2. Transport a single polynomial window to any fixed polynomial interior window

Assume for some fixed \(0<a<b<1\) that a stock \(P_M\) of \(M\) distinct free three-dimensional points satisfies
\[
        \tau_k(P_M)\ge c\,\frac{M}{k}\ln(M/k)
                     \quad(\lceil M^a\rceil\le k\le\lfloor M^b\rfloor)
                                                               \tag{3}
\]
for all sufficiently large \(M\), or even just infinitely many \(M\) (the conclusion below uses the corresponding form). The constant is positive and fixed. This is the unresolved hard-source assumption; the current proof does not assert it holds.

**Theorem.** For every fixed \(0<\epsilon<1/2\), (3) implies the existence of a single distinct free three-dimensional point stock of size \(N\) with
\[
                 \tau_r\ge c_{\epsilon,a,b,c}
                        \frac{N}{r}\ln(N/r)
              \quad (\lceil N^\epsilon\rceil
                                \le r\le\lfloor N^{1-\epsilon}\rfloor).
                                                               \tag{4}
\]
It holds for every sufficiently large \(N\) if (3) holds at all sufficiently large source sizes, and for infinitely many \(N\) if (3) is available just on an infinite subsequence. The construction uses only polynomial size inflation of one source stock for each target \(N\). Constants may decrease with the new window width as \(\epsilon\downarrow0\); no claim about the all-threshold endpoints or a shrinking \(\epsilon\) with constant factor follows.

### 2.1 Integer mass allocation and overlapping shifted windows

Choose an integer \(C\ge2\) with strict slack
\[
                       C\epsilon>a,\qquad C\epsilon>1-b .
\]
Take \(N=M^C\) on a source subsequence, or \(M=\lfloor N^{1/C}\rfloor\) in the all-sufficiently-large case, whence \(N/M^C\to1\). Put \(L_0=\lceil M^a\rceil,\ H_0=\lfloor M^b\rfloor\).

Choose finitely many fixed real shift exponents \(x_i\) over \([0,C-1]\), beginning at 0 and ending at \(C-1\), with successive gaps at most \((b-a)/2\). Their number \(K=O(1+C/(b-a))\) is a constant. For each \(i\) take the integer clone multiplicity
\[
          t_i=\min\{\lfloor M^{x_i}\rfloor,\lfloor N/(2KM)\rfloor\},
               \qquad b_i=\lfloor N/(K M t_i)\rfloor ,
\]
where sufficiently large sizes give \(t_i\ge1,\ b_i\ge2\). For that family create \(b_i\) disjoint physical copies, each with \(t_i\) clones of each source label. Its mass \(N_i=b_i M t_i\) satisfies
\[
                         \frac{N}{2K}\le N_i\le\frac{N}{K}.
\]
Thus total occupied mass is at most \(N\), and fill to exactly \(N\) by distinct far labels as in §1.

The threshold window transported by family \(i\) is the integer interval \([t_i L_0,t_i H_0]\). Its endpoints' logarithms to base \(M\) tend to \(x_i+a,x_i+b\), respectively: the possible clone cap at the final exponents loses only a fixed multiplicative constant, not a power. The strict overlap margin from the shift gaps less than \(b-a\) ensures these actual rounded intervals overlap (at least meet integer-adjacently) for all sufficiently large \(M\). The first lower endpoint is asymptotic to \(M^a\), below \(N^\epsilon\) by the strict first inequality on \(C\). The last upper endpoint is asymptotic to a constant times \(M^{C-1+b}\), above \(N^{1-\epsilon}\) by the strict second inequality. Hence their union contains the entire target integer window. This argument retains all integer floors/ceilings; no endpoint asymptotic uniformity is assumed at a vanishing window gap.

### 2.2 True all-ball lower at every target threshold

Choose for a given \(r\) any family whose transported interval contains it, and set \(k=\lceil r/t_i\rceil\). By construction \(L_0\le k\le H_0\). In each copied and cloned block, (1) and (3) force cost at least \(c(M/k)\ln(M/k)\); because the chosen witness balls are independent across its \(b_i\) disjoint copies, (2) gives
\[
                           \tau_r(P_{\rm union})\ge
                           cb_i\frac{M}{k}\ln(M/k).
\]
Since \(r/t_i\ge L_0\ge1\), \(k\le2r/t_i\) and
\[
              b_i M/k\ge N_i/(2r)\ge N/(4K r),\qquad
                    \ln(M/k)\ge(1-b)\ln M-O(1).
\]
Also \(\ln(N/r)\le\ln N=(C+o(1))\ln M\). Combining yields (4) with a constant, e.g. a sufficiently small multiple of \(c(1-b)/(KC)\). All target thresholds use one fixed stock (the union of all copies); the family chosen in the lower-bound proof may of course vary with \(r\), and the hitting set itself is allowed to vary with \(r\), as in C1.

This proves that, for free point stocks and unbounded geometric precision, **any** one nontrivial fixed polynomial C1 window is equivalent in existence strength to every fixed polynomial interior window, both for all sizes and for subsequence versions. The special window \([N^{1/3},N^{2/3}]\) is therefore a representative qualitative milestone for the entire collection of polynomial interior windows. It remains distinct from all \(1\le r\le N\) with a uniform constant, from one literal hitting subset across thresholds, and from constrained support or fixed bit-height variants.

## 3. C3 constant-stock formulation and C1 one-stock formulation

Let \(H(N,r)\) be the free-ball worst-case strong-net value. For fixed constant \(K\), suppose for each size \(M\) a family of at most \(K\) stocks of \(M\) labels realizes at every integer threshold \(r\) some stock of cost \(\ge\eta H(M,r)\), fixed \(\eta>0\). This is the bounded-C3-stock premise. For \(N\) given choose \(M=\lfloor N/K\rfloor\), merge one ordinary independent physical copy of each of the at most \(K\) stocks by §1, and add far padding labels; the total is exactly \(N\). For every \(1\le r\le M\), its cost is at least \(\eta H(M,r)\), since one of the component witnesses already forces that cost and no other block label can hit its local witness traces.

The established free-ball profile has the scale \(\min\{N,(N/r)(1+\ln(N/r))\}\) up to absolute constants (including bounded \(R\) by trivial lower/upper constants; the stated hard asymptotic profile implies the needed comparison for growing \(R\)). For fixed \(K\), and \(r\le M\), the profiles \(H(M,r)\) and \(H(N,r)\) differ by at most a fixed factor depending on \(K\): \(M/N\) is bounded below, and \(1+\ln(N/r)\) is at most \(1+\ln(M/r)+O(\ln K)\). Both terms in their respective minima compare by a fixed factor. For \(r>M\) the total ratio \(R=N/r\) is bounded by \(O(K)\), and \(H(N,r)\) is bounded above by a constant depending on \(K\), while every nonempty stock has \(\tau_r\ge1\) for \(r\le N\) (a single sufficiently large ball hits all its labels). Thus the union is a one-stock C1 construction with a fixed positive, perhaps smaller, fraction of \(H(N,r)\) at every threshold.

Conversely a one-stock C1 construction with some fixed positive fraction of \(H(N,r)\) is trivially a bounded-C3 construction (indeed \(K=1\)) for that fraction and every smaller \(\eta\). The existence of some fixed \(\eta>0\) and bounded C3 is therefore qualitatively equivalent to a full-threshold C1 stock for unrestricted balls. This does **not** prove that C3 boundedness at a particular larger prescribed \(\eta\) follows from a smaller C1 constant, nor the corresponding equivalence within any restricted-support or fixed precision model where the local copy isolation may be unavailable.

Similar implication on polynomial interior windows holds with constant-size changes and the scale transport of §2, allowing fixed exponent slack at endpoints. The unrestricted composition uses no nested-net assumption; treating one common **hitting set** across thresholds would change the problem.

## 4. Exact physical incidence replay and integer window coverage

The replay constructs eight rational source points in genuine three-dimensional coordinates, and chooses 98 distinct strict ball witnesses realized by a finite rational center grid and exact squared-radius midpoints. The minimum source squared-distance gap is \(1/360\). Exact enumeration of all source label subsets gives the source witness-only threshold costs \((8,5,4,2,2,2,1,1)\) for thresholds \(1,\ldots,8\). These are deliberately finite witness-family costs, not claims about all possible source ball traces.

The physical target bank creates six separated blocks from this source with clone/copy multiplicities \(t=2,b=2;\ t=3,b=3;\ t=5,b=1\), using distinct rational perturbations of each cloned label and rational similarities. It includes 146 total points (two of them far padding), and 588 literal actual witness balls. Every physical ball/target-point squared-distance comparison is strict and its mask is verified exactly: all \(t\) clones of each original hit label, no non-hit clone and no other block or padding label. There are 85,848 exact true incidence comparisons and 4,704 clone-group consistency checks. For all integer thresholds up through 40, exact hitting-set DP on the verified identical clone incidences in every block gives the summed independent witness-family costs (240 block-threshold checks), confirming the transfer in (2). Additional free ball traces have not been used as lower witnesses.

The separate BigInt mass/window replay uses \(a=1/3,b=2/3,C=4,\epsilon=1/8\), and fixed shift exponents \(0,1/6,\ldots,3\) (19 families). It checks the exact integer clone caps, per-family mass in \([N/(2K),N/K]\), total mass at most \(N\), and overlapping rounded threshold windows covering \([N^{1/8},N^{7/8}]\) with all endpoints integral in the chosen \(M=2^{6q}\). It exercises \(q=10,100\) (the latter target size is \(2^{2400}\)) without constructing such an enormous stock. This arithmetic control and the finite true-ball incidence control are independent checks of the two ingredients of the scale-composition theorem.