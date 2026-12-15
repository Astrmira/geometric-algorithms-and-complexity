module

public import EpsNetsAnalysis.Transversals.Menu.Pointwise
public import EpsNetsAnalysis.Transversals.Menu.Levels

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Multi Real RectDual

variable {N r n k d u v p r₀ r₁ : ℕ} {η a b c : ℝ} {G : Finset ℕ}

theorem small_cut (h : 0 < r) (q : r ≤ N) (p : r ≤ cut N) :
    (N:ℝ) ≤ 36*((N:ℝ)/r * width N r) := by
  have a := h.trans_le q
  have b := width_split Nat.one_pos h q
  rw [Nat.cast_one,div_one] at b
  have z := log_le_sub_one_of_pos (by positivity : 0 < (r:ℝ)/6)
  rw [log_div (by positivity) (by norm_num)] at z
  have c : (r:ℝ) ≤ 3*width N 1 := (Nat.cast_le.mpr p).trans (cut_lt N a)
  have d : (r:ℝ) ≤ 36*width N r := by
    linarith [width_ge h q,log_le_sub_one_of_pos (by norm_num : (0:ℝ)<6)]
  rw [div_mul_eq_mul_div,←mul_div_assoc,le_div_iff₀ (by positivity)]
  linarith [mul_le_mul_of_nonneg_left d (Nat.cast_nonneg (α:=ℝ) N)]

theorem small_score (h : 0 < r) (q : r ≤ N) (p : r ≤ cut N) :
    (N:ℝ) ≤ 2304*(score N r:ℝ) := by
  have u := small_cut h q p
  have z := lower_all h q
  rw [min_le_iff] at z
  rcases z with e|e <;> linarith [Nat.cast_nonneg (α:=ℝ) (score N r)]

theorem peak_ratio (h : 0 < u) (e : u ≤ v) (q : v ≤ N) :
    (score N u:ℝ) ≤ 2129920 *
      (max 1 ((v:ℝ)/(max u (cut N):ℕ)))^2 * score N v := by
  let i := max u (cut N)
  have m : u ≤ i := le_max_left _ _
  have i₀ := h.trans_le m
  have n := (h.trans_le e).trans_le q
  change (score N u:ℝ) ≤ 2129920 * (max 1 ((v:ℝ)/i))^2 * score N v
  rcases le_total i v with l|l
  · have t : (1:ℝ) ≤ v/i := (one_le_div (by positivity)).mpr (Nat.cast_le.mpr l)
    rw [max_eq_right t]
    have z : (score N u:ℝ) ≤ 33280*((N:ℝ)/i * width N i) := by
      rcases le_total (cut N) u with r|r
      · simpa [i,max_eq_left r] using upper_all h (e.trans q)
      have j : i ≤ cut N := max_le r le_rfl
      have j₀ := small_cut i₀ (l.trans q) j
      have j₁ : (score N u:ℝ) ≤ N := Nat.cast_le.mpr (score_le h (e.trans q))
      linarith [Nat.cast_nonneg (α:=ℝ) N]
    have c := wide (h.trans_le e) q ((le_max_right u (cut N)).trans l)
    have v₀ := h.trans_le e
    apply z.trans
    calc
      _ ≤ 33280*((N:ℝ)/i * ((v:ℝ)/i * width N v)) :=
        mul_le_mul_of_nonneg_left (mul_le_mul_of_nonneg_left (width_ratio i₀ l q)
          (by positivity)) (by norm_num)
      _ = 33280*((v:ℝ)/i)^2 * ((N:ℝ)/v * width N v) := by field_simp
      _ ≤ _ := by
        have b := mul_le_mul_of_nonneg_left c (show 0 ≤ 33280*((v:ℝ)/i)^2 by positivity)
        linarith only [b]
  have t : (v:ℝ)/i ≤ 1 := (div_le_one (by positivity)).mpr (by exact_mod_cast l)
  rw [max_eq_left t,one_pow,mul_one]
  by_cases r : v ≤ cut N
  · have j₁ : (score N u:ℝ) ≤ N := Nat.cast_le.mpr (score_le h (e.trans q))
    linarith [small_score (h.trans_le e) q r,Nat.cast_nonneg (α:=ℝ) (score N v)]
  have eq : u = v := by unfold i at l; omega
  rw [eq]
  linarith [Nat.cast_nonneg (α:=ℝ) (score N v)]

theorem upper_budget (h : 0 < u) (e : u ≤ v) (q : v ≤ N)
    (a : 0 < η) (b : η < 1) :
    (budget N u v η:ℝ) ≤ (2+(log 2129920+2)/log (1/η))*length N u v := by
  have part := peak_ratio h e q
  have x : 0 < score N u := positive h (e.trans q)
  have y : 0 < score N v := positive (h.trans_le e) q
  have m := log_le_log (by positivity : 0 < (score N u:ℝ)) part
  let z := (v:ℝ)/(max u (cut N):ℕ)
  have t : 0 < max (1:ℝ) z := zero_lt_one.trans_le (le_max_left _ _)
  have eq : log (max 1 z) = max 0 (log z) := by
    have j := h.trans_le e
    have l := h.trans_le (le_max_left u (cut N))
    have u₀ : 0 < z := by unfold z; positivity
    rcases le_total 1 z with r|r
    · rw [max_eq_right r,max_eq_right (log_nonneg r)]
    rw [max_eq_left r,log_one,max_eq_left (log_nonpos u₀.le r)]
  rw [log_mul (by positivity) (by positivity), log_mul (by norm_num) (by positivity),
    log_pow,eq,Nat.cast_ofNat] at m
  have p := log_price a b
  have j := length_ge N u v
  have l : log (score N u)-log (score N v) ≤ (log 2129920 + 2)*length N u v := by
    have z₀ := mul_le_mul_of_nonneg_left j (log_nonneg (by norm_num : (1:ℝ) ≤ 2129920))
    change log (score N u)-log (score N v) ≤ (log 2129920+2)*(1+max 0 (log z))
    change log (score N u) ≤ log 2129920 + 2*max 0 (log z) + log (score N v) at m
    unfold length at z₀
    dsimp [z]
    dsimp [z] at m
    linarith
  apply (levels h e q a b).trans
  rw [add_mul,div_mul_eq_mul_div]
  exact add_le_add (by linarith) (div_le_div_of_nonneg_right l p.le)

end
end EpsNets3D.Transversals.Menu
