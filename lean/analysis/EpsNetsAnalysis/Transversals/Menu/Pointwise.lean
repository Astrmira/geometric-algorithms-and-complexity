module

public import EpsNetsAnalysis.Transversals.Menu.Threshold

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Multi Real RectDual

variable {N r n k d u v p r₀ r₁ : ℕ} {η a b c : ℝ} {G : Finset ℕ}

theorem width_split (h : 0 < u) (e : u ≤ v) (q : v ≤ N) :
    width N u = width N v + log ((v:ℝ)/u) := by
  have t := h.trans_le e
  have s := t.trans_le q
  unfold width
  rw [log_div (by positivity) (by positivity),log_div (by positivity) (by positivity),
    log_div (by positivity) (by positivity)]
  ring

theorem width_ratio (h : 0 < u) (e : u ≤ v) (q : v ≤ N) :
    width N u ≤ ((v:ℝ)/u)*width N v := by
  rw [width_split h e q]
  have t := h.trans_le e
  have f := log_le_sub_one_of_pos (show (0:ℝ) < v/u by positivity)
  have a : 1 ≤ (v:ℝ)/u := (one_le_div (by positivity)).mpr (by exact_mod_cast e)
  nlinarith [width_ge t q]

theorem band_mass (h : 0 < r) :
    Multi.mass (Icc ((r+1)/2) r) ≤ 2 := by
  let p := (r+1)/2
  have a : 0 < p := by unfold p; omega
  have b : (Icc p r).card ≤ 2*p := by rw [Nat.card_Icc]; unfold p; omega
  calc
    _ ≤ ∑ _i ∈ Icc p r, 1/(p:ℝ) := by
      apply sum_le_sum
      intro i j
      exact one_div_le_one_div_of_le (by positivity) (Nat.cast_le.mpr (mem_Icc.mp j).1)
    _ ≤ 2 := by
      rw [sum_const,nsmul_eq_mul,←mul_div_assoc,mul_one,div_le_iff₀ (by positivity)]
      exact_mod_cast b

/-- 必须累加一整段相邻门槛，才能从合计费用中恢复逐门槛的分母。 -/
theorem upper_all (h : 0 < r) (q : r ≤ N) :
    (score N r : ℝ) ≤ 33280 * ((N:ℝ)/r * width N r) := by
  let : Nonempty (Sample N) := RectDual.admit N
  let p := (r+1)/2
  let I := Icc p r
  have a : 0 < p := by unfold p; omega
  have b : p ≤ r := by unfold p; omega
  have c : r ≤ 2*p := by unfold p; omega
  have w := family a q b
  have t : r ∈ I := mem_Icc.mpr ⟨b,le_rfl⟩
  obtain ⟨P,f⟩ := w.hit t
  have low : (r:ℝ)*(score N r:ℝ) ≤
      2*(∑ i ∈ I, (demand P i:ℝ)) := by
    have m : r ≤ 2*I.card := by unfold I p; rw [Nat.card_Icc]; omega
    have z (i) (j : i ∈ I) : (score N r:ℝ) ≤ demand P i := by
      exact Nat.cast_le.mpr (f.ge.trans (w.dec P i j r t (mem_Icc.mp j).2))
    have l := sum_le_sum z
    rw [sum_const,nsmul_eq_mul] at l
    have u : (r:ℝ) ≤ 2*I.card := by exact_mod_cast m
    linarith [mul_le_mul_of_nonneg_right u (Nat.cast_nonneg (α:=ℝ) (score N r))]
  have g : (2:ℝ)^0 ≤ width N p := by rw [pow_zero]; exact width_ge a (b.trans q)
  have v := localized_cost P a (b.trans q) (G:=I) (fun _ m => (mem_Icc.mp m).1) g
  have z : 8000*((0:ℕ)+1:ℝ)^2+160*Multi.mass I/2^0 ≤ 8320 := by
    norm_num
    linarith [show Multi.mass I ≤ 2 from band_mass h]
  have e : width N p ≤ 2*width N r := by
    have v₀ : (r:ℝ)/p ≤ 2 := (div_le_iff₀ (by positivity)).mpr (by exact_mod_cast c)
    exact (width_ratio a b q).trans
      (mul_le_mul_of_nonneg_right v₀ (zero_le_one.trans (width_ge h q)))
  have t₁ := mul_le_mul (mul_le_mul_of_nonneg_right z (Nat.cast_nonneg (α:=ℝ) N)) e
    (zero_le_one.trans (width_ge a (b.trans q))) (by positivity)
  rw [div_mul_eq_mul_div,←mul_div_assoc,le_div_iff₀ (by positivity)]
  linarith only [low,v.trans t₁]

theorem pointwise (h : 0 < r) (q : r ≤ N) :
    Grid.profile N ((N:ℝ)/r) / 64 ≤ (score N r:ℝ) ∧
      (score N r:ℝ) ≤ 33280*Grid.profile N ((N:ℝ)/r) := by
  constructor
  · rw [div_le_iff₀ (by norm_num),mul_comm]
    exact lower_all h q
  rw [Grid.profile,mul_min_of_nonneg _ _ (by norm_num : (0:ℝ) ≤ 33280)]
  exact le_min ((Nat.cast_le.mpr (score_le h q)).trans
    (by linarith [Nat.cast_nonneg (α:=ℝ) N])) (upper_all h q)

end
end EpsNets3D.Transversals.Menu
