# 2437　记录可以偏爱少数标记，仍能按每层的参考最大概率计费

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2213](2213_conditional_bit_readings_in_adaptive_marker_layers.md) · [2436](2436_an_entropy_threshold_for_exit_lists.md) · [有限核验](../experiments/handbook_20261223/random_exposure_multiple_exits_and_uniform_word_layers.py)

<a id="main"></a>

<a id="s1"></a>

## 1　从部分匹配回到互信息

给标记 $J$ 参考分布 $\mu$，写 $x=-\ln\max_j\mu(j)$。给 $(J,W,B)$ 实际联合分布 $\nu$，允许 $\nu_J$ 不同于 $\mu$。沿用 [2436](2436_an_entropy_threshold_for_exit_lists.md#s1) 的整数词、每次至多 $k$ 个活动位置和 $B=W-\mathbf1_{e(J)}$。要求 $W+\mathbf1_{e(J)}$ 的越界位置集合在实际支持上确定 $J$。位置集和字母表可随分支选择，应用时 $k$ 固定。

用 $\nu$ 算信息量。给定 $0<r<1,\ \ell=1-r$ 和 $a>0$，置
$$
 \begin{aligned}
    b&=1+\min(H(W),H(B)),\qquad
    D=r I(J;W)+\ell I(J;B),\\
    Q&=D+aD_{\rm KL}(\nu_J\Vert\mu).
 \end{aligned}
$$
$b$ 中也可以只用两端三类词的熵。设 $A_{k,h}$ 如 [2436](2436_an_entropy_threshold_for_exit_lists.md#s1)。存在只看 $k,r,a$ 的 $c,C>0$，使得
$$
 \begin{aligned}
     Q&\ge c\min(1,x),\\
     Q&\ge-\ln A_{k,h}-C\exp(-c(x-(h-1)\ln b))
                                                   &&(1\le h\le k),\\
     Q&\ge c(x-k\ln b)-C .                                           \tag{1}
 \end{aligned}
$$

<a id="s2"></a>

## 2　先对代价很低的一批标记重新使用同一个估计

相对熵无穷时结论自动成立。记两端实际边缘为 $\pi,\rho$。每个 $j$ 在实际支持上给出部分匹配 $N_j$，置
$$
                  z_j=\sum_{(w,u)\in N_j}\pi(w)^r\rho(u)^\ell\le1 .
$$
没有实际记录的标记取零。固定 $J=j$ 后对配对的条件分布与按被加数归一的分布取相对熵，得到
$$
       D\ge\sum_j \nu_J(j)(-\ln z_j),\qquad
       Q\ge -a\ln\sum_j\mu(j) z_j^{1/a}.                              \tag{2}
$$
第一步用每端给定标记后都能确定配对，第二步将 $\mu(j)z_j^{1/a}$ 归一再用相对熵非负。

固定 $1\le h\le k+1$，令 $L=e^x/b^{h-1}$。只讨论 $L\ge2$。对任何 $\mu$ 质量至少 $L^{-1/2}$ 的子集，按条件参考分布应用 [2436](2436_an_entropy_threshold_for_exit_lists.md#s1)，两端权 $\pi,\rho$ **保持原样**。最大单项质量至多 $e^{-x}L^{1/2}$，故该子集的 $z_j$ 平均值至多
$$
                        A_{k,h}+C' L^{-\eta/2}.
$$
于是超过这个数的标记的 $\mu$ 质量至多 $L^{-1/2}$。对 $h\le k$，因 $A_{k,h}>0$，代入 (2) 给 (1) 第二行。$h=k+1$ 时主项为零，(2) 的对数内至多 $C''L^{-\eta'}$，其中 $\eta'>0$，给出第三行。$L<2$ 时增大 $C$ 即可。

<a id="s3"></a>

## 3　很小的步骤也有代价

对两个不同的正概率标记 $j,j'$，记两端的条件分布分别为 $\pi_j,\rho_j$ 和 $\pi_{j'},\rho_{j'}$，其全变差距离依次记为 $u,v$。把边缘投影到各位的三类词，以下只用投影后的距离。令 $A=e(j)\setminus e(j')$，$A'=e(j')\setminus e(j)$。在 $j$ 下，移后词在 $A$ 没有任何第一类位置。在 $j'$ 下，$A$ 上两端一致。因此
$$
 \Pr_{\pi_{j'}}(A\text{ 出现第一类})\le v,\quad
 \Pr_{\pi_j}(A\text{ 出现第一类})\le u+v,\quad
 \Pr_{\pi_j}(A'\text{ 出现第一类})\le v .
$$
第三条交换两个标记。原词在两个条件分布的类别支持交集内，必在 $A\cup A'$ 出现第一类。否则活动位置上的第一类集合相同，即越界名单相同，不能区分标记。该交集的 $\pi_j$ 概率至少为 $1-u$，所以 $u+v\ge1/2$。

令 $d_j=rD_{\rm KL}(\pi_j\Vert\pi)+\ell D_{\rm KL}(\rho_j\Vert\rho)$。由全变差三角不等式及 [2431 第 3 节](2431_random_exposure_for_local_independence.md#s3)，$d_j+d_{j'}\ge c_0>0$，其中 $c_0$ 只依赖 $r$。独立取两次标记得
$$
                  D\ge(c_0/2)(1-\max_j\nu_J(j)).
$$
取实际概率最大的标记，把其余参考权乘 $e^{-c_0/(2a)}$ 再归一。相对熵非负给出
$$
   Q\ge -a\ln\left(e^{-x}+(1-e^{-x})e^{-c_0/(2a)}\right)
                            \ge c\min(1,x).
$$
这补齐 (1)。$\square$
