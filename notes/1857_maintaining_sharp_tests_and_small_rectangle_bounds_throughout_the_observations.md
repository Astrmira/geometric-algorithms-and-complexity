# 1857　在每次观测之前同时恢复有界测试与小矩形不等式

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [三条对数过程](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main) · [改换画法](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#main) · [有限核验](../experiments/handbook_20261223/flag_information_checks.py) · [English proof](#english)

<a id="main"></a>

## 1　用少量附加信息保持后验的两个性质

沿用 [1855](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main) 的图、普通观测与符号。固定 $0<\epsilon<1$，
$$
      L=\log m,\qquad \sigma=(F/L)^{1/10},\qquad
                       \kappa=\epsilon/1000 .
$$
每次普通观测之前以及最后一次之后允许附加二元问题。把附加问题处理完、准备进行下一次普通观测或正常结束的时刻称为检查点，编号为此前已执行的普通步数 $j$。所有回答都公开。初始隐藏旗仍是全图均匀的一面。

**定理。** 有一种提问办法，以 $1-o(1)$ 的概率到达全部检查点并在那里同时满足以下两式。此处 $\lambda$ 是给定当时记录的后验，$\mu,\nu$ 是边缘。
$$
\begin{aligned}
  \int fg\,d\lambda&\le\|f\|_{3/2,\mu}\|g\|_{3/2,\nu}+\sigma
                                         &&(0\le f,g\le1),\\
 \lambda(A,D)&\le4(\mu(A)\nu(D))^{2/3-\sigma}+m^{-\kappa}
                                         &&(\text{任意矩形}).
\end{aligned}                                                       \tag{1}
$$
普通观测可以按 [1856](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#main) 任意选择画法。也可用其他保证存在的 [1855 式 (2)](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main) 的信号。这里安排走满 $J=\lfloor4(1-\epsilon)L/q\rfloor$ 步。所有附加问题关于隐藏旗的条件互信息按时间求和只有 $o(L)$。

记 $s=s_j=m\exp(-jq/4)$。在同一高概率结论中，每个检查点都有以下性质。

* 至少 $1-o(1)$ 的后验质量在满足 $\lambda(p,i)=s^{-4}m^{o(1)}$，$\mu(p),\nu(i)=s^{-3}m^{o(1)}$ 的旗上。这三个等式均表示一致的双向界。还能保留质量 $1-o(1)$ 使所有活跃度数为 $s m^{o(1)}$。
* 存在固定 $c=c(d,\epsilon)>0$，使除去至多 $m^{-c}$ 的后验质量后，
$$
 \lambda(p,i)\le s^{-4}m^{\epsilon/5},\qquad
                  \mu(p),\nu(i)\ge s^{-3}m^{-\epsilon/5}.          \tag{2}
$$
* 从初始均匀分布到第零检查点，以及相邻普通观测之间，每一整段附加问题将任何旗的概率至多放大 $m^{o(1)}$ 倍。普通观测本身另计。

到预定的第 $j$ 个检查点（早停则用最后记录），对于隐藏旗、点、行的三种互信息仍为 $t_j,3t_j/4,3t_j/4$，各有 $o(L)$ 的加性误差。累计平方偏差的期望仍为 $O_d(F)$，只在普通步上计。全部结论允许按历史改变选项。这里的 $o(1)$ 可以对策略一致选取。

<a id="queries"></a>

## 2　两个问题如何计费

对实际抽到的旗记
$$
         Z=\log\mu(p)+\log\nu(i)-\tfrac32\log\lambda(p,i).
$$
在当前记录下，再作一个观测 $W$，$Z$ 的条件期望增量是
$$
                  I(p;W)+I(i;W)-\tfrac32 I((p,i);W).               \tag{3}
$$
每一项均指当前后验下的互信息。给定某个回答，其对数增量的条件均值也等于相应三个相对熵的同一组合。相对熵记为 $D(\cdot\Vert\cdot)$。

**小矩形。** 若 (1) 后式失败，直接问旗是否落入该矩形。令 $a=\lambda(A,D)$，$u=\mu(A),v=\nu(D)$。由 $uv\ge a^2$ 和违反的式子，最终有 $m^{-\kappa}<a<1/4$。二元熵写作 $H_b(a)$。答是时两侧的相对熵分别至少是 $\log(1/u),\log(1/v)$。故 (3) 至少为
$$
   a\log(1/(uv))-\tfrac32 H_b(a)
         \ge c_0\sigma H_b(a).                                     \tag{4}
$$
确实 $\log(1/(uv))>(\log(1/a)+\log4)/(2/3-\sigma)$，且 $H_b(a)\le a(\log(1/a)+1)$。令 $R$ 为此类回答的条件自信息之和，每次加上实际回答概率倒数的对数。它是隐藏旗对数质量在此类观测中的总增长。若 $R\ge L\sigma$ 就停止，因而 $R\le L\sigma+\kappa L$。每次至少增加 $m^{-\kappa}$，问题总数有确定上界。

**有界测试。** 若 (1) 首式失败，取见证，先把两函数的下限提高到 $\sigma/10$。两范数各增加至多 $\sigma/10$，故令 $M=\int fg\,d\lambda$，仍有 $M>\|f\|_{3/2}\|g\|_{3/2}+\sigma/2$。给定旗，以 $\alpha f(p)g(i)$ 的概率回答是，$\alpha=\sigma/32$。记答是后的律为 $\lambda'$。其密度为 $fg/M$。由相对熵的初等变分不等式
$$
 D(\mu'\Vert\mu)\ge \tfrac32\int\log f\,d\mu'
                                     -\log\int f^{3/2}d\mu
$$
及另一侧同式，答是时三个相对熵的组合至少为
$$
           \tfrac32\log\frac{M}{\|f\|_{3/2}\|g\|_{3/2}}
                          \ge\frac{3\sigma}{4M}.
$$
变分式是相对于密度正比于 $f^{3/2}$ 的概率用相对熵非负。答否时旗密度为 $(1-\alpha fg)/(1-\alpha M)$，其相对熵至多密度减一的平方积分，故至多 $2\alpha^2 M$。两回答平均，(3) 至少为 $c_1\sigma^2$。达到 $\lceil L\sigma\rceil$ 个此类问题后也停止。它们引起的旗和边缘对数增量绝对值之和均为 $O((1+L\sigma)\log(2/\sigma))=o(L)$。

按固定次序检查两式，发现失败即提问并重查。这样一次附加提问可能改变下一问题的种类。达到检查点才按历史作普通观测，若有画法不能平衡就停。所有预算均跨越全部时刻累计。

<a id="stop"></a>

## 3　终点控制全部附加问题

在普通步骤保留 [1855 第 2 节](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#proof) 的三个鞅差，在附加步骤给这些和加零。对矩形问题，任一边缘对数增量至多为相应的旗增量。反向界用一个乘积。在只提前公开隐藏点的滤过中，将这些步骤的点边缘质量之比按旧除新连乘，所得为非负超鞅，初值一。确实给定点后回答的概率乘这个比值，就是只给记录时的回答概率，求和时可能遗漏给定点后不可能的回答。行侧同理。故除概率 $2e^{-w}$，两侧这部分累计对数增量始终至少 $-w$。

于是在每个时刻，以已做普通步数确定 $s$，以 $R$ 的当前值计，有
$$
    \log\lambda(p,i)=-4\log s+R+O_d(D_w),\qquad
    \log\mu(p),\log\nu(i)\ge-3\log s-O_d(D_w),                      \tag{5}
$$
其中 $D_w=F+\sqrt{Lw}+w+(1+L\sigma)\log(2/\sigma)$。同时失败概率至多 $O_d(e^{-w})$。点、行的精细式还含 1855 的非负偏差项。取 $w=\sqrt L$，$D_w=o(L)$。即使终止于 $R$ 越界，两个边缘与旗的质量比仍至少为 $m^{\epsilon/2}$，三种对数在 $[-6L,0]$ 内。因此 [1855 第 4 节](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#proof) 末记录的三重分档逐字给出 $\mathbb E Z_{\rm end}\le O_d(F)$。坏事件上只需 $-\log\lambda(p,i)=O_d(L^2)$，由普通步的确定界和本节两类问题的增量界可知。这个分档只作一次，与可能巨大的矩形问题数无关。

设 $N$ 为实际有界测试问题数。每次矩形回答的期望自信息为 $H_b(a)$。由 (3)、(4) 和普通步的条件期望增量，得到
$$
         \sigma\,\mathbb E R+\sigma^2\,\mathbb E N
             +\mathbb E\sum_{\rm 普通}q(a_r(p)+c_r(i))\le C_d F.    \tag{6}
$$
这里普通步是在只给记录后再平均两种边缘的漂移，累计误差 $O_d(1)$。由 $F/L=\sigma^{10}$，达到两个预算中任一个的概率都是 $o(1)$。附加问题关于旗的条件互信息之和至多 $\mathbb E R+(\log2)\mathbb E N=o(L)$。两侧也有同样上界。

## 4　所有检查点与停止的例外

未触及预算时 $R<L\sigma$。在所有已到达的检查点，(5) 和 [1855 第 3 节](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#proof) 的二重分档给出所抽旗的三种典型质量。这里至多 $J+1$ 次分档，取 $w=\sqrt L$。用 [1856 第 3 节](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#main) 的后验鞅论证，典型质量在每个检查点都覆盖 $1-o(1)$ 后验质量。不必把以后会不会触及预算加入当前典型条件。再在 (5) 取 $w=c_2 L$，$c_2>0$ 足够小。直接用有界差的指数估计和初始质量尾界，便使 (2) 在所抽旗上的同时失败概率为 $O_d(m^{-c_2})$。同一后验鞅论证给出 (2) 的质量断言，例如取 $c=c_2/3$。

由 1856 的带质量估计和剥低度法，到达的每个检查点都可以平衡全部画法并作所述修剪，例外概率 $o(1)$。加上 (6) 的预算越界概率，即得走完的断言。每段附加问题的密度放大用 $R$ 和第 2 节的确定界。三种互信息用普通步骤的期望公式、(6) 及附加问题的互信息上界，未走满的期望普通时间损失是 $o(L)$。$\square$

---

<a id="english"></a>

# Restoring bounded tests and small rectangle estimates before each observation

## 1. Extra information

Use the graph, ordinary observations and notation of [Note 1855](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#english). Fix $0<\epsilon<1$ and put
$$
            L=\log m,\qquad \sigma=(F/L)^{1/10},\qquad
                         \kappa=\epsilon/1000 .
$$
Allow extra binary questions before each ordinary step and after the last one. A checkpoint is reached when these questions have finished and the next ordinary step or normal termination is due. Its index $j$ is the number of ordinary steps completed. All answers are public. The initial flag is uniform on the whole graph.

**Theorem.** There is a protocol that with probability $1-o(1)$ reaches all checkpoints with both of the following bounds at every checkpoint. Use the then current posterior $\lambda$ and marginals $\mu,\nu$.
$$
\begin{aligned}
  \int fg\,d\lambda&\le\|f\|_{3/2,\mu}\|g\|_{3/2,\nu}+\sigma
                                          &&(0\le f,g\le1),\\
 \lambda(A,D)&\le4(\mu(A)\nu(D))^{2/3-\sigma}+m^{-\kappa}
                                          &&(\text{all rectangles}).
\end{aligned}                                                       \tag{1}
$$
At ordinary steps one may choose any drawing as in [Note 1856](1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md#english), or any other guaranteed available signals as in (2) of Note 1855. Schedule $J=\lfloor4(1-\epsilon)L/q\rfloor$ ordinary steps. The sum of the conditional mutual informations of the extra answers about the flag, given each preceding record, is $o(L)$.

On the same high probability event, at every checkpoint with $s=s_j=m\exp(-jq/4)$ we have the following.

* Posterior mass $1-o(1)$ lies on flags with $\lambda(p,i)=s^{-4}m^{o(1)}$ and $\mu(p),\nu(i)=s^{-3}m^{o(1)}$, all two-sided estimates. Mass $1-o(1)$ can also be retained with all active degrees $s m^{o(1)}$.
* For a fixed $c=c(d,\epsilon)>0$, outside posterior mass at most $m^{-c}$,
$$
   \lambda(p,i)\le s^{-4}m^{\epsilon/5},\qquad
                   \mu(p),\nu(i)\ge s^{-3}m^{-\epsilon/5}.         \tag{2}
$$
* In any entire run of extra questions, including the one up to checkpoint zero, the probability of any flag grows by a factor at most $m^{o(1)}$. This excludes the ordinary steps themselves.

Through scheduled checkpoint $j$ (or the last record if stopped earlier), the three mutual informations about the flag, point and row are still $t_j,3t_j/4,3t_j/4$ up to $o(L)$. The ordinary steps still have expected cumulative squared deviation $O_d(F)$. The bounds are uniform in history-dependent choices.

## 2. Pricing the two questions

At the sampled flag put
$$
        Z=\log\mu(p)+\log\nu(i)-\tfrac32\log\lambda(p,i).
$$
The expected increment from another observation $W$, given the current record, equals
$$
                  I(p;W)+I(i;W)-\tfrac32 I((p,i);W).               \tag{3}
$$
Conditionally on an answer the expected increment equals the same combination of relative entropies.

**Rectangles.** When the second estimate of (1) fails, ask directly for membership in the rectangle. Write $a=\lambda(A,D)$, $u=\mu(A),v=\nu(D)$. From $uv\ge a^2$ and the violation, $m^{-\kappa}<a<1/4$ eventually. On a positive answer the two marginal relative entropies are at least $\log(1/u),\log(1/v)$. Hence with binary entropy $H_b$, (3) is at least
$$
             a\log(1/(uv))-\tfrac32 H_b(a)
                            \ge c_0\sigma H_b(a).                  \tag{4}
$$
Indeed $\log(1/(uv))>(\log(1/a)+\log4)/(2/3-\sigma)$ and $H_b(a)\le a(\log(1/a)+1)$. Accumulate the conditional surprisal $R$ of these answers, adding the log reciprocal probability of the actual answer. This is the total increase in flag log mass due to these questions. Stop at $R\ge L\sigma$, so $R\le L\sigma+\kappa L$. Every increment is at least $m^{-\kappa}$, giving a deterministic bound on the number of questions.

**Bounded tests.** For a witness to failure of the first inequality of (1), raise both functions to a floor of $\sigma/10$. Each norm increases by at most $\sigma/10$. Thus $M=\int fg\,d\lambda$ still exceeds $\|f\|_{3/2}\|g\|_{3/2}+\sigma/2$. Given the flag, return a positive answer with probability $\alpha f(p)g(i)$, $\alpha=\sigma/32$. The law $\lambda'$ given this answer has density $fg/M$. By
$$
      D(\mu'\Vert\mu)\ge\tfrac32\int\log f\,d\mu'
                                      -\log\int f^{3/2}d\mu
$$
and its dual, the combination of relative entropies on this answer is at least
$$
             \tfrac32\log\frac{M}{\|f\|_{3/2}\|g\|_{3/2}}
                            \ge\frac{3\sigma}{4M}.
$$
The variational inequality follows by nonnegativity of relative entropy with reference density proportional to $f^{3/2}$. The negative answer has flag density $(1-\alpha fg)/(1-\alpha M)$, so its relative entropy is at most the integral of the squared difference from one, at most $2\alpha^2 M$. Averaging, (3) is at least $c_1\sigma^2$. Also stop after $\lceil L\sigma\rceil$ such questions. The sum of absolute changes in each of the three log masses due to them is $O((1+L\sigma)\log(2/\sigma))=o(L)$.

Check both inequalities in a fixed order, asking and restarting on a failure. The next question may thus change type. At a checkpoint perform the ordinary observation based on the record, stopping if any drawing cannot be balanced. Both budgets are cumulative throughout.

## 3. Charging all extra questions at the end

Keep the three martingale differences of Section 2 of Note 1855 on ordinary steps and insert zeros elsewhere. At each rectangle question either marginal log increment is at most the corresponding flag increment. For the lower bound, reveal the hidden point in addition to the record and multiply the ratios of old to new point mass over just these steps. This is a nonnegative supermartingale starting at one. Indeed multiplying the probability of an answer conditional on the point by this ratio gives the probability conditional on the record alone, possibly omitting answers impossible given the point. Similarly for the row. Outside probability $2e^{-w}$, the cumulative changes on the two sides from these questions are therefore always at least $-w$.

At all times, using the number of ordinary steps completed to define $s$, we have
$$
    \log\lambda(p,i)=-4\log s+R+O_d(D_w),\qquad
    \log\mu(p),\log\nu(i)\ge-3\log s-O_d(D_w),                      \tag{5}
$$
where $D_w=F+\sqrt{Lw}+w+(1+L\sigma)\log(2/\sigma)$, with joint failure probability $O_d(e^{-w})$. The finer marginal formulas retain the nonnegative deviations in Note 1855. Take $w=\sqrt L$, so $D_w=o(L)$. Even if the run stops by overshooting the budget for $R$, each marginal to flag ratio is at least $m^{\epsilon/2}$ and the three logarithms belong to $[-6L,0]$ on this event. Grouping the three log masses at the terminal record exactly as in Section 4 of Note 1855 gives $\mathbb E Z_{\rm end}\le O_d(F)$. The exceptional event only needs $-\log\lambda(p,i)=O_d(L^2)$, from the deterministic ordinary increment bound and Section 2. This grouping is done once regardless of the possibly large number of rectangle questions.

Let $N$ be the number of bounded test questions. Each rectangle answer has expected conditional surprisal $H_b(a)$. Equations (3), (4) and the ordinary drift formula give
$$
       \sigma\,\mathbb E R+\sigma^2\,\mathbb E N
          +\mathbb E\sum_{\rm ordinary}q(a_r(p)+c_r(i))\le C_d F.   \tag{6}
$$
Here the two ordinary marginal drifts are averaged given just the public record. The accumulated error is $O_d(1)$. Since $F/L=\sigma^{10}$, hitting either budget has probability $o(1)$. Extra answers have total conditional information about the flag at most $\mathbb E R+(\log2)\mathbb E N=o(L)$, and the same bound holds on either side.

## 4. All checkpoints

Until a budget is hit we have $R<L\sigma$. At all reached checkpoints (5) and the two-marginal grouping of Section 3 of Note 1855 give the typical masses at the sampled flag. There are at most $J+1$ such groupings. Use $w=\sqrt L$. The posterior martingale of Section 3 of Note 1856 gives typical mass $1-o(1)$ at each checkpoint. Whether a future budget is hit need not be included in the present typicality condition. Next take $w=c_2L$ in (5) with a sufficiently small fixed $c_2>0$. The bounded difference bound and initial mass tails directly give simultaneous failure probability $O_d(m^{-c_2})$ for (2) at the sampled flag. The same posterior argument gives the claim, for example with $c=c_2/3$.

The strip bound and low degree removal in Note 1856 now give balancing of all drawings and the claimed pruning at every reached checkpoint except with probability $o(1)$. Combine with (6) to get completion. The density growth in each extra run follows from the bound on $R$ and Section 2. For the mutual information statements use the ordinary drift formula, (6), and the information bound for the extra questions. The expected ordinary time lost to stopping is $o(L)$. $\square$
