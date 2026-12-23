# 990　可见约束只须逐盖付对数矩

2026-12-23 · [联合抽薄](988_one_thinning_for_real_and_pure_contacts_in_a_moving_prism.md#proof) · [四端点](989_pricing_all_four_spatial_heights_by_four_upper_endpoints.md#main) · [English proof](#english)

<a id="main"></a>

## 1　先按名字取最大值

在 988 的两份样本中，设小表由名字 $q$ 索引，每个名字给一组固定名单 $J_{q,l}$，数目为 $m_q$，可以为零。令
$$
  X_q=\max\big(\{p|J_{q,l}|+|J_{q,l}\cap G|:
                    J_{q,l}\cap R=\varnothing\}\cup\{0\}\big).
$$
名单全部由小表资料确定，条件概率均给定这些资料。

**引理 1。** 对 $t\ge0$ 和任意固定 $s>0$，
$$
\begin{aligned}
 \Pr\{X_q>32\log(1+m_q)+t\}&\le e^{-t/32},\\
 \mathbb E(1+X_q)^s &\le C_s(1+\log(1+m_q))^s.                    \tag{1}
\end{aligned}
$$
若 $0<\rho<1$，还有
$$
                \mathbb E \exp(\rho X_q/32)
                      \le C_\rho(1+m_q)^\rho .                     \tag{2}
$$

**证明。** 对各名单用 988 式 (2) 和 Markov 不等式，尾概率取 $1$ 与 $m_q e^{-y/32}$ 的较小者。积分得其余两式。名单间可以高度相关。$\square$

<a id="lift"></a>

## 2　恢复费用也可单独按一档结算

令 $Y(q)$ 为大表上一个取用对象的实际开冲突权，或它全部允许高度中的最大权。假设对每份大表及该对象，至少以概率 $\delta$ 有一个小表名字满足 $Y(q)\le C X_{q'}$，且所取的这种成功对应在一对大小样本间的重数不超过 $d$。使用 989 时，把一只四元组各个上盖的可行极点名单放在一起。任选使大表权最大的盖及其最高权极点。由 987–989，该假设中的 $C$ 可取绝对常数，额外只须保住三张真面。

于是对任意 $s>0$，
$$
 \boxed{\displaystyle
  \mathbb E\sum_{q\ {\rm 大}}(1+Y(q))^s
  \le C_s'\frac d\delta
                 \mathbb E\sum_{q'\ {\rm 小}}
                  (1+\log(1+m_{q'}))^s.}                            \tag{3}
$$
$C_s'$ 可依赖 $C$。同样可将左边换成 $\exp(\rho Y(q)/(32 C))$，右边的逐项价格换成 $(1+m_{q'})^\rho$。证明只须对成功对应求和，再给定小表用引理 1。不对一个名字的许多极点各付一次常数。

当 $d/\delta=O(1)$ 时，三维单形切割只需右边的**三次对数矩**为 $O(N)$。由 987，可在该项内直接取 $m_{q'}=C_1(1+\sum_h b_{R'}(h))$，求和只取该名字的常数个非平凡盖。在 $j$ 档若大表长度期望 $O(N2^{-\eta j})$，且对某个 $\rho>0$，
$$
           \frac{d_j}{\delta_j}
              \mathbb E\sum_{q'\ {\rm 小}}(1+m_{q'})^\rho
                                      =O(N2^{C_0j}),                 \tag{4}
$$
则仍有统一可求和的指数矩。必要时先把 $\rho$ 缩小到小于一，随后照 988 §3。这比对原约束数的一次矩要求弱。若只给 $s$ 次多项式矩的分档界，须另在 (3) 与大表长度间插值，不能把 $s=3$ 直接当作指数矩使用。

<a id="subset"></a>

## 3　同一对资料中只用到很小一部分名字

若每对样本只需对小表中一批实际使用的名字收费，允许这批选择依赖恢复结果。设小表中名字总数期望至多 $K$，所用不同名字数期望至多 $k\le K$。对 $k>0$，
$$
 \mathbb E\sum_{q'\ {\rm 用}}
    [X_{q'}-32\log(1+m_{q'})]_+^s
                   \le C_s k(1+\log(K/k))^s.                        \tag{5}
$$
当 $k=0$ 时取零。确实超过 $t$ 的实际次数期望至多 $\min(k,K e^{-t/32})$，再积分。这里留下的是所用名字各自的 $1+\log(1+m)$，其他名字即使有很大的 $m$ 也不需要把它们的这项加上去。

<a id="english"></a>

## English proof

Group all lists of the small sample by name. For each name take the maximum weight among the lists that miss the restored real set, with zero included. Conditionally on the small data, Note 988 and a union bound give the minimum of $1$ and $m_q e^{-y/32}$ for its tail above $y$. Integrating after the shift $32\log(1+m_q)$ proves (1) and (2), with no independence among the lists.

If each large use has probability at least $\delta$ of being certified by a small maximum up to a constant factor, with multiplicity at most $d$, summation and conditioning yield (3) and its exponential counterpart. For Note 989 group together all vertices of the feasible polytopes of all the lids of a quadruple. One needs only a heaviest lid and a vertex carrying at least a quarter of its feasible maximum, hence only three extra surviving real labels. With bounded recovery cost the cubic logarithmic moment suffices in dimension three. A positive fractional moment also permits polynomial losses in a scale with geometrically decreasing uses, by Hölder.

For an adaptive sublist with expected length at most $k$ among at most $K$ names in expectation, the expected number above the shifted threshold is at most $\min(k,Ke^{-t/32})$. Integrating gives (5). The local shifts of unused names need not be paid.
