module

public import EpsNetsAnalysis.Transversals.LocalBall.Geometry

@[expose] public section

namespace EpsNets3D.Transversals.LocalBall
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n : ℕ} {x y t u a b g : ℝ}

open Lines.Lattice

def dy (e : ℕ) : ℝ := 1 / 2^e

theorem dy_pos (e : ℕ) : 0 < dy e := by unfold dy;positivity

theorem dy_anti (v : n ≤ m) : dy m ≤ dy n :=
  one_div_le_one_div_of_le (by positivity) (pow_le_pow_right₀ (by norm_num) v)

theorem dy_pow (n m : ℕ) : dy n ^ m = dy (n*m) := by
  simp [dy,pow_mul]

def radius (k : ℕ) := dy (128*k)

theorem tiny (h : 0 < k) : Tiny (radius k) :=
  ⟨dy_pos _,(dy_anti (by omega : 10 ≤ 128*k)).trans (by norm_num [dy])⟩

theorem budget (h : 0 < k) : Budget (cap k (32*k)) (radius k) := by
  have g : 1 ≤ cap k (32*k) := (gap_pos _ _).trans_le (gap_le _ _)
  refine ⟨by exact_mod_cast g,(tiny h).pos,?_⟩
  have v : (cap k (32*k) : ℝ) ≤ 2^(32*k+5*k+4) := by exact_mod_cast cap_bound h (32*k)
  have a := pow_le_pow_left₀ (by positivity) v 2
  rw [radius,dy,←mul_div_assoc,div_mul_eq_mul_div,div_le_iff₀ (by positivity)]
  calc
    _ ≤ 4*(2^(32*k+5*k+4) : ℝ)^2 := by linarith
    _ = 2^(2+(32*k+5*k+4)*2) := by rw [pow_add (2:ℝ) 2,pow_mul (2:ℝ) _ 2]; norm_num
    _ ≤ _ := by rw [one_mul]; exact pow_le_pow_right₀ (by norm_num) (by omega)

abbrev Kid (k : ℕ) := Child k (32*k)
abbrev Test (k : ℕ) := Query k (32*k)

theorem lift (h : 0 < k) (T : Finset (Site k)) :
    ∃ (F : Kid k → Space) (G : Test k → Space),
      (∀ i, dist (F i) 0 ≤ radius k) ∧ (∀ j,dist (G j) pole ≤ radius k) ∧
      ∀ i j, Margin (hit T j i) (radius k ^ 50) (F i) (G j) := by
  choose a c w aa cc ww eq using (fun j : Test k => integral_strip T j)
  let b := budget h
  have xx (i : Kid k) : |(X i : ℝ)| ≤ cap k (32*k) := by
    rw [abs_of_nonneg (by positivity)]
    exact_mod_cast X_le i
  have yy (i : Kid k) : |(Y T i : ℝ)| ≤ cap k (32*k) := by
    rw [abs_of_nonneg (by positivity)]
    exact_mod_cast (Y_lt T i).le.trans (gap_le _ _)
  have ha (j : Test k) : |(a j : ℝ)| ≤ cap k (32*k) := by
    have l : |a j| ≤ (cap k (32*k) : ℤ) := by
      rw [←Int.natCast_natAbs]
      exact_mod_cast aa j
    exact_mod_cast l
  have hc (j : Test k) : |(c j : ℝ)| ≤ cap k (32*k) := by
    rw [abs_of_nonneg (by positivity)]
    exact_mod_cast cc j
  have hw (j : Test k) : |(w j : ℝ)| ≤ cap k (32*k) := by
    rw [abs_of_nonneg (by positivity)]
    exact_mod_cast ww j
  refine ⟨fun i => site _ (b.point _ _ (xx i) (yy i)),
    fun j => center _ (b.query _ _ _ (ha j) (hc j) (hw j)),
    fun _ => close_site _ (tiny h), fun _ => close_center _ (tiny h),?_⟩
  intro i j
  rw [eq j i]
  exact strict _ _ (tiny h) (b.correct _ _ _ _ _ (xx i) (yy i) (ha j) (hc j) (hw j))

end
end EpsNets3D.Transversals.LocalBall
