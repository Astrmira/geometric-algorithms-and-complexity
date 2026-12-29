# 2059　逼近 $13/8$ 时反复抽平移能再读出多少记录信息

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [近等号关系](2058_entropy_and_conditional_independence_near_thirteen_eighths.md#main) · [四列指数](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#main) · [有限核验](../experiments/handbook_20261223/four_position_moments_and_stability.py) · [English proof](#english)

<a id="main"></a>

## 1　总信息与下一次抽样

沿用 [2058](2058_entropy_and_conditional_independence_near_thirteen_eighths.md#main) 的符号，$u=h/24$。给定 $X$ 后，独立抽取同分布的 $V,W_1,W_2,\ldots$，令 $L_n=(W_1,\ldots,W_n)$。正号列仍可任意换名，$P=B-V,\ D=V-A,\ b=B-A,\ a=B+C-V,\ T=a+Z$。

**定理。** 对每个 $n\ge1$，有
$$
 \begin{gathered}
 q_n=I(X;L_n),\qquad
        30u-O(\Delta)\le q_n\le 33u+O(n\Delta),\\
        I(V;X\mid L_n)\le 3u/n+O(\Delta),\\
 I(L_n;P)+I(L_n;D)+I(L_n;b)=O(n\Delta),\qquad
 I(L_n;A)=6u+O(n\Delta).                                            \tag{1}
 \end{gathered}
$$
特别地，若 $\Delta=o(h)$ 且 $n\to\infty,\ n\Delta=o(h)$，第一次抽样获得 $(5/4+o(1))h$，其余 $n-1$ 次合计至多再获得 $(1/8+o(1))h$。新抽的 $V$ 与 $X$ 给定 $L_n$ 后的互信息是 $o(h)$。这些都是关于熵的结论，没有断言总变差趋于零。

**证明。** 给定 $B,C$ 时，联合熵的次可加性与给定 $X$ 后的独立性给
$$
 I(L_n;X\mid BC)\le\sum_j I(W_j;X\mid BC)=O(n\Delta).
$$
对其他两对同样成立。给定 $T$ 的版本也成立，
$I(L_n;XV\mid T)\le\sum_j I(W_j;XV\mid T)=O(n\Delta)$。这里每个单次界都来自 2058 式 (2)。

用条件熵的三对覆盖不等式，
$$
  2H(BCZ\mid L_n)
    \le H(BC\mid L_n)+H(BZ\mid L_n)+H(CZ\mid L_n).
$$
每一项都等于相应无条件熵减去 $q_n$ 再加 $O(n\Delta)$。移项并代入 2058 式 (1)，得
$q_n\le 3(2k-11u)-2(3k-33u)+O(n\Delta)=33u+O(n\Delta)$。
另一方面 $q_n\ge q_1=H(V)-h=30u+O(\Delta)$。
增量 $q_{j+1}-q_j=H(W_{j+1}\mid L_j)-h$ 随 $j$ 不增，因为抽样可交换。下一次的收益至多为 $(q_{n+1}-q_1)/n$，给出第二行。

由 $I(P;CZ)=O(\Delta)$ 和 $I(L_n;XV\mid CZ)=O(n\Delta)$ 得 $I(L_n;P)=O(n\Delta)$。用同一对正号列也能处理 $b$。对 $D$ 则用 $T$ 与 $I(D;T)=O(\Delta)$。最后
$$
 I(A;W_1)\le I(A;L_n)
      \le I(A;BCZ)+I(X;L_n\mid BCZ).
$$
两端主项均为 $6u$，得 (1)。

## 2　三个剩余的参数

在上面的极限条件下以横线表示正号列换名平均。取子列后可写
$$
 \begin{aligned}
 I(X;L_n)&=(30+s)u+o(h),\\
 \overline I(B;L_n)&=(20+r)u+o(h),\\
 \overline I(a;L_n)&=(10+t)u+o(h),\\
    0&\le s\le3,\quad r,t\ge0,\qquad
             2r-s\le t\le s-r,\qquad s\le 1+r.                       \tag{2}
 \end{aligned}
$$
从而 $3r\le2s$，$r\le2$。此外
$$
 H(V\mid L_n)=h+o(h),\qquad I(A;BCZV\mid L_n)=o(h).
$$
第一条由 (1) 得到。第二条用 $I(A;BCZ)=6u+O(\Delta)$、$I(A;V L_n\mid BCZ)=O((n+1)\Delta)$，再减去 $I(A;L_n)$。

为证 (2)，先把 $L_n$ 换成 $W_1$，三项的主项依次是 $30u,20u,10u$。由单调性，剩余系数非负。各额外收益至多 $q_n-q_1$，因为给定 $X$ 后其余样本与 $B,a$ 条件独立，故可以取收敛子列。

用 $Q=C-V$ 及 $a=B+Q$。由于 $I(Q;BZ)=O(\Delta)$ 且 $I(L_n;XV\mid BZ)=O(n\Delta)$，有 $I(a;L_n\mid B)=o(h)$，交换 $B,C$ 也成立。观察 $a,Z$ 可以恢复 $T$，故 $I(a,Z;L_n)=q_n+o(h)$。同样，$B,C$ 已取得 $q_n+o(h)$，再加 $a$ 不会改变主项。代入互信息的链式法则，
$$
 \begin{aligned}
 \overline I(a;Z\mid L_n)&=(s-r-t)u+o(h),\\
 \overline I(B;C\mid a,L_n)&=(s+t-2r)u+o(h),\\
 \overline I(B;C\mid Z,L_n)&=(1+r-s)u+o(h).
 \end{aligned}
$$
第一、二行用到了 $I(a;Z)$ 与 $I(B;C\mid a)$ 均为 $O(\Delta)$。第三行由两两联合熵、单列熵和三列联合熵直接相减。非负性给出 (2)。这组必要条件仍有可行的数值，尚未排除所有近等号表。

---

<a id="english"></a>

# How much more can repeated shifts reveal near the thirteen-eighths bound

## 1　Total information and the next draw

Use the notation of [2058](2058_entropy_and_conditional_independence_near_thirteen_eighths.md#english), with $u=h/24$. Given $X$, draw independent copies $V,W_1,W_2,\ldots$ of the shift. Write $L_n=(W_1,\ldots,W_n)$. The positive slots may be permuted. Put $P=B-V,\ D=V-A,\ b=B-A,\ a=B+C-V,\ T=a+Z$.

**Theorem.** For every $n\ge1$,
$$
 \begin{gathered}
 q_n=I(X;L_n),\qquad
        30u-O(\Delta)\le q_n\le 33u+O(n\Delta),\\
        I(V;X\mid L_n)\le 3u/n+O(\Delta),\\
 I(L_n;P)+I(L_n;D)+I(L_n;b)=O(n\Delta),\qquad
 I(L_n;A)=6u+O(n\Delta).                                            \tag{1}
 \end{gathered}
$$
In particular if $\Delta=o(h)$ and $n\to\infty,\ n\Delta=o(h)$, the first draw reveals $(5/4+o(1))h$. All the other $n-1$ draws together reveal at most an additional $(1/8+o(1))h$. A fresh $V$ has mutual information $o(h)$ with $X$ given $L_n$. These are entropy estimates without a claim of convergence in total variation.

**Proof.** Conditional subadditivity given $B,C$ and independence given $X$ give
$$
 I(L_n;X\mid BC)\le\sum_j I(W_j;X\mid BC)=O(n\Delta).
$$
The other two pairs work as well. Conditioning on $T$ gives
$I(L_n;XV\mid T)\le\sum_j I(W_j;XV\mid T)=O(n\Delta)$. Each single-draw bound follows from (2) of 2058.

Use the three-pair covering inequality for conditional entropy,
$$
  2H(BCZ\mid L_n)
    \le H(BC\mid L_n)+H(BZ\mid L_n)+H(CZ\mid L_n).
$$
Each term equals the corresponding unconditional entropy minus $q_n$, up to $O(n\Delta)$. Rearranging and using (1) of 2058 gives
$q_n\le 3(2k-11u)-2(3k-33u)+O(n\Delta)=33u+O(n\Delta)$.
Also $q_n\ge q_1=H(V)-h=30u+O(\Delta)$.
By exchangeability the increments $q_{j+1}-q_j=H(W_{j+1}\mid L_j)-h$ are nonincreasing. The next increment is at most $(q_{n+1}-q_1)/n$, proving the second line.

Use $I(P;CZ)=O(\Delta)$ and $I(L_n;XV\mid CZ)=O(n\Delta)$ to obtain $I(L_n;P)=O(n\Delta)$. The same pair of positive slots works for $b$. For $D$ use $T$ and $I(D;T)=O(\Delta)$. Finally
$$
 I(A;W_1)\le I(A;L_n)
      \le I(A;BCZ)+I(X;L_n\mid BCZ).
$$
Both extremes have leading term $6u$. This proves (1).

## 2　Three residual parameters

In the limiting regime above write a bar for averaging over the positive slots. After passing to a subsequence,
$$
 \begin{aligned}
 I(X;L_n)&=(30+s)u+o(h),\\
 \overline I(B;L_n)&=(20+r)u+o(h),\\
 \overline I(a;L_n)&=(10+t)u+o(h),\\
    0&\le s\le3,\quad r,t\ge0,\qquad
             2r-s\le t\le s-r,\qquad s\le 1+r.                       \tag{2}
 \end{aligned}
$$
Consequently $3r\le2s$ and $r\le2$. We also have
$$
 H(V\mid L_n)=h+o(h),\qquad I(A;BCZV\mid L_n)=o(h).
$$
The first follows from (1). For the second use $I(A;BCZ)=6u+O(\Delta)$ and $I(A;V L_n\mid BCZ)=O((n+1)\Delta)$, then subtract $I(A;L_n)$.

For (2), first replace $L_n$ by $W_1$. The leading terms are $30u,20u,10u$. Monotonicity makes the residuals nonnegative. Each further gain is at most $q_n-q_1$ since given $X$ the remaining samples are independent of $B,a$. This gives a convergent subsequence.

Use $Q=C-V$ and $a=B+Q$. Since $I(Q;BZ)=O(\Delta)$ and $I(L_n;XV\mid BZ)=O(n\Delta)$, we have $I(a;L_n\mid B)=o(h)$ and likewise with $B,C$ exchanged. The pair $a,Z$ determines $T$, so $I(a,Z;L_n)=q_n+o(h)$. Similarly the pair $B,C$ already obtains $q_n+o(h)$ and adding $a$ does not change the leading term. The chain rule gives
$$
 \begin{aligned}
 \overline I(a;Z\mid L_n)&=(s-r-t)u+o(h),\\
 \overline I(B;C\mid a,L_n)&=(s+t-2r)u+o(h),\\
 \overline I(B;C\mid Z,L_n)&=(1+r-s)u+o(h).
 \end{aligned}
$$
The first two lines use $I(a;Z),I(B;C\mid a)=O(\Delta)$. The last line follows by subtracting the single, pair and triple entropies. Nonnegativity gives (2). These necessary numerical conditions remain feasible and do not exclude every near-extremal table.
