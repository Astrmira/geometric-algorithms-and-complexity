module

public import EpsNetsAnalysis.Transversals.Menu.Rectangles
public import EpsNetsAnalysis.Transversals.RectDual.Rectangle

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Rows Multi Real

variable {N r n k d u v p r₀ r₁ : ℕ} {η a b c : ℝ} {G : Finset ℕ}

def width (N r : ℕ) : ℝ := 1 + log ((N:ℝ)/r)

def height (N r k : ℕ) := ⌈4 * width N r / 2^k⌉₊

theorem width_ge (h : 0 < r) (e : r ≤ N) : 1 ≤ width N r := by
  have t : (1:ℝ) ≤ N/r := (one_le_div (by positivity)).mpr (Nat.cast_le.mpr e)
  exact le_add_of_nonneg_right (log_nonneg t)

theorem width_anti (h : 0 < r) (e : r ≤ n) (u : n ≤ N) : width N n ≤ width N r := by
  have a := h.trans_le e
  have z := a.trans_le u
  exact add_le_add_right (log_le_log (by positivity)
    (div_le_div_of_nonneg_left (Nat.cast_nonneg _) (by positivity) (Nat.cast_le.mpr e))) _

theorem height_pos (k : ℕ) (h : 0 < r) (e : r ≤ N) : 0 < height N r k := by
  have b : 0 < width N r := zero_lt_one.trans_le (width_ge h e)
  exact Nat.ceil_pos.mpr (by positivity)

theorem height_bound (h : 0 < r) (e : r ≤ N) (b : (2:ℝ)^k ≤ width N r) :
    (height N r k:ℝ)*2^k ≤ 5*width N r := by
  have t : 0 < width N r := zero_lt_one.trans_le (width_ge h e)
  have a : (height N r k:ℝ) < 4*width N r / 2^k + 1 :=
    Nat.ceil_lt_add_one (by positivity)
  rw [←sub_lt_iff_lt_add,div_eq_mul_inv] at a
  have u := (lt_div_iff₀ (by positivity : (0:ℝ) < 2^k)).mp
    (show (height N r k:ℝ)-1 < 4*width N r / 2^k by rwa [div_eq_mul_inv])
  linarith

theorem tree_fit (k : ℕ) (h : 0 < r) (e : r ≤ N) :
    2*N/(r/2+1) < (2^(2^k))^(height N r k) := by
  have a := h.trans_le e
  let d := height N r k
  have b : 4*width N r ≤ (d:ℝ)*2^k := (div_le_iff₀ (by positivity)).mp (Nat.le_ceil _)
  have l := width_ge h e
  have z : log (4*((N:ℝ)/r)) < log (((2:ℝ)^(2^k:ℕ))^d) := by
    rw [log_mul (by norm_num) (by positivity),log_four_eq,log_pow,log_pow,
      Nat.cast_pow,Nat.cast_ofNat,←mul_assoc]
    have c := mul_le_mul_of_nonneg_right b (log_pos (by norm_num : (1:ℝ)<2)).le
    unfold width at c l
    nlinarith [log_two_gt_d9,log_two_lt_d9]
  have q := (log_lt_log_iff (by positivity) (by positivity)).mp z
  rw [←mul_div_assoc,div_lt_iff₀ (by positivity)] at q
  have u : 4*N < (2^(2^k))^d * r := by exact_mod_cast q
  apply Nat.div_lt_of_lt_mul
  have v : (2^(2^k))^d * r ≤ (2^(2^k))^d * (2*(r/2+1)) :=
    Nat.mul_le_mul_left _ (by omega)
  change 2*N < (r/2+1) * (2^(2^k))^d
  rw [show (2^(2^k))^d * (2*(r/2+1)) = 2*((r/2+1)*(2^(2^k))^d) by ring] at v
  omega

/-- 分支数保留为参数。门槛集可由观察到的样本任意确定。 -/
theorem localized_cost (P : RectDual.Sample N) (h : 0 < r₀) (e : r₀ ≤ N)
    (g : ∀ r ∈ G, r₀ ≤ r) (b : (2:ℝ)^k ≤ width N r₀) :
    (∑ r ∈ G, (RectDual.demand P r : ℝ)) ≤
      (8000*((k:ℝ)+1)^2 + 160*Multi.mass G/2^k) * (N:ℝ)*width N r₀ := by
  have t := samples (R:=RectDual.test) (fun i => i.property) P (h.trans_le e)
    h g (height_pos k h e) (tree_fit k h e)
  apply t.trans
  have z := height_bound h e b
  have q : 0 ≤ 160*Multi.mass G/(2:ℝ)^k :=
    div_nonneg (mul_nonneg (by norm_num) (mass_nonneg _)) (by positivity)
  let y := (8000*((k:ℝ)+1)^2 + 160*Multi.mass G/2^k) * (N:ℝ)
  apply le_trans _ (mul_le_mul_of_nonneg_left (show (height N r₀ k:ℝ)*2^k/5 ≤ width N r₀ by
    linarith) (show 0 ≤ y by unfold y; positivity))
  apply le_of_eq
  unfold tariff rate y
  field_simp
  ring

end
end EpsNets3D.Transversals.Menu
