# 2215　用一个中间读数控制交叠，只须给定一份尾部后标签仍然分散

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1812](1812_a_weighted_intersection_count_for_dependent_translation_labels.md) · [2103](2103_weighted_tail_witnesses_for_overlapping_shift_labels.md) · [有限核验](../experiments/handbook_20261223/sparse_marker_copies_overlap_and_three_slot_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把原来要猜两次的标签留到最后

考虑 [2103](2103_weighted_tail_witnesses_for_overlapping_shift_labels.md#s1) 的任意交换群、有限支撑分布，给定旁信息 $P$ 后写
$$
 U=x_I+y_T,\qquad B=W-U,\qquad F=W+U .
$$
允许平移表依赖 $P$。当前标签 $I$、其余标签 $T$ 任意相关，不要求表项互异。取 $0<r<1,\ \ell=1-r,\ \mathcal E=-r\ln r-\ell\ln\ell$。令
$$
 \begin{aligned}
 Q&=rI(I;W\mid P)+\ell I(I;B\mid P),\\
 D&=rI(I,T;W\mid P)+\ell I(I,T;B\mid P),\\
 d&=H(W,I,T\mid F,P),\\
 V&=B+x_I=W-y_T,\qquad \kappa=I(I;V\mid P).
 \end{aligned}
$$
用 $I(\,\cdot\,;\,\cdot\,)$ 表示互信息，单独的 $I$ 是标签。$V$ 没有任何位置数限制。

**引理。** 给 $L\ge1,\ 0<\delta\le1$，记
$$
 z=\Pr\{\Pr(I\mid T,P)>e^{-7L}\},\qquad
 \epsilon=z+4e^{-L}+\frac{C_r(1+D+\kappa+d)}{L}.
$$
内层概率在实际取到的标签上求值。则
$$
       Q\ge\mathcal E-2\delta-e^{-L}
                         -(1+\ln(1/\delta))\epsilon .                \tag{1}
$$

交叠量只用给定**一份**尾部后的最大概率。代价是多了 $\kappa$。下一篇用同一组标签下独立重抽的 $V$ 消化这一项。特别适用于一份尾部仍留下很多可能、两份尾部合在一起却可唯一确定标签的情形。

<a id="s2"></a>

## 2　保留两种见证

先固定 $P$，令 $q(i,t)$ 为标签联合律，$q_i,q(t)$ 为其边缘，$\nu$ 为整条边的律。零质量处略去。保留满足以下条件的边 $(w,i,t)$，称为合格边。
$$
 \begin{gathered}
 q(i\mid t)\le e^{-7L},\qquad
 \nu(w,i,t\mid F)\ge e^{-L},\\
 \nu(i,t\mid W)\le e^L q(i,t),\qquad
 \nu(i\mid B)\ge e^{-L}q_i,\qquad
 \nu(i\mid V)\le e^L q_i .
 \end{gathered}                                                       \tag{2}
$$
若 $R$ 是实际概率对参考概率的对数似然比，实际律下有 $\mathbb E e^{-R}\le1$，故负尾 $\Pr(R<-L)\le e^{-L}$，正部均值至多 $\mathbb ER+1$。分别用于 (2)，再对 $P$ 平均，去掉的质量至多 $z+e^{-L}+C_r(1+D+\kappa+d)/L$。

在 $w$ 处取名单 $A_w$，收入那些满足
$$
          \sum_{t:\,(w,i,t)\text{ 合格}} q(t\mid i)\ge e^{-2L}
$$
的 $i$。在 $b$ 处取名单 $C_b$，只要有任意一条合格边以该标签到达 $b$ 即收入。在 $w$ 处，标签未入选的合格边总条件质量至多 $\sum_i e^L q_i e^{-2L}=e^{-L}$。因此两端名单漏掉自身标签的概率分别至多 $\epsilon$。记 $p_w=q(A_w),p_b=q(C_b)$。

<a id="s3"></a>

## 3　固定平移后的中间读数

在计算交叠的中心边 $(w,c)$ 上，用 $c$ 表示整份标签，平移为 $U_c$，$b=w-U_c$。只要求中心边有 $\nu(c\mid b)\le e^Lq(c)$。不满足者平均质量至多 $(1+D/\ell)/L$，可包含在 $\epsilon$ 中。

对每个 $i\in A_w\cap C_b$，令
$$
                        v=b+x_i.
$$
这是 $b$ 处见证边的中间读数，完全不需要保留它的尾部。由 (2) 及 $(B,I)$ 与 $(V,I)$ 等价，
$$
        \nu_B(b) q_i\le e^L\nu_{B,I}(b,i)
                =e^L\nu_{V,I}(v,i)\le e^{2L}\nu_V(v)q_i .           \tag{3}
$$
于是中心边质量乘 $q_i$ 至多为 $e^{3L}q(c)\nu_V(v)q_i$。

现在固定 $(c,v)$。若给出 $i$，则 $w=v+U_c-x_i$ 唯一。对 $w$ 处的任一见证尾部 $t$，其外推码恰为
$$
                 w+x_i+y_t=v+U_c+y_t .                              \tag{4}
$$
所以固定 $t$ 后，所有候选 $i$ 共享**同一个外推码**。由 (2)，至多有 $e^L$ 个合格的 $(w,i,t)$。再用 $A_w$ 的入选条件，固定 $(c,v)$ 后合计候选质量至多
$$
           \sum_i q_i{\bf1}_{\text{候选}}
            \le e^{2L}\sum_t q(t)\, e^L e^{-7L}=e^{-4L}.
$$
与 (3) 相乘，对 $(c,v)$ 求和，得到
$$
               \mathbb E(p_W+p_B)\le1+e^{-L}+\epsilon .              \tag{5}
$$

最后在 $w$ 处以 $q_i({\bf1}_{i\in A_w}+\delta)/(p_w+\delta)$ 为参考律，对 $b$ 同样处理。相对熵非负及 Jensen 不等式给
$$
 I(I;W\mid P)\ge-\ln(\mathbb E p_W+\delta)-\epsilon\ln(1/\delta)
$$
及另一端对应式。对 $a,b'>0$ 用 $a^r(b')^\ell\le e^{-\mathcal E}(a+b')$，再用 (5) 即得 (1)。$\square$

<a id="s4"></a>

## 4　从删坐标后的投影给出 $z$

若在每个条件下 $I$ 都有一份随 $(T,P)$ 选取的参考律 $\pi$，记
$$
       \Delta=\mathbb E_{T,P}D_{\rm KL}
                           (\nu_{I\mid T,P}\Vert\pi_{T,P}).
$$
若 $\max_i\pi_{T,P}(i)\le e^{-8L}$，则 $z\le(\Delta+1)/L$。实际还可以允许参考律在极少数组上高度集中。若有某个完整参考分布 $\mu$，使
$$
          \mathbb E_{\mu_{T,P}}\max_i\mu(i\mid T,P)\le e^{-9L},
$$
则在 $\mu$ 下，存在 $\mu(i\mid T,P)>e^{-8L}$ 的组的总概率至多 $e^{-L}$。在实际律下，该事件概率至多 $(D_{\rm KL}(\nu_{T,P}\Vert\mu_{T,P})+\ln2)/L$，对余下的组用上一条估计，遂得
$$
 z\le [D_{\rm KL}(\nu_{I,T,P}\Vert\mu_{I,T,P})+1+\ln2]/L .
$$
下一篇还会在输入旁信息中增加随机读数。届时只需控制新增读数对当前标签的条件互信息。
