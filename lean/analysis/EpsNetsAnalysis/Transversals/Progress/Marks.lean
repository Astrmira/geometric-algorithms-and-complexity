module

public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section
namespace EpsNets3D.Transversals.DistinctDistances

-- 用单个附加坐标给无序点对编码，点号按升序排列。
def mark (N i : ℕ) := 2*N^2*i+i^2

theorem ordered {N i j : ℕ} (ij : i < j) : mark N i < mark N j :=
  Nat.add_lt_add_of_le_of_lt (Nat.mul_le_mul_left _ ij.le)
    (Nat.pow_lt_pow_left ij (by decide))

theorem unique {N i j k l : ℕ} (u : i < j) (v : k < l) (jN : j < N) (lN : l < N)
    (same : mark N j - mark N i = mark N l - mark N k) :
    i = k ∧ j = l := by
  have a : j^2 < N^2 := Nat.pow_lt_pow_left jN (by decide)
  have b : l^2 < N^2 := Nat.pow_lt_pow_left lN (by decide)
  have eq : mark N j + mark N k = mark N l + mark N i := by
    have := ordered (N:=N) u
    have := ordered (N:=N) v
    omega
  unfold mark at eq
  have dist : j + k = l + i := by
    rcases lt_trichotomy (j+k) (l+i) with lt|e|gt
    · have q := Nat.mul_le_mul_left (2*N^2) (show j+k+1 ≤ l+i by omega)
      have c := Nat.pow_lt_pow_left v (show 2 ≠ 0 by decide)
      exfalso
      linarith [Nat.zero_le (i^2),Nat.zero_le (k^2)]
    · exact e
    · have q := Nat.mul_le_mul_left (2*N^2) (show l+i+1 ≤ j+k by omega)
      have c := Nat.pow_lt_pow_left u (show 2 ≠ 0 by decide)
      exfalso
      linarith [Nat.zero_le (i^2),Nat.zero_le (k^2)]
  have sq : j^2+k^2 = l^2+i^2 := by
    linarith [congrArg (fun d => 2*N^2*d) dist]
  have sm : i+j = k+l := by
    have fact : (j-i)*(i+j) = (j-i)*(k+l) := by
      have uu : (j-i)+i = j := by omega
      have vv : (j-i)+k = l := by omega
      nlinarith [congrArg (fun d => d*(i+j)) uu,congrArg (fun d => d*(k+l)) vv]
    exact Nat.eq_of_mul_eq_mul_left (Nat.sub_pos_of_lt u) fact
  omega

def lifted (N M i j d : ℕ) := M^2*d+(mark N j-mark N i)^2

-- 整数平方距离的主项相差至少一，严格比较在附加坐标下保持。
theorem preserve {N M i j k l d e : ℕ} (h : mark N j < M) (lt : d < e) :
    lifted N M i j d < lifted N M k l e := by
  have q := Nat.pow_lt_pow_left (show mark N j-mark N i < M by omega)
    (show 2 ≠ 0 by decide)
  have p := Nat.mul_le_mul_left (M^2) (show d+1 ≤ e by omega)
  unfold lifted
  linarith [Nat.zero_le ((mark N l - mark N k)^2)]

theorem split {N M i j k l d e : ℕ} (u : i < j) (v : k < l)
    (jN : j < N) (lN : l < N) (m : mark N N < M)
    (eq : lifted N M i j d = lifted N M k l e) :
    i = k ∧ j = l := by
  rcases lt_trichotomy d e with lt|rfl|gt
  · exact False.elim ((preserve (k:=k) (l:=l) (i:=i) ((ordered jN).trans m) lt).ne eq)
  · unfold lifted at eq
    exact unique u v jN lN (Nat.pow_left_injective (by decide : 2 ≠ 0) (Nat.add_left_cancel eq))
  · exact False.elim ((preserve (k:=i) (l:=j) (i:=k) ((ordered lN).trans m) gt).ne eq.symm)

-- R 个根，无解时每个根额外支付一条边。消掉公共的链费用时不需要知道核心的最优值。
theorem amplified {R m k K yes no : ℕ} (many : 2*m^2 < R)
    (budget : K = R*k+2*(R-1)+m^2)
    (upper : yes ≤ K) (lower : R*(k+1)+2*(R-1) ≤ no) :
    2*K+R < 2*no ∧ (2*(k+3)+1)*yes < 2*(k+3)*no := by
  have gap : 2*K+R < 2*no := by linarith
  have base : K < R*(k+3) := by
    have h : R-1 ≤ R := Nat.sub_le _ _
    linarith
  refine ⟨gap,?_⟩
  linarith [Nat.mul_le_mul_right (2*(k+3)+1) upper,Nat.mul_le_mul_right (k+3) gap.le]

end EpsNets3D.Transversals.DistinctDistances
