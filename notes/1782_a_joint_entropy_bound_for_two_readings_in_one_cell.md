# 1782　同一小格中的两个读数共用一次熵估计

2026-12-27 UTC · 手册第 2 问 · [调整核](1753_a_displacement_inequality_for_four_couplings_and_two_center_adjustments.md#main) · [射影应用](1784_a_dimension_exponent_of_3242_over_15921_for_projective_integer_images.md#main) · [核验](../experiments/handbook_20261223/two_readings_and_a_second_terminal_coupling.py) · [English proof](#english)

<a id="main"></a>

设 $A,Y,T,U$ 是取值于交换群的有限支撑变量。全文的熵可同时条件于任一公共变量。记
$$
 B=A+Y,\quad C=B+Y,\quad W=Y+T,\quad W'=Y+U,
 \qquad (a,d,u,v,J)=(H(A),H(Y),H(B),H(C),H(A,Y)).
$$
假设给定 $A,Y$ 及另一个调整量后，$T,U$ 的条件熵各至少为 $p$。设
$$
 H(T),H(U)\le p+\chi,\qquad H(W),H(W')\le\kappa,\qquad
 H(B\mid W),H(B\mid W')\le b,\quad H(C\mid W)\le c .
$$

**定理。** 写 $n=\kappa-p$，则
$$
        \boxed{2a+3(J-d)\le 3b+2c+4\chi+8n+2(\kappa-d).}           \tag{1}
$$
在 [1753](1753_a_displacement_inequality_for_four_couplings_and_two_center_adjustments.md#main) 的格中，$b,c$ 可直接取给定起点和新移位后的两项读数熵。证明让两个调整量的差先后出现在两个联合熵里，保留到最后一起消去。

## 证明

以下反复使用同一个次模不等式。若两组资料各自确定 $D$，合起来确定 $F$，则 $H(D)+H(F)\le H(\text{第一组})+H(\text{第二组})$。置
$$
 \begin{gathered}
 D=U-T,\quad E=B+U,\quad R=C+U,\quad V=B+D,\quad Z=C+D,\\
 (e,r,\nu,z)=(H(E),H(R),H(V),H(Z)),\qquad
 F=H(A,Y,T,U)\ge J+2p,\\
 X=H(A+U,Y),\quad L=H(A+U,Y,D),\quad S=H(R,D),\quad h=p+\chi .
 \end{gathered}
$$
由 $E=A+W'$ 及 $(C,U),(B,W')$ 都确定 $R$，
$$
                   e\ge a+p-\kappa,\qquad
                   r+J+p\le v+h+b+\kappa.                         \tag{2}
$$
首式先给出 $W'$，再用 $H(W'\mid A)\ge p$。

**下界。** $(E,D)$ 和 $(W,W')$ 共用 $D$，一起确定 $A,W,W'$。$(B,U)$ 和 $(V,T)$ 共用 $E$。故
$$
 \begin{aligned}
 H(E,D)&\ge a+2p+H(D)-2\kappa,\\
 H(B,T,U)&\le u+2h+\nu-e .
 \end{aligned}
$$
首式用了 $H(W,W'\mid A,Y)\ge2p$。$(A+U,Y,D)$ 和 $(B,T,U)$ 共用 $(E,D)$，一起恢复四个原变量。因此
$$
       L+\nu\ge F+a+2p+H(D)-2\kappa-u-2h+e .                       \tag{3}
$$

**上界。** $(C,T,U)$ 和 $(B,W,W')$ 共用 $(R,D)$。$(R,T)$ 和 $(C,D)$ 共用 $Z$。两次相加得
$$
 \begin{aligned}
 F+S&\le H(C,T,U)+b+2\kappa,\\
 z+H(C,T,U)&\le r+h+v+H(D),\\
 z+S&\le r+h+v+H(D)+b+2\kappa-F .
 \end{aligned}
$$
再用 $(R,D),(A+U,Y)$ 共用 $R$ 得 $r+L\le S+X$。最后 $(Z,Y)$ 和 $(R,W)$ 共用 $V$，合起来确定 $(A+U,Y,T)$，后者熵至少 $X+p$。于是
$$
      \nu+X+p\le z+d+r+\kappa,\qquad
      L+\nu+p\le r+h+v+H(D)+b+3\kappa-F+d .                       \tag{4}
$$
比较 (3)、(4)，消去 $H(D)$，再代入 (2) 及 $F\ge J+2p$，得到
$$
                   2a+3J+9p\le u+2v+2b+4h+7\kappa+d .
$$
由 $I(B;W), I(C;W)\le n$ 有 $u\le b+n,\ v\le c+n$，整理即得 (1)。$\square$

---

<a id="english"></a>

# A joint entropy bound for two readings in one cell

Let $A,Y,T,U$ have finite support in an abelian group. All entropies may be conditional on a common variable. Put
$$
 B=A+Y,\quad C=B+Y,\quad W=Y+T,\quad W'=Y+U,\qquad
 (a,d,u,v,J)=(H(A),H(Y),H(B),H(C),H(A,Y)).
$$
Assume that each of $T,U$ has entropy at least $p$ given $A,Y$ and the other adjustment. Suppose
$$
 H(T),H(U)\le p+\chi,\quad H(W),H(W')\le\kappa,\quad
 H(B\mid W),H(B\mid W')\le b,\quad H(C\mid W)\le c .
$$
**Theorem.** For $n=\kappa-p$,
$$
        \boxed{2a+3(J-d)\le 3b+2c+4\chi+8n+2(\kappa-d).}
$$

**Proof.** Write
$$
 \begin{gathered}
 D=U-T,\quad E=B+U,\quad R=C+U,\quad V=B+D,\quad Z=C+D,\\
 (e,r,\nu,z)=(H(E),H(R),H(V),H(Z)),\qquad
 F=H(A,Y,T,U)\ge J+2p,\\
 X=H(A+U,Y),\quad L=H(A+U,Y,D),\quad S=H(R,D),\quad h=p+\chi .
 \end{gathered}
$$
Whenever two lists each determine a variable, the entropy of that variable plus the joint entropy of the lists is at most the sum of their entropies. First $E=A+W'$ with $H(W'\mid A)\ge p$. The lists $(C,U),(B,W')$ each determine $R$ and together recover $(A,Y,U)$. Hence
$$
                   e\ge a+p-\kappa,\qquad r+J+p\le v+h+b+\kappa .
$$
The lists $(E,D),(W,W')$ share $D$ and recover $A,W,W'$. Also $(B,U),(V,T)$ share $E$. This gives
$$
 H(E,D)\ge a+2p+H(D)-2\kappa,\qquad H(B,T,U)\le u+2h+\nu-e .
$$
Now $(A+U,Y,D),(B,T,U)$ share $(E,D)$ and recover all four original variables. Thus
$$
              L+\nu\ge F+a+2p+H(D)-2\kappa-u-2h+e .
$$

For the other direction, $(C,T,U),(B,W,W')$ share $(R,D)$, while $(R,T),(C,D)$ share $Z$. It follows that
$$
 F+S\le H(C,T,U)+b+2\kappa,\qquad z+H(C,T,U)\le r+h+v+H(D).
$$
Since $(R,D),(A+U,Y)$ share $R$, we have $r+L\le S+X$. Moreover $(Z,Y),(R,W)$ share $V$ and recover $(A+U,Y,T)$ of entropy at least $X+p$. Consequently
$$
 \nu+X+p\le z+d+r+\kappa,\qquad
 L+\nu+p\le r+h+v+H(D)+b+3\kappa-F+d .
$$
Comparing the bounds on $L+\nu$ cancels $H(D)$. Substitution of the initial bounds on $e,r,F$ gives
$$
                  2a+3J+9p\le u+2v+2b+4h+7\kappa+d .
$$
Use $u\le b+n,\ v\le c+n$ from $I(B;W),I(C;W)\le n$. $\square$
