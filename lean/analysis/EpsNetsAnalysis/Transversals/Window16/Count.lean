module

public import EpsNetsAnalysis.Transversals.Window16.Allocate

@[expose] public section

namespace EpsNets3D.Transversals.Window16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Filter Topology

variable {d D N k n r m h s j C T : ℕ} {w a x y z ξ δ γ A : ℝ}

open Polar16 Packet Fusion16 Tower Embedding16

variable {R : Rates ξ} {u : ℕ}


theorem Stock.jp (t : Stock ξ D h j a) : 0 < j := t.bought.trans_le t.pooled

theorem Stock.jr (t : Stock ξ D h j a) : (1:ℝ) ≤ j := by exact_mod_cast t.jp

theorem scale_room (c : 100 ≤ ξ*a) (p : 6 ≤ (D:ℝ))
    (v : a ≤ D*log 3) {b : ℕ} (u : 2*b ≤ D)
    (s : log (n:ℝ) ≤ (1-2*ξ)*a) :
    (D:ℝ)+(b+2)*log n+D*log 3 < D/2*a := by
  have e : (b:ℝ) ≤ D/2 := by
    have y : 2*(b:ℝ) ≤ D := by exact_mod_cast u
    linarith
  have f := log_natCast_nonneg n
  have l := mul_le_mul_of_nonneg_left s (show 0 ≤ (D:ℝ)/2+2 by positivity)
  have x := mul_le_mul_of_nonneg_right (log_le_sub_one_of_pos (by norm_num : (0:ℝ) < 3))
    (Nat.cast_nonneg (α:=ℝ) D)
  linarith only [c,p,v,l,x,mul_le_mul_of_nonneg_right c (Nat.cast_nonneg (α:=ℝ) D),
    mul_le_mul_of_nonneg_right e f]

def costLimit (R : Rates ξ) (r D k j : ℕ) : ℝ :=
  4*j*seats R D k*(volume R k:ℝ)^(components r D+1)*3^D

namespace Run
variable (l : Run R r D N k a w) (t : Stock ξ D h j a)
include l t

theorem place_limit : costLimit R r D k j < N := by
  have w := l.toReadyDim
  have v := l.seats_pos
  have z := t.jp
  have b := volume_pos R k
  unfold costLimit
  apply (log_lt_log_iff (by positivity) l.npos).mp
  rw [log_mul (by positivity) (by positivity),log_mul (by positivity) (by positivity),
    log_mul (by positivity) (by positivity),log_mul (by positivity) (by positivity),
    log_pow,log_pow,Nat.cast_add,Nat.cast_one]
  have g : log 4 ≤ log D := log_le_log (by norm_num) (by linarith [w.realD])
  have r := scale_room l.long w.realD (l.angles.trans (exponential_cap w.posD))
    w.card_bound l.last
  linarith only [l.size,r,t.limited,g,l.seats_log,log_natCast_nonneg D]

theorem j_limit : j ≤ N := by
  apply Nat.cast_le (α:=ℝ) |>.mp
  apply (log_le_log_iff (Nat.cast_pos.mpr t.jp) l.npos).mp
  linarith only [t.limited,l.size,log_natCast_nonneg D,
    mul_le_mul_of_nonneg_left l.enough l.dpos.le,l.dpos]

theorem cost_upper : count R k (components r D) j (h*seats R D k) ≤
    2*j*seats R D k*(volume R k)^(components r D+1) := by
  let b := components r D
  let n := volume R k
  have y : b ≤ D := by unfold b;linarith [l.toReadyDim.card_bound]
  have m : b*j*(n*k) ≤ j*seats R D k := by
    rw [mul_comm b j,mul_assoc,seats]
    exact Nat.mul_le_mul_left _ (Nat.mul_le_mul_right _ y)
  have p : 1 ≤ n^(b+1) := Nat.one_le_pow _ _ (volume_pos R k)
  have z := Nat.mul_le_mul_right (n^(b+1)) (Nat.mul_le_mul_right (seats R D k) t.pooled)
  have x := Nat.mul_le_mul_left (j*seats R D k) p
  change b*j*(n*k)+h*seats R D k*n^(b+1) ≤ 2*j*seats R D k*n^(b+1)
  linarith only [m,x,z]

theorem count_room {M : ℕ} (m : M ≤ count R k (components r D) j (h*seats R D k))
    (q : u ≤ D) : M*(kappa u+1) < (N:ℝ) := by
  have x := Nat.cast_le (α:=ℝ) |>.mpr (m.trans (l.cost_upper t))
  push_cast at x
  have g : kappa u + 1 ≤ 2*3^(D:ℕ) := by
    have w := (volume_kappa u).trans (pow_le_pow_right₀ (by norm_num) q)
    linarith [one_le_pow₀ (by norm_num : (1:ℝ) ≤ 3) (n:=D)]
  refine lt_of_le_of_lt ?_ (l.place_limit t)
  have b : 0 ≤ kappa u := Nat.cast_nonneg _
  exact (mul_le_mul x g (by linarith) (by positivity)).trans_eq (by unfold costLimit;ring)
end Run


end
end EpsNets3D.Transversals.Window16
