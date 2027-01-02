# Mandatory correction and repair of t_h=1 single-interior proof

Original packet `original-draft.md`. Its Section 1 sentence claiming common acceptable k lies in actual intervals, and the generic assertion that b_i<=k-1/a_j>=k+1 alone forces extra cost even at f_i=0/f_j=0, are unjustified. Constant **acceptable** intervals control f only. Replace that assertion as follows. This repairs all subsequent uses; do not publish the uncorrected extra-fee reasoning.

## 1. Take actual h coordinate, not arbitrary acceptable constant

As established, modified actual h interval width0 gives k=a_h=b_h integer. All actual left b_i<=k, all actual right a_j>=k by genuine incident H constraints. Individual alpha_h<=k<=gamma_h, hence A=-1-k<=U_left and B=k+n0-D<=L_right. For left i, gamma_i>=gamma_h>=k, so
    t_i=a_i-b_i >= max(0,alpha_i-k)=f_i.
For right j, alpha_j<=alpha_h<=k, so
    t_j>=max(0,k-gamma_j)=f_j.
No need common acceptable interval proof at all in t_h=1 case. Actual zero-base left can have a_i=b_i<k; actual zero-base right can have a_j=b_j>k. Keep that possibility.

Assume A,B>=0 as before (negative gives integral slack already >=1). Charged LEFT set is global first L plus first A left U. Its base total weight exactly1 and each actual alpha_i>=k. Charged RIGHT set is global final U plus last B right L. Its base total weight1 and each actual gamma_j<=k. Sets lie entirely appropriate side. Base loss >=A+B, need another 1/2 for h. These charged sets are valid for arbitrary count of extra outer vertices, not just the hard all-upper/all-lower sides.

## 2. Neighbor zero-deficit slack propagation (the missing argument)

Let l last outer left point, r first outer right. If f_l=0 and actual b_l<=k-1, there are two possibilities:
- Some earlier actual left b_i=k, i<l. Outer pair ordered inequality b_i<=a_l forces actual a_l>=k. Thus t_l>=1 despite f_l=0, additional loss >=1/2 at l.
- Otherwise every actual left b_i<=k-1 (including l). In particular every point in charged LEFT set has alpha_i>=k, so t_i>=alpha_i-b_i>=f_i+1. Their total additional loss >=half their entire baseline weight1, namely >=1/2. Do not separately add l's loss if already in set.

Symmetrically, if f_r=0 and actual a_r>=k+1:
- Some later actual right a_j=k, j>r; ordered b_r<=a_j gives t_r>=1, loss>=1/2.
- Otherwise all actual right a_j>=k+1, charged RIGHT set has gamma_j<=k so t_j>=a_j-gamma_j>=f_j+1, extra loss >=1/2 in total.
These are the ONLY needed assertions about zero-deficit neighbor slack, and are now proved by actual ordered constraints and actual individual rank bounds. For f_l=1, alpha_l=k+1, so b_l<=k-1 directly forces t_l>=2 and extra loss>=1/4. For f_r=1, gamma_r=k-1, so a_r>=k+1 directly forces t_r>=2 and extra loss>=1/4.

## 3. Every earlier geometric case now valid

Nearest l,h,r full convex edge ensures b_l<=a_r-1. If both f_l=f_r=0, since b_l<=k<=a_r, at least one actual slack holds; Section 2 propagation gives >=1/2, done.

If only left boundary f_l=1 and no extra uncharged lower base loss as original Section 2, entire left prefix upper (plus global first L), charged left is whole left, weight1. If h below chord lr, actual cup l,h,r strengthens u_r so alpha_r increases from k to k+1, forcing a_r>=k+1. Since f_r=0, Section 2 RIGHT propagation gives >=1/2. If h above, all cross intervals i→r from left full by actual supporting slope/separating line proof. Either a_r>=k+1, use RIGHT propagation; or a_r=k, every left b_i<=k-1, charged left total base weight1 with alpha_i>=k gives >=1/2. Right-only boundary symmetric.

If both f_l=f_r=1, original case geometry forces one rank slack and all-edge rectangle opposite it. These unit cost losses directly justified for f1 by alpha_l>=k+1/gamma_r<=k-1. If h below, E_r slack forces loss>=1/4; if b_l slack too, distinct l extra>=1/4; else b_l=k, all actual right a_j>=k+1, every charged RIGHT point gamma_j<=k incurs extra unit cost, total >=1/2 counting r only once. Above symmetric with left. Any extra uncharged baseline loss >=1/2 from earlier proof already suffices before cases. All actual full-interval geometry unchanged; no fake constraints.

Thus every case yields base losses >=A+B plus extra outer loss>=1/2, h actual cost1 contributes loss1/2, so W<=D+1. The proof now uses only actual b_i<=a_j and actual rank bounds for each slack. All previously reported exact GP controls still valid; no proof inferred from controls. Independent convex-position and all-interior-zero theorems never used the erroneous actual slack inference and need no correction. Keep arbitrary t_h>=2 open.
