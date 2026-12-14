module

public import EpsNetsAnalysis.Transversals.TimeGrid.Steep

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}

variable {A Y Z : Finset I} {f : I → ℕ} {R : I → ℕ → ℕ → ℝ}
  {w h z e : ℝ} {x y : I}


def width (n B : ℕ) (M : ℝ) := ((n*B:ℕ):ℝ)/M

def exceptional (n B a : ℕ) (M K δ z : ℝ) (F : ℕ → ℕ → ℝ) :=
  |slow M F a a-z| ≤ 33*width n B M ∨
  ¬Stable n B a M K δ F ∧ |slow M F a a-z| ≤ 33*M*((n*B:ℕ):ℝ)

theorem Step.allow (c : Step n B M K W δ) :
    4*loss n B M K δ + 6*W ≤ 32*width n B M := by
  have m : 0 < M := by linarith [c.cap]
  have a := loss_pos m.le c.base c.tol n B
  have q : M ≤ M^2 := by nlinarith [c.cap]
  have r : 0 ≤ 4*loss n B M K δ + 6*W := by linarith [c.slack,c.base]
  rw [width,←mul_div_assoc,le_div_iff₀ m]
  exact (mul_le_mul_of_nonneg_left q r).trans c.precision

theorem Step.match_all (c : Step n B M K W δ) (q : Surface F K) (p : a ≤ t) (r : t ≤ a+n*B)
    (y : |slow M F t t-z| ≤ 3*W) :
    |slow M F a a-z| ≤ 33*M*((n*B:ℕ):ℝ) := by
  have m : 0 < M := by linarith [c.cap]
  have u : (t:ℝ)-a ≤ ((n*B:ℕ):ℝ) := by
    rw [sub_le_iff_le_add',←Nat.cast_add];exact_mod_cast r
  have l : width n B M ≤ M*((n*B:ℕ):ℝ) := by
    rw [width,div_le_iff₀ m,mul_right_comm,←sq]
    exact le_mul_of_one_le_left (Nat.cast_nonneg _) (one_le_pow₀ c.cap)
  have d := q.damped m.le c.base
  have f := d.slope a p
  have g := d.up p t
  have h := (q.slide m.le p a).2
  have j := d.down t p
  have e := mul_le_mul_of_nonneg_left u m.le
  have o := mul_le_mul_of_nonneg_right c.cap
    (show 0 ≤ (t:ℝ)-a from sub_nonneg.mpr (Nat.cast_le.mpr p))
  rw [abs_le] at y ⊢
  have b := loss_pos m.le c.base c.tol n B
  constructor <;> linarith only [y,c.allow,c.base,c.slack,b,f,g,h,j,e,o,l]

theorem Step.match_flat (c : Step n B M K W δ) (q : Surface F K) (p : a ≤ t) (r : t ≤ a+n*B)
    (y : |slow M F t t-z| ≤ 3*W) (d : Stable n B a M K δ F) (v : ¬ Steep n B a M K F) :
    |slow M F a a-z| ≤ 33*width n B M := by
  have m : 0 ≤ M := by linarith [c.cap]
  have i : Increment (first M K F) K M := (q.costs c.cap c.base).1
  have j : Increment (second M K F) K M := (q.costs c.cap c.base).2
  have x := abs_le.mp (d.1.approx i c.len c.fan m c.base c.tol (le_refl a) p r)
  have e := abs_le.mp (d.2.approx j c.len c.fan m c.base c.tol (le_refl a) p r)
  have u : (t:ℝ)-a ≤ ((n*B:ℕ):ℝ) := by
    rw [sub_le_iff_le_add',←Nat.cast_add];exact_mod_cast r
  have s := mul_le_mul (le_of_not_gt v) u
    (sub_nonneg.mpr (Nat.cast_le.mpr p)) (by positivity)
  rw [←abs_of_nonneg (sub_nonneg.mpr (Nat.cast_le.mpr p : (a:ℝ) ≤ t))] at s
  rw [←abs_mul,one_div,inv_mul_eq_div] at s
  have b := balance K (slow M F) a t
  change slow M F a a-slow M F t t = first M K F a t-second M K F a t at b
  have k := c.allow
  unfold width at k ⊢
  rw [abs_le] at y s ⊢
  constructor <;> linarith only [k,y,x,e,s,b,c.base,c.slack]

end
end EpsNets3D.Transversals.TimeGrid
