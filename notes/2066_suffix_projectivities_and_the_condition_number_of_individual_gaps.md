# 2066　改变一个交比时只移动后缀，逐间距稳定与有限可行的尺度不同

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [交比还原](2064_reconstructing_a_chain_from_consecutive_cross_ratios.md#main) · [可行半径](2065_a_weighted_hardy_bound_for_the_feasibility_radius_of_cross_ratios.md#hardy) · [有限核验](../experiments/handbook_20261223/ordered_cross_ratios_hardy_and_gap_sensitivity.py) · [English proof](#english)

<a id="main"></a>

## 1　算出每个偏导数

沿用 [2065](2065_a_weighted_hardy_bound_for_the_feasibility_radius_of_cross_ratios.md#main) 的固定前三点、$Z_i,g_j,R_i,c_i,a_i,L$。每次只改 $Z_i$。对所有 $j\ge i+1$ 用同一个射影变换，固定 $v_{i+1},v_{i+2}$，将
$$
                       \frac{x-v_{i+2}}{x-v_{i+1}}
$$
乘上 $e^t$。较早各点不动。此前的四元组未变，此后的四元组都受同一射影变换，只有 $Z_i$ 变成 $e^t Z_i$。在零处求导便得
$$
 \frac{\partial v_j}{\partial Z_i}
   =\begin{cases}
      (v_j-v_{i+1})(v_j-v_{i+2})/(Z_i g_{i+1}),&j\ge i+3,\\
      0,& j\le i+2 ,
    \end{cases}                                                     \tag{1}
$$
$$
 \frac{\partial\log g_j}{\partial Z_i}
   =\begin{cases}
      (v_{j+1}+v_j-v_{i+1}-v_{i+2})/(Z_i g_{i+1}),&j\ge i+2,\\
      0,&j\le i+1 .
    \end{cases}                                                     \tag{2}
$$
对固定 $i$，(2) 随 $j$ 非降。若只允许 $|\delta Z_i|\le c_i$ 的线性扰动，所有对数间距中最大的最坏一阶变化正好是最后一项的正向变化
$$
 K=\sum_{i=1}^{n-3} a_i(v_n+v_{n-1}-v_{i+1}-v_{i+2}),\qquad
              L\le\sum_i R_i a_i\le K\le 2\sum_i R_i a_i.          \tag{3}
$$
其中 $v_{n-1}\ge v_{i+2}$，且每个前缀上 $R_i\ge R_j$ 对 $i\le j$ 成立。

<a id="distort"></a>

## 2　有限误差仍由同一个和控制

对 $0<\epsilon\le\log 2$，令 $r_\epsilon$ 为使每个 $|\alpha_i-Z_i|\le r c_i$ 均有严格递增有限实现且
$$
                    \max_j|\log(\widehat g_j/g_j)|\le\epsilon
$$
的 $r$ 的上确界。则
$$
                   \boxed{\qquad \frac{\epsilon}{8K}
                         \le r_\epsilon\le\frac{8\epsilon}{K}.\qquad}       \tag{4}
$$

**证明。** 沿误差盒内从中心发出的线段连续还原。只要全部间距比都在 $[1/2,2]$ 内，(2) 的分子按原值在 $[1/2,2]$ 倍内，因为它是间距的非负和。

沿 $|\alpha_i-Z_i|\le r c_i,\ r\le\epsilon/(8K)$，由 $c_i/Z_i\le K$ 有 $\alpha_i/Z_i>1/2$。因此 (2) 的分子、倒间距、倒交比各至多放大两倍。沿线段积分，在首次有间距比达到二或其倒数之前，对数改变至多 $8rK$。先用严格小于式 (4) 左端的 $r$，即可排除首次达到。区间内所有间距都有正下界和有限上界，且交比全正，在任何延拓端点可取极限并由 [2065](2065_a_weighted_hardy_bound_for_the_feasibility_radius_of_cross_ratios.md#main) 的主元递推继续。得到下界。

上界沿 $\alpha_i=Z_i+r c_i$。在允许区间内，因整个盒均可行，必有 $r c_i<Z_i$，故各交比至多放大两倍。另外两项的比值也在因子二内。由 (2) 最后的对数间距沿该射线的导数至少 $K/8$。积分得上界。$\square$

**正向单调。** 上述允许区间内，最大正误差在最后一个间距取得。末点位置的导数则由 (1) 给出。取 $c_i=1$，等间距 $n$ 点有
$$
              K=4(n-3)(n-2),\qquad
  \frac{1}{v_n-v_1}\sum_i\frac{\partial v_n}{\partial Z_i}
                         =\frac{4(n-3)(n-2)}{3}.
$$

<a id="sharp"></a>

## 3　两种半径的差距

记 $S=v_n-v_1,d=\min_j g_j$。绝对误差时由 [2065](2065_a_weighted_hardy_bound_for_the_feasibility_radius_of_cross_ratios.md#equal) 有 $K\le8(S/d)^2$。因相对间距误差控制以 $S$ 归一的点位置误差，(4) 将 [2064 式 (1)](2064_reconstructing_a_chain_from_consecutive_cross_ratios.md#main) 的充分条件改进为
$$
 e\le c(d/S)^2\quad\Longrightarrow\quad
            \max_j |\widehat v_j-v_j|\le C S(S/d)^2 e .             \tag{5}
$$
常数绝对。等间距的导数说明二次幂不能再降。

若取 $g_j=2^{-j}$ 和 $c_i=1$，则 $q_i=2/3,\ Z_i=2/9$，$R_i\asymp g_{i+1}$，$a_i\asymp 1/g_{i+1}$。于是 $L\asymp1$，$K\asymp n$，有限可行半径和保持各间距在二倍内的半径分别为常数量级与 $1/n$ 量级。由 (3) 各项 $R_i a_i\le L$，这个线性比值达到最大可能量级。

第 1、2 节也允许少数交比的误差远大于别处。只需使用它们在 (3) 中各自的权重。

---

<a id="english"></a>

# Suffix projectivities distinguish gap stability from finite feasibility

## 1　Individual derivatives

Use the fixed first three points and $Z_i,g_j,R_i,c_i,a_i,L$ of [2065](2065_a_weighted_hardy_bound_for_the_feasibility_radius_of_cross_ratios.md#english). To vary just $Z_i$, apply one projectivity to the points $j\ge i+1$ fixing $v_{i+1},v_{i+2}$ and multiplying
$$
                       \frac{x-v_{i+2}}{x-v_{i+1}}
$$
by $e^t$. Leave earlier points alone. Previous quadruples are unchanged and subsequent ones undergo a common projectivity. Only $Z_i$ changes, to $e^t Z_i$. Differentiating at zero gives
$$
 \frac{\partial v_j}{\partial Z_i}
   =\begin{cases}
      (v_j-v_{i+1})(v_j-v_{i+2})/(Z_i g_{i+1}),&j\ge i+3,\\
      0,& j\le i+2 ,
    \end{cases}                                                     \tag{1}
$$
$$
 \frac{\partial\log g_j}{\partial Z_i}
   =\begin{cases}
      (v_{j+1}+v_j-v_{i+1}-v_{i+2})/(Z_i g_{i+1}),&j\ge i+2,\\
      0,&j\le i+1 .
    \end{cases}                                                     \tag{2}
$$
For fixed $i$, (2) is nondecreasing in $j$. For linearized perturbations $|\delta Z_i|\le c_i$ the worst first-order log-gap change is precisely the positive change of the last gap,
$$
 K=\sum_{i=1}^{n-3} a_i(v_n+v_{n-1}-v_{i+1}-v_{i+2}),\qquad
              L\le\sum_i R_i a_i\le K\le 2\sum_i R_i a_i.          \tag{3}
$$
Indeed $v_{n-1}\ge v_{i+2}$, and on every prefix $R_i\ge R_j$ for $i\le j$.

## 2　The same sum controls finite errors

For $0<\epsilon\le\log 2$, let $r_\epsilon$ be the supremum of $r$ such that every choice $|\alpha_i-Z_i|\le r c_i$ admits a strictly increasing finite realization with
$$
                    \max_j|\log(\widehat g_j/g_j)|\le\epsilon .
$$
Then
$$
                   \boxed{\qquad \frac{\epsilon}{8K}
                         \le r_\epsilon\le\frac{8\epsilon}{K}.\qquad}       \tag{4}
$$

**Proof.** Reconstruct along a segment from the center of the error box. While all gap ratios are in $[1/2,2]$, the numerator of (2) stays within a factor of two of its original value, since it is a nonnegative sum of gaps.

For $|\alpha_i-Z_i|\le r c_i,\ r\le\epsilon/(8K)$, the bound $c_i/Z_i\le K$ gives $\alpha_i/Z_i>1/2$. Hence the numerator, reciprocal gap and reciprocal cross ratio in (2) each grow by a factor of at most two. Integrating along the segment up to the first factor-of-two change bounds every log change by $8rK$. First take $r$ strictly below the lower endpoint in (4), precluding any such first change. All gaps stay bounded above and away from zero, with positive cross ratios. At any endpoint of continuation take limits and use the pivot recurrence of [2065](2065_a_weighted_hardy_bound_for_the_feasibility_radius_of_cross_ratios.md#english) to extend. This proves the lower bound.

For the upper bound follow $\alpha_i=Z_i+r c_i$. While the whole box is admissible we have $r c_i<Z_i$, so each cross ratio grows by at most a factor of two. The other two factors are also within a factor of two. By (2) the final log gap has derivative at least $K/8$ along this ray. Integration proves the upper bound. $\square$

**Monotonicity.** In the admissible interval the largest positive log error occurs at the last gap. The derivative of the final position is given by (1). For $c_i=1$ and $n$ equally spaced points,
$$
              K=4(n-3)(n-2),\qquad
  \frac{1}{v_n-v_1}\sum_i\frac{\partial v_n}{\partial Z_i}
                         =\frac{4(n-3)(n-2)}{3}.
$$

## 3　Separation of the two radii

Write $S=v_n-v_1,d=\min_j g_j$. For absolute errors [2065](2065_a_weighted_hardy_bound_for_the_feasibility_radius_of_cross_ratios.md#english) gives $K\le8(S/d)^2$. Relative gap errors bound position errors normalized by $S$, so (4) strengthens the sufficient condition in [2064, Eq. (1)](2064_reconstructing_a_chain_from_consecutive_cross_ratios.md#english) to
$$
 e\le c(d/S)^2\quad\Longrightarrow\quad
            \max_j |\widehat v_j-v_j|\le C S(S/d)^2 e .             \tag{5}
$$
The constants are absolute. The equal-gap derivative shows the quadratic power is sharp.

For $g_j=2^{-j}$ and $c_i=1$ we get $q_i=2/3,\ Z_i=2/9$, $R_i\asymp g_{i+1}$ and $a_i\asymp 1/g_{i+1}$. Thus $L\asymp1$ and $K\asymp n$. The radii for finite feasibility and for keeping all gaps within a factor of two have orders one and $1/n$ respectively. By (3), each $R_i a_i\le L$, so the linear separation is optimal in order.

Sections 1 and 2 also allow substantially larger errors on a few cross ratios by using their respective weights in (3).
