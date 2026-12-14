module

public import EpsNetsAnalysis.Transversals.Multi.Window

@[expose] public section

namespace EpsNets3D.Transversals.Multi
noncomputable section
open scoped Classical
open Finset

open Real
variable {Ω : Type} [Nonempty Ω] {N k r n : ℕ} {η q : ℝ} {I G : Finset ℕ} {A : Finset Ω} {f : Ω → ℕ → ℕ}

open Filter Topology
variable {a b C δ : ℝ}


/-- 在整个区间复用一个样本的总成本，加上逐门槛下界，同时限制样本数与成功门槛的调和质量。 -/
structure Separation (N : ℕ) (a b δ C W : ℝ) (f : Ω → ℕ → ℕ) : Prop where
  reg : Regular a b N
  family : Family N (window a b N) f
  point : ∀ r ∈ window a b N, δ*N*log N*(1/(r:ℝ)) ≤ peak f r
  sum : ∀ x, (∑ r ∈ Icc 1 N,(f x r:ℝ)) ≤ C*N*log N^2/W

variable {W : ℝ}

theorem Regular.pos_mass (h : Regular a b N) : 0 < mass (window a b N) := by
  have z := sub_pos.mpr h.gap
  have v : 0 < log N := by linarith [h.large]
  exact lt_of_lt_of_le (by positivity) h.size

omit [Nonempty Ω] in
theorem Separation.cost (h : Separation N a b δ C W f) (x : Ω) :
    (∑ r ∈ window a b N,(f x r:ℝ)) ≤ C*N*log N^2/W := by
  exact (sum_le_sum_of_subset_of_nonneg h.reg.sub (by intros;positivity)).trans (h.sum x)

def factor (a b δ C η : ℝ) := η*δ*(b-a)/(2*C)

theorem factor_pos (g : a < b) (d : 0 < δ) (u : 0 < C) (l : 0 < η) :
    0 < factor a b δ C η := by
  have y : 0 < b-a := sub_pos.mpr g
  unfold factor
  positivity

theorem Separation.cover (h : Separation N a b δ C W f) (d : 0 < δ) (u : 0 < C) (w : 0 < W)
    (l : 0 < η) (g : G ⊆ window a b N) (m : Succeeds f η A G) :
    mass G / mass (window a b N) ≤ A.card/(factor a b δ C η*W) := by
  have n := h.reg.pos
  have z := sub_pos.mpr h.reg.gap
  have v : 0 < log N := by linarith [h.reg.large]
  have j := h.family.success_weight l g m h.point h.cost
  rw [←Finset.mul_sum,←mass] at j
  have b₀ := factor_pos h.reg.gap d u l
  apply (div_le_div_of_nonneg_left (show 0 ≤ mass G from sum_nonneg fun _ _ => by positivity)
    (by positivity) h.reg.size).trans
  apply (div_le_div_of_nonneg_right ((le_div_iff₀' (by positivity : 0 < δ*N*log N)).mpr j)
    (by positivity : 0 ≤ (b-a)/2*log N)).trans_eq
  unfold factor
  field_simp

theorem Separation.number (h : Separation N a b δ C W f) (d : 0 < δ) (u : 0 < C) (w : 0 < W)
    (l : 0 < η) (e : η < 1) :
    factor a b δ C η * W ≤ (needed (window a b N) f η:ℝ) ∧
      needed (window a b N) f η ≤ 1+⌊log N/log (1/η)⌋₊ := by
  obtain ⟨⟨A,s,m⟩,p⟩ := h.family.minimum l e
  have t := h.cover d u w l (Subset.refl _) s
  rw [div_self h.reg.pos_mass.ne',m,one_le_div (mul_pos (factor_pos h.reg.gap d u l) w)] at t
  exact ⟨t,p⟩

theorem level_bound (l : 0 < η) (e : η < 1) (b : 1 ≤ log N) :
    ((1+level η N:ℕ):ℝ) ≤ (1+1/log (1/η))*log N := by
  have r := Nat.floor_le (div_nonneg (show 0 ≤ log N by linarith) (log_price l e).le)
  unfold level
  push_cast
  rw [add_mul,one_mul,div_mul_eq_mul_div,one_mul]
  exact add_le_add b r

end
end EpsNets3D.Transversals.Multi
