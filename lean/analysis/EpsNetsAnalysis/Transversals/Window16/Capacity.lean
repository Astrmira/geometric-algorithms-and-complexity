module

public import EpsNetsAnalysis.Transversals.Window16.Setup
public import EpsNetsAnalysis.Transversals.Polar16.Dense

@[expose] public section

namespace EpsNets3D.Transversals.Window16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Filter Topology

variable {d D N k n r m h s j C T : ℕ} {w a x y z ξ δ γ A : ℝ}


open Polar16

namespace ReadyDim
variable (g : ReadyDim ξ r D)
include g

theorem rpos : 0 < r := by linarith [g.two]
theorem dim : 6 ≤ D := (large_room g.two g.tall).2.2.1
theorem rle : 4*r ≤ D := (large_room g.two g.tall).2.1
theorem posD : 0 < D := by linarith [g.dim]
theorem realD : (6:ℝ) ≤ D := by exact_mod_cast g.dim
theorem realR : (2:ℝ) ≤ r := by exact_mod_cast g.two
theorem width : 10 ≤ ξ*D := by
  have t : (10:ℝ)*r ≤ D := by
    have a := Nat.le_self_pow (by decide : 3 ≠ 0) r
    exact_mod_cast (show 10*r ≤ D by linarith [g.tall])
  linarith only [mul_le_mul_of_nonneg_left t g.pos.le,g.wide]

theorem card_bound : 2*components r D ≤ D := by
  rw [←extent_eq]
  exact used g.two g.tall

theorem components_pos : 0 < components r D := by
  unfold components blocks tiles
  have t := g.two
  have u := g.rpos
  have x : 0 < r-1 := by omega
  positivity

theorem tight : ξ*(cutoff r*D) ≤ (D:ℝ) := by
  have v := (cutoff_small g.two).2
  have l := mul_le_mul_of_nonneg_left v g.pos.le
  have p := mul_le_mul_of_nonneg_right (by linarith [g.tiny] : ξ*cutoff r ≤ 1)
    (Nat.cast_nonneg (α:=ℝ) D)
  rwa [mul_assoc,one_mul] at p

theorem allow : 10*log D ≤ ξ*(cutoff r*D) := by
  exact le_trans (mul_le_mul_of_nonneg_right (by linarith [g.realR] : (10:ℝ) ≤ 2000*r+10)
    (log_natCast_nonneg D)) g.poly

theorem weight : log ((D:ℝ)+1) + (↑(4*r*2:ℕ):ℝ)*log (2*(D:ℝ)^150+1) +
    6*log D ≤ ξ*(cutoff r*D) := by
  have v := g.realD
  have x : (D:ℝ)+1 ≤ (D:ℝ)^2 := by nlinarith
  have z : 2*(D:ℝ)^150+1 ≤ (D:ℝ)^151 := by
    have q := one_le_pow₀ (by linarith : (1:ℝ) ≤ D) (n:=150)
    rw [pow_succ]
    nlinarith only [q,mul_le_mul_of_nonneg_left v (by linarith : (0:ℝ) ≤ (D:ℝ)^150)]
  have e := log_le_log (by positivity) x
  have b := log_le_log (by positivity) z
  rw [log_pow] at e b
  push_cast at e b ⊢
  refine le_trans ?_ g.poly
  linarith only [e,mul_le_mul_of_nonneg_left b (Nat.cast_nonneg (α:=ℝ) r),
    log_natCast_nonneg D,mul_nonneg (Nat.cast_nonneg (α:=ℝ) r) (log_natCast_nonneg D)]

theorem cost : log r + (extent r D:ℝ)*log (1+8*(r:ℝ)) ≤ ξ*log (kappa D) := by
  have l := (cutoff_small g.two).1
  have t := (large_room g.two g.tall).2.2.2
  have m : (r:ℝ)*extent r D ≤ 2*D := by exact_mod_cast t
  have a := log_le_log (show (0:ℝ) < r by linarith [g.realR])
    (show (r:ℝ) ≤ D by exact_mod_cast (show r ≤ D by linarith [g.rle]))
  have b := mul_le_mul_of_nonneg_left (mul_le_mul_of_nonneg_right l
    (Nat.cast_nonneg (α:=ℝ) D)) g.pos.le
  have f := mul_le_mul_of_nonneg_left g.loss (Nat.cast_nonneg (α:=ℝ) (extent r D))
  have j := mul_le_mul_of_nonneg_left m (mul_nonneg g.pos.le growth_pos.le)
  have z := mul_le_mul_of_nonneg_left (exponential g.dim) g.pos.le
  linarith only [a,b,g.allow,log_natCast_nonneg D,f,j,z]

theorem short_length : 2*(cutoff r*D) ≤ (pairs r D:ℝ)*growth := by
  have p := g.rpos
  have e : (D:ℝ) ≤ 16*r*pairs r D := by exact_mod_cast enough_pairs g.two g.tall
  unfold cutoff
  field_simp
  linarith only [mul_le_mul_of_nonneg_left e growth_pos.le,e]

end ReadyDim

end
end EpsNets3D.Transversals.Window16
