# 733　按观察后的同类次序配对，可以支付任意递减的随机价格

2026-12-19 · [English proof](#english) · [顶点预测](607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#main) · [有序表](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#proof) · [三角形](731_arbitrary_weights_per_endpoint_pair_in_a_convex_polygon.md#main)

<a id="main"></a>

## 1　从平面条件转到同类间隔

有 $n$ 行固定二元表，给定一个全序，行族的 VC 维至多 $d$。每个坐标独立以固定概率 $0<\theta<1$ 观察，记 $R$ 为观察集。对每一对行 $a<b$，预先给一个随观察集**不增**的非负量 $Y_{ab}(R)$，满足
$$
                   \mathbb E e^{c_0Y_{ab}}\le C_0 .              \tag{1}
$$
允许各量使用全部坐标，同一个量可同时出现很多次。

按行在 $R$ 上的值分成类，每类沿用原来的次序。事后可以在各类内选任意多对端点，要求每个位置被所选同类闭区间覆盖至多 $h$ 次。这里只在自己的类中算覆盖。不同类在原次序中可以任意交错。

**定理 1。** 有常数 $c,C>0$ 只依赖于 $\theta,d,h,c_0,C_0$，使
$$
         \boxed{\displaystyle
            \mathbb E\sup_{\mathcal P}
                     \sum_{(a,b)\in\mathcal P}e^{cY_{ab}(R)}
                            \le C n .}                           \tag{2}
$$
可以把 (1) 换成每对一个固定的次概率权表 $\pi_{ab}(q)$，对所有 $q$ 各有满足 (1) 的递减价格 $Y_{abq}$，并在 (2) 中用 $\sum_q\pi_{ab}(q)e^{cY_{abq}}$。另增与二元表无关的独立观察坐标也可以。$h$ 固定即可，各类不需同样大。

<a id="cost"></a>

## 2　同类的代价和同类内部的名次

令 $D_{ab}$ 为两行不同的全部坐标。两行同类当且仅当 $D_{ab}\cap R=\varnothing$。对任何选择 $\mathcal P$，每行至多作 $h$ 次端点。故 607 给出某个 $c_1>0$ 使
$$
       \mathbb E\sup_{\mathcal P}
                  \sum_{(a,b)\in\mathcal P}e^{c_1|D_{ab}|}
                          \le C n .                              \tag{3}
$$
只须在一张固定表上用端点价格，按 $h$ 倍相加。

记 $A_{ab,k}$ 为两行同类，且在本类中从 $a$ 到 $b$ 的向右步数至多 $k$。**给定 $D_{ab}$ 全不观察后**，$A_{ab,k}$ 随其余观察位的增加而增加。因为两端不能分开，再观察只会把别的行从这个类中剔除。

在独立二元乘积空间中，递增事件与递减非负量的乘积期望至多各自期望的乘积。可对坐标数归纳。固定最后一位后用归纳，余下两个条件均值对最后一位单调方向相反，协方差为两增量之积乘该位方差，非正。固定 $D_{ab}$ 全不观察后仍是这样的乘积空间。

取阈值 $t\ge1$。设 $K=-\log(1-\theta)>0$，给定两行同类时，由 (1) 及该条件本身的概率，
$$
     \Pr(Y_{ab}\ge t\mid D_{ab}\cap R=\varnothing)
                            \le C_0 e^{-c_0t+K|D_{ab}|}.
$$
因而 $|D_{ab}|\le c_0t/(2K)$ 的每一对都有
$$
 \Pr(A_{ab,k},\,Y_{ab}\ge t)
                 \le C_0 e^{-c_0t/2}\Pr(A_{ab,k}).               \tag{4}
$$
带 $q$ 的量逐项同样成立。这里不要求选取这对端点的规则单调。

<a id="sum"></a>

## 3　先截短名次，再对所有可能的配对求和

对每份观察结果，所有满足 $A_{ab,k}$ 的候选对总数至多 $nk$。在任何容许选择中，同类步数大于 $k$ 的对数至多 $hn/k$，因为闭区间在各类内覆盖重数有界。取 $k=\lceil e^{c_0t/4}\rceil$。在所选对中计价格至少 $t$ 的项，可按如下三份相加。

* 同类步数大于 $k$，至多 $hn/k$。
* $|D_{ab}|>c_0t/(2K)$，按 (3) 计，期望至多 $Cn e^{-c_1c_0t/(2K)}$。
* 两量都小，把 (4) 对**全部**候选对求和，期望至多 $C_0nk e^{-c_0t/2}$。

有次概率权时，前两项用每对总权至多一，末项先按该对的固定权相加即可。三项的估计对上确界同时成立。逐整数阈值加权求和即得 (2)。$\square$

尤其可取 $Y$ 为另一条固定有序名单里遇到首个观察标签前的失败数，或若干这样次数与 $|J|{\bf1}_{J\cap R=\varnothing}$ 之和。预先选定的有界个名单可以大量重合。这里不需要先证明每次损失的标签各不相同。若在形成观察类以后才按结果任意挑选一张新名单，(4) 一般没有保证。

<a id="english"></a>

## English proof

Order the $n$ rows of a fixed binary table of VC dimension at most $d$. Observe coordinates independently at rate $0<\theta<1$ and call the set of observed coordinates $R$. For each pair $a<b$ prescribe any nonnegative price decreasing under the addition of observations, with $\mathbb E e^{c_0Y_{ab}}\le C_0$. These prices can share all their randomness.

Classify rows by equality on $R$. In each class retain the induced order. After observation choose arbitrary pairs within classes, subject to multiplicity at most $h$ for their closed intervals in their own class.

**Theorem.** For fixed parameters,
$$
             \mathbb E\sup_{\mathcal P}
                  \sum_{(a,b)\in\mathcal P}e^{cY_{ab}}\le Cn.
$$
The same holds with $\sum_q\pi_{ab}(q)e^{cY_{abq}}$ for any fixed subprobability per pair and the same individual price assumptions. Extra independent observed coordinates are allowed.

Let $D_{ab}$ be the disagreement set. Each endpoint is used at most $h$ times. By 607 the expected supremum of the sum of $e^{c_1|D_{ab}|}$ over selected pairs is $O(n)$ for some $c_1>0$. Let $A_{ab,k}$ mean that the pair is in one class and at most $k$ steps apart in that class. Conditional on $D_{ab}$ being unobserved, this event increases as observations are added. The two endpoints remain together and intervening rows can only leave their class.

An increasing event and a nonnegative decreasing function have nonpositive covariance under a product distribution. Condition on the last bit and use induction. The remaining covariance of the two conditional means equals the product of their opposite-signed increments times the bit variance. The same product argument works after fixing the bits in $D_{ab}$.

Put $K=-\log(1-\theta)$. Conditional on agreement the probability of $Y_{ab}\ge t$ is at most $C_0\exp(-c_0t+K|D_{ab}|)$ by dividing the unconditional bound by the agreement probability. For $|D_{ab}|\le c_0t/(2K)$ the opposite monotonicities therefore yield
$$
        \Pr(A_{ab,k},Y_{ab}\ge t)
              \le C_0e^{-c_0t/2}\Pr(A_{ab,k}).
$$
This argument also applies to every fixed auxiliary index $q$.

Take $k=\lceil e^{c_0t/4}\rceil$. Every admissible selection has at most $hn/k$ intervals longer than $k$ class steps. For disagreement sets larger than $c_0t/(2K)$ the expected supremum of the count is at most $Cn\exp(-c_1c_0t/(2K))$ by the endpoint bound. For the remaining pairs sum the last probability inequality over all candidates. There are at most $nk$ pairs satisfying the rank condition in any outcome. This costs at most $C_0nk e^{-c_0t/2}$ in expectation. Fixed weights use the unit mass bound per pair. Summing the three exponential tails proves the result for sufficiently small $c$. $\square$
