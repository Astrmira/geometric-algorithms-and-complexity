# 2434　用恰好越界的七个位置认出六十四次移动，均匀配权已能省过七份二元熵

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2212](2212_sharp_weighted_matchings_for_signed_binary_differences.md) · [2433](2433_several_exits_in_a_multivalued_word.md) · [有限核验](../experiments/handbook_20261223/random_exposure_multiple_exits_and_uniform_word_layers.py)

<a id="main"></a>

<a id="s1"></a>

## 1　可以取均匀权

在 [2433](2433_several_exits_in_a_multivalued_word.md#s1) 的模型中，加上任意 $h$ 个活动位置能确定整份标记的条件。固定 $h\ge2$，可自选固定的 $k\ge h$。令位置数趋于无穷，两种相交概率均趋零，标记均匀，两端也都取各自支持上的均匀权。则 $Z$ 的极限上确界在
$$
             \boxed{\qquad
               c_r h^{-1/2}r^{rh}\ \le\ \sup\limsup Z\
                              \le C_r h^{-1/2}r^{rh}.\qquad}         \tag{1}
$$
常数只看 $0<r<1$。上界也允许任意权，取 [2433 式 (1)](2433_several_exits_in_a_multivalued_word.md#s1) 后令 $q\downarrow0$ 即得。这里先固定 $k,h$ 再令位置数趋于无穷，最后对 $k$ 取上确界。按负对数计，最佳费用为
$$
                   (-r\ln r)h+\tfrac12\ln h+O_r(1).
$$

<a id="s2"></a>

## 2　把记录数和两端词数都写出来

给定 $k\ge h$。取素数 $p>k$，位置集为 $\{1,\ldots,k\}\times\mathbb F_p$，大小 $D=kp$。每个次数小于 $h$ 的一元多项式给一个标记，用它在 $1,\ldots,k$ 的取值各选一个位置。故有 $p^h$ 个标记，知道任意 $h$ 个选中的位置就能插值恢复。对标记均匀抽取，每位出现概率 $1/p$，给定其中一位后同组别位概率为零，其他组中每位概率仍为 $1/p$。这里用到 $h\ge2$。正是所需的两种相交概率估计。有限域只用于列出下标，词按整数加减。

取两个正整数 $z,T$，$h\le z<D$，$T\ge D-z$，$D-z\ge k-h$。原词 $w$ 为非正整数向量，恰好 $z$ 个零，所有项之和为 $-T$。移后词 $b$ 也用非正整数，恰好 $z-h$ 个零，和为 $-T-k$。两端各位可取共同字母表 $[-T-k,0]\cap\mathbb Z$。记两端总词数为 $A,C$，则
$$
           A=\binom Dz\binom{T-1}{D-z-1},\qquad
           C=\binom D{z-h}\binom{T+k-1}{D-z+h-1}.
$$
对每个标记，取其所选位置中恰有 $h$ 个零的原词，使用 $b=w-\mathbf1_e$。于是 $F=w+\mathbf1_e$ 中恰有 $h$ 个一，它们标出活动位置，继而恢复 $e,w$。全体配对的外推码单射。配对数为
$$
             S=p^h\binom kh\binom{D-k}{z-h}\binom{T-1}{D-z-1}.
$$
故两端用均匀权正好有
$$
       Z=\frac S{p^h A^r C^\ell}
        =\frac{\binom kh\binom{D-k}{z-h}}{\binom Dz}
                             \left(\frac AC\right)^\ell .             \tag{2}
$$
允许支持内有孤点。如果删去孤点再按实际词数计算，所得比值只会更高。

<a id="s3"></a>

## 3　为什么出现一半对数

固定 $P,Q>0,\ P+Q<1$，令 $z/D\to P$、$T/D\to(1-P)^2/Q$。将 (2) 中二项式之比按固定阶乘积展开，第一因子趋于 $\binom kh P^h(1-P)^{k-h}$，且
$$
      \frac AC\ \longrightarrow\
         (Q/P)^h\left(1-\frac Q{1-P}\right)^{k-h}.
$$
后式中，零位选择的比贡献 $((1-P)/P)^h$，正整数组合数的比贡献 $(Q/(1-P))^h(1-Q/(1-P))^{k-h}$。所以
$$
    Z\longrightarrow
       \binom kh(P^r Q^\ell)^h
           \big((1-P)^r(1-P-Q)^\ell\big)^{k-h}.                        \tag{3}
$$
现在取 $k>(1+r)h$，令 $P=rh/k,\ Q=h/k$。括号内的第二个单位置因子为 $1-h/k+O_r((h/k)^2)$。固定 $h$ 令 $k\to\infty$，(3) 趋于
$$
                    r^{rh}\frac{h^h e^{-h}}{h!}.
$$
用 Stirling 公式即得 (1) 的下界。$\square$

本例在固定 $k,h$ 时还可令 $\ln A,\ln C=\Theta(D)$。用到的最大整数为 $O(D)$。因此标记数是两端词数的对数的 $h$ 次幂量级。允许的字母随 $D$ 增长，但 [2433](2433_several_exits_in_a_multivalued_word.md#s2) 的上界只读三类。

<a id="s4"></a>

## 4　一个完全确定的有限表

取 $r=1-\beta_G/3$，记 $\mathcal E=-r\ln r-\ell\ln\ell$。在 (2) 中取
$$
       h=7,\qquad k=64,\qquad p=127,\qquad
                   D=8128,\quad z=314,\quad T=68600 .
$$
由整数组合数和有理区间核验，
$$
         4.49268<-\ln Z<4.49269,
                    \qquad 4.54629<7\mathcal E<4.54630 .
$$
固定 $k=64$ 在 (3) 取 $P=7r/64,\ Q=7/64$ 也有 $-\ln(\lim Z)<7\mathcal E$。所以差别在大表极限仍存在。它来自同一位置允许许多负整数，平移一次之后还能留在表中，外推码只凭其中七个越界的数字恢复整组。这里没有改变 [2212](2212_sharp_weighted_matchings_for_signed_binary_differences.md#s1) 的二进结论，也没有由 (1) 推出新的平面下界。
