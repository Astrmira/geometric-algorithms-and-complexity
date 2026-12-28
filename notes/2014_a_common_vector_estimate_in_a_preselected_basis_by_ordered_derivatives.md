# 2014　向量的共同估值中心与预选方向，误差由有序的高阶导数控制

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [标量估值](1984_a_finite_list_from_a_small_logarithmic_differential.md#main) · [变化体](1998_estimating_slope_and_intercept_with_the_same_variation_body.md#support) · [矩阵的固定中心](2013_a_common_center_when_both_endpoints_are_affine_in_the_unknowns.md#center) · [有限核验](../experiments/handbook_20261223/log_cones_and_ordered_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　一个中心同时适用于所有线性形式

固定有限维实变量 $w$，允许外部参数 $u$。给有理映射
$$
                          f=f(w;u)\in\mathbb R^n
$$
及一份有限有理函数表 $\mathcal F$。均要求在实际处有定义。也允许以有界复杂度的半代数公式给出只依赖 $u$ 的系数。对 $\mathcal F$，给出变化体
$$
             K(\mathcal F)=\{v:|dF(v)|\le|F|,\quad F\in\mathcal F\}.
$$
微分只取 $w$。可在最初加入坐标函数以保证有界。$F=0$ 要求相应微分为零。

考虑下述有限次选择。每一步，在当时的表上选一个有理向量场 $X_i$，定义在实际点附近，且 $X_i(w)\in K(\mathcal F_i)$。$\mathcal F_i$ 是该步以前的累计表。取完可以加入进一步的有理函数，后续变化都须满足新表。$X_i f$ 表示按该场求方向导数，$X_j X_i f$ 对前一个场的系数也要微分。

**定理。** 有一份有限的预选表，给出中心 $c(u)$、固定基 $b_1(u),\ldots,b_n(u)$、上述有理场及所需的逐步加表。其长度和复杂度只依赖初始维数、式数与次数上界。每个实际点可以选到一套，在该基中写
$$
                          f(w;u)=c+\sum_{i=1}^n d_i b_i .
$$
对**一切**线性形式 $\ell$ 同时成立
$$
      \boxed{\quad\sum_{i=1}^n|d_i\ell(b_i)|
         \le C\max_{1\le q\le n,\ j_1<\cdots<j_q}
                 |\ell(X_{j_q}\cdots X_{j_1} f)| .\quad}            \tag{1}
$$
所有量在实际点求值，空最大值取零。右侧只用正阶导数，阶数至多为输出维数。场的总个数至多 $2^n-1$，可比导数的最高阶大。$c,b_i$ 不使用 $w$，系数 $d_i$ 可以未知。给定一套中心与基以后，$d_i$ 是 $f$ 的仿射函数。

还允许每步取场以前再加入一份预选有理函数表，取法可依赖以前的离散分支及已选有理场的公式。只要额外表的份数、单次式数及复杂度有固定界，结论仍成立，常数可依赖这些界。加表规则须能对有限种来路逐一预列，不能以实际 $w$ 作为已知系数。

<a id="scalar"></a>

## 2　标量时怎样选场

对任一标量有理式 $f_1$，由 [1998 式 (4)](1998_estimating_slope_and_intercept_with_the_same_variation_body.md#support)，有一份有限表中的 $a=a(u)$ 使
$$
        |f_1-a|\le C\max_{v\in K(\mathcal F_1)}|df_1(v)| .
$$
这个最大值可在多面体顶点上取得。即使体没有内点，顶点也有满秩的紧约束法向量，否则可沿一条非零直线向两边微移。取一组这样的下标及符号，由
$$
                         dF_i(X_1)=\pm F_i
$$
解得一个有理场。系数矩阵的行列式在实际处非零，故在邻域有定义。只要求实际处选的是合格顶点。所有下标及符号可以预列。如此
$$
            h=X_1 f_1,\qquad |h|=\max_{v\in K(\mathcal F_1)}|df_1(v)| .
                                                                         \tag{2}
$$
这就证明了 $n=1$ 的结论。以后用 (2) 时，可以给 $h$ 加入对数微分约束。它在实际处为零也允许。

<a id="rules"></a>

## 3　把已经求过的导数加入表

后面反复使用一条规则。若要控制某个已知标量 $H$ 的后续有序导数，先把 $H$ 加入表。每次选定新场，把在该步以前已有的有关导数再沿新场求一次的结果也加入。这样任何以后形成的有序导数 $W H$ 都满足
$$
                              |W H|\le |H| .                       \tag{3}
$$
这是逐个场应用约束。每步只在已经固定的有理式上求导。总步数一旦有界，式数和次数也有界。下面只需控制每个归纳节点的 $h$ 和 $f_1$ 的正阶导数。对于后者，第一步由 (2) 和变化体嵌套得到 $\le |h|$，然后按 (3) 控制各个后续导数。因此每个后续非空字 $W$ 满足
$$
                            |W f_1|\le |h|.                         \tag{4}
$$
这些加表可以在各次归纳的内部同时执行。它们并不指定应选哪个顶点。

<a id="induction"></a>

## 4　先估方向，再估扣除这个方向的余量

设 $n\ge2$。先按第 2 节对首分量作一次选择，得 $a,h,X_1$。若 $h\ne0$，在邻域定义
$$
                        B=(X_1 f)/h,\qquad B_1=1 .
$$
对 $B$ 的后 $n-1$ 个分量使用归纳假设，只取共同中心部分，首分量补一，记所得向量为 $b$。它不使用 $w$。对任意 $\ell$，
$$
                   |\ell(B-b)|\le
                  C\max_W |\ell(W B)| ,
$$
$W$ 遍历本次归纳中的非空有序导数字，长度至多 $n-1$。由 (3)，对任一这样的子字 $W'$ 包括空字，都有 $|h W'(1/h)|\le C_n$。这可由反复对 $h(1/h)=1$ 使用乘积法则得到。故
$$
        |h\ell(b)|\le C'\max_{W'}|\ell(W'X_1 f)| ,                  \tag{5}
$$
其中包括空 $W'$，右边总阶至多 $n$。确实对 $B=(1/h)X_1 f$ 用乘积法则，每项分别取有序字的两个互补子字，无须交换微分次序。

若 $h=0$，直接取 $b=(1,0,\ldots,0)^\top$，此时 $f_1=a$，(5) 的左端为零。两种情形下均令
$$
                              R=f-f_1 b .
$$
其首分量恒零。对其余 $n-1$ 个分量再用一次归纳假设，使用到此为止的累计约束，得首分量补零的中心 $c'$ 和基向量 $b'_i$，$2\le i\le n$。于是
$$
             f=(a b+c')+(f_1-a)b+\sum_{i=2}^n d_i b'_i .
$$
第一项是中心，后面使用的向量构成基。首个误差由 $|f_1-a|\le C|h|$ 和 (5) 控制。其余误差由归纳假设以 $|\ell(W R)|$ 控制，其中 $W$ 取第二次归纳内的非空有序字，长度至多 $n-1$。由 (4)，
$$
               |\ell(W R)|\le|\ell(W f)|+|h\ell(b)|.
$$
再用 (5) 即得 (1)。先估方向而后扣除它，保证了使用同一个 $b$ 时对任意 $\ell$ 都成立。

总选场步数满足 $T(1)=1,\ T(n)\le1+2T(n-1)$。各个子问题都先取得一份定长约束表，随后可逐步添加第 3 节所述的约束。为避免常数的循环依赖，可先固定整个高度 $n$ 的二叉树和步数，依次对可能的式数、求导、求逆和标量估值列出复杂度上界，最后向上合并误差常数。每一步的输入均由此前的有限分支产生，故所有中心、基和有理场都能预列。$\square$

## 5　为什么保留高阶项

取 $f(w)=(w,w^2)$，$w\in(0,1)$，仅用约束 $|v|\le w$。如果 (1) 只准一阶，令 $\ell(x,y)=y-2wx$，所有一阶项都为零。即便只要求中心估计，也强制 $c_2-2w c_1=-w^2$。每个预选中心至多适用于两个 $w$，有限表不够。用场 $X=w\partial_w$ 时，$X f=(w,2w^2)$，$X X f=(w,4w^2)$，已经能控制在固定坐标基中 $f$ 的两项。这里第二次可以再选同一个场。例子说明一阶结论的障碍确实来自方向的变化。

---

<a id="english"></a>

## A common vector estimate in a preselected basis using ordered higher derivatives

Let $f(w;u)\in\mathbb R^n$ be a rational map and $\mathcal F$ a finite list of rational functions defined at the actual point. Allow coefficients from bounded-complexity semialgebraic formulas of external parameters $u$. Only $w$ is differentiated. Write $K(\mathcal F)=\{v:|dF(v)|\le|F|,\ F\in\mathcal F\}$. Include coordinates for boundedness, and impose zero differential for a zero value.

At each step choose a rational vector field $X_i$ defined near the actual point, belonging there to the body for the accumulated list. Functions may then be added to constrain later choices. A later derivative acts on the coefficients of earlier fields as well.

**Theorem.** From bounded finite preselected lists one can choose a center $c(u)$, a basis $b_i(u)$, fields and successive added constraints so that $f=c+\sum_i d_i b_i$ satisfies (1) simultaneously for every linear form $\ell$. There are at most $2^n-1$ fields and only strictly increasing words of positive order at most $n$ are needed. Coefficients $d_i$ may be unknown. The center and basis use no $w$. Extra bounded preselected rational constraints may be added before each choice, by any prescribed rule using the earlier discrete branches and field formulas. These additions may not treat the actual $w$ as given coefficients. All bounds depend only on the fixed complexities including such a rule.

**Proof.** For the first coordinate Note 1998 gives an entry $a(u)$ within $C\max_{v\in K}|df_1(v)|$ of $f_1$. The maximum is attained at a vertex. Even in lower dimension some tight rows have full rank, since otherwise a two-sided displacement would be possible. Solve $dF_i(X_1)=\pm F_i$ on such a basis. The determinant is nonzero at the point, giving a rational field on a neighborhood from finitely many choices. Put $h=X_1 f_1$, whose modulus is the maximum. This proves the scalar case.

Control any needed scalar $H$ by adding it to the list, and after each new field add the derivatives along this field of the already retained derivatives of $H$. Every later ordered derivative then has modulus at most $|H|$. Use this for $h$ and the positive derivatives of $f_1$. The first derivative of $f_1$ along any later chosen field has modulus at most $|h|$ by nesting and the vertex maximum. The subsequent ones retain that bound. These additions may also be made inside each recursive call.

If $h\ne0$, put $B=X_1 f/h$, with first component one. Apply induction to the remaining $n-1$ coordinates, taking the center and adjoining first component one to get $b$. For every $\ell$, $|\ell(B-b)|\le C\max_W|\ell(W B)|$ over the nonempty words of that call, of length at most $n-1$. Repeated product differentiation of $h(1/h)=1$ gives $|h W'(1/h)|\le C_n$ for each subword, including the empty word. Applying the product rule to $B$ proves (5) with the empty subword allowed. The total order is at most $n$ and the order within each subword is unchanged. For $h=0$ take $b$ to be the first coordinate vector. Then $f_1=a$ and (5) holds trivially.

Now $R=f-f_1 b$ has first component identically zero. Apply induction again to its remaining coordinates with the accumulated constraints. Extend the resulting center $c'$ and basis $b'_i$, $2\le i\le n$, by zero first component. We have $f=(a b+c')+(f_1-a)b+\sum_{i=2}^n d_i b'_i$. The first error is bounded using $|f_1-a|\le C|h|$ and (5). For each nonempty ordered word $W$ of the second call, $|\ell(W R)|\le|\ell(W f)|+|h\ell(b)|$ by (4). Use (5) once more to obtain (1).

The number of field choices satisfies $T(1)=1,\ T(n)\le1+2T(n-1)$. Fix the recursion tree first, bound the complexity of formulas, differentiations, inversions and scalar value lists in execution order, then combine the error constants up the tree. This avoids circular dependence. All branches are preselectable. $\square$

For $f(w)=(w,w^2)$ and $0<w<1$ with $|v|\le w$, using only first derivatives is impossible. The form $\ell(x,y)=y-2wx$ kills them all and would force $c_2-2wc_1=-w^2$. Each fixed center works for at most two values of $w$. Higher derivatives therefore serve an essential purpose.
