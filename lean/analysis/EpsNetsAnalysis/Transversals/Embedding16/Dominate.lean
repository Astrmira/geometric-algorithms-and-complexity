module

public import EpsNetsAnalysis.Transversals.Embedding16.Dot

@[expose] public section

namespace EpsNets3D.Transversals.Embedding16
noncomputable section
open scoped Classical
open Finset

open Real Packet Tower Nav

variable {A B U X L I J W V Y Z : Type} {k d n m l : ℕ} {H s t p q ξ : ℝ} {r : Rates ξ}


variable [Fintype V] {x y u v : V → ℝ}

theorem loss {s t : ℝ} (p : 2 ≤ H) (e : m < n) (a : budget H m s)
    (h : t ≤ -(H^n)) : t+s ≤ -1 := by
  linarith only [dominate p e a.neg,h]

theorem no_cross (p : 2 ≤ H) (n : (Fintype.card V:ℝ) ≤ H) (a : small H 1 x)
    (b : small H 1 y) (i : small H 6 u) (j : small H 6 v)
    (e : margin x y ≤ -1) :
    margin (H^20 • x+u) (H^20 • y+v) ≤ -1 := by
  let R := H^20
  have z := power_budget (by linarith : 0 ≤ H) 20
  have eq : margin (R • x+u) (R • y+v) =
      R^2*margin x y +
      (R*(2*(dot x v+dot u y)-(dot x u+dot u x)) + (2*dot u v-dot u u)) := by
    simp only [margin,dot_add_left,dot_add_right,dot_scale_left,dot_scale_right]
    ring
  have l : R^2*margin x y ≤ -(H^40) := by
    apply (mul_le_mul_of_nonneg_left e (sq_nonneg _)).trans_eq
    rw [mul_neg_one]
    simp [R,←pow_mul]
  rw [eq]
  have t := two_budget p
  have g := (t.mul ((a.dot j n).add (i.dot b n) p)).sub ((a.dot i n).add (i.dot a n) p) p
  exact loss p (m:=32) (by decide) ((z.mul g).add ((t.mul (i.dot j n)).sub (i.dot i n) p) p) l

theorem at_scale (p : 2 ≤ H) (n : (Fintype.card V:ℝ) ≤ H)
    (a : small H 46 x) (b : small H 46 y) :
    budget H 95 (margin x y) := ((two_budget p).mul (a.dot b n)).sub (a.dot a n) p

def shortSite (H : ℝ) (x : V → ℝ) := pair x (fun _ : Unit => H^50)
def longSite (H : ℝ) (y : V → ℝ) := pair (H^110 • y) (fun _ : Unit => (0:ℝ))

theorem labels_join (p : 2 ≤ H) (n : (Fintype.card V:ℝ) ≤ H)
    (a : small H 46 x) (b : small H 46 y) :
    1 ≤ margin (shortSite H x) (shortSite H y) := by
  have eq : margin (shortSite H x) (shortSite H y) = H^100+margin x y := by
    rw [margin,shortSite,shortSite,dot_pair_one,dot_pair_one,margin]
    ring
  rw [eq]
  exact dominate p (m:=95) (by decide) (at_scale p n a b)

theorem aimed (p : 2 ≤ H) (n : (Fintype.card V:ℝ) ≤ H)
    (a : small H 46 x) (h : 1 ≤ dot x y) :
    1 ≤ margin (shortSite H x) (longSite H y) := by
  have t : 1 ≤ H := by linarith
  have l := le_mul_of_one_le_right (pow_nonneg (zero_le_one.trans t) 110) h
  have w := pow_le_pow_right₀ t (show 100 ≤ 110 by decide)
  have v := dominate p (n:=110) (m:=93) (by decide) (a.dot a n).neg
  rw [margin,shortSite,longSite,dot_pair_one,dot_pair_one,dot_scale_right,
    show H^50*H^50=H^100 by ring]
  linarith only [l,w,v]

theorem false_aim (p : 2 ≤ H) (h : dot x y ≤ -1) :
    margin (shortSite H x) (longSite H y) ≤ -1 := by
  have a := one_le_pow₀ (n:=110) (by linarith : 1 ≤ H)
  have l := mul_le_mul_of_nonneg_left h (by linarith : 0 ≤ H^110)
  rw [margin,shortSite,longSite,dot_pair_one,dot_pair_one,dot_scale_right]
  linarith only [a,l,dot_self_nonneg x,mul_self_nonneg (H^50)]

theorem distant (p : 2 ≤ H) (h : margin x y ≤ -1) :
    margin (longSite H x) (longSite H y) ≤ -1 := by
  have e : margin (longSite H x) (longSite H y) = (H^110)^2*margin x y := by
    rw [margin,longSite,longSite,dot_pair_one,dot_pair_one,margin]
    simp only [dot_scale_left,dot_scale_right]
    ring
  rw [e]
  apply (mul_le_mul_of_nonneg_left h (sq_nonneg _)).trans
  rw [mul_neg_one,neg_le_neg_iff]
  exact one_le_pow₀ (one_le_pow₀ (by linarith))

end
end EpsNets3D.Transversals.Embedding16
