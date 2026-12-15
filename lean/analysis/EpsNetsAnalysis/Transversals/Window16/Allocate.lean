module

public import EpsNetsAnalysis.Transversals.Window16.Seats

@[expose] public section

namespace EpsNets3D.Transversals.Window16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Filter Topology

variable {d D N k n r m h s j C T : ℕ} {w a x y z ξ δ γ A : ℝ}

open Polar16 Packet Fusion16 Tower Embedding16

variable {R : Rates ξ} {u : ℕ}

namespace Run
variable (l : Run R r D N k a w)
include l


theorem light_enough (h : a ≤ cutoff r*D) :
    (seats R D k:ℝ) ≤ (32/25:ℝ)^pairs r D := by
  apply (log_le_log_iff (Nat.cast_pos.mpr l.seats_pos) (by positivity)).mp
  rw [log_pow]
  change _ ≤ _ * growth
  have t : 0 ≤ cutoff r*D := l.apos.le.trans h
  linarith only [l.seats_log,l.last,l.long,h,l.toReadyDim.short_length,l.toReadyDim.allow,
    mul_le_mul_of_nonneg_right l.tiny t,log_natCast_nonneg D,t]

theorem reserve (h : cutoff r*D ≤ a) :
    log (parts r D * (seats R D k:ℝ)) ≤ (1-ξ)*a := by
  have q : (0:ℝ) < parts r D := Nat.cast_pos.mpr l.parts_pos
  have e := log_le_log q (Nat.cast_le.mpr (show parts r D ≤ pool r D from Nat.le_add_right ..))
  rw [log_mul q.ne' (Nat.cast_pos.mpr l.seats_pos).ne']
  linarith only [l.pool_log,e,l.seats_log,l.last,mul_le_mul_of_nonneg_left h l.pos.le,log_natCast_nonneg D]

theorem directions (h : cutoff r*D ≤ a) :
    r*((1+8*r)^extent r D * (parts r D * seats R D k)) ≤ kiss (Space D) := by
  have g := l.toReadyDim
  have p : (0:ℝ) < r := Nat.cast_pos.mpr g.rpos
  have y : (0:ℝ) < parts r D := Nat.cast_pos.mpr l.parts_pos
  have z : (0:ℝ) < seats R D k := Nat.cast_pos.mpr l.seats_pos
  have t : 0 < kappa D := l.dpos.trans_le (axes D)
  apply Nat.cast_le (α:=ℝ) |>.mp
  change _ ≤ kappa D
  push_cast
  apply (log_le_log_iff (by positivity) t).mp
  rw [log_mul p.ne' (by positivity),log_mul (pow_pos (by positivity : (0:ℝ) < 1+8*r) _).ne'
    (by positivity),log_pow]
  linarith only [l.reserve h,g.cost,mul_le_mul_of_nonneg_left l.angles
    (show 0 ≤ 1-ξ by linarith [l.tiny])]

theorem pool_eff : (pool r D:ℝ) ≤ (1+ξ)*parts r D := by
  have t : (1:ℝ) ≤ ξ*D := by linarith [l.toReadyDim.width]
  rw [pool,parts,Nat.cast_add,Nat.cast_mul]
  linarith only [mul_le_mul_of_nonneg_right t (Nat.cast_nonneg (α:=ℝ) (labels D (4*r*2)))]

end Run

structure Stock (ξ : ℝ) (D h j : ℕ) (a : ℝ) : Prop where
  bought : 0 < h
  pooled : h ≤ j
  efficient : (j:ℝ) ≤ (1+ξ)*h
  small : log j ≤ ξ*a
  limited : log j + 6*log D ≤ D

abbrev Ensemble (r D u j t : ℕ) :=
  Layout (Fin (4*r)) (Fin (blocks r D)) (Fin u) (Fin j) (Fin t)

theorem allocate (l : Run R r D N k a w) :
    ∃ (u h j : ℕ) (P : Ensemble r D u j (h*seats R D k)),
      u ≤ 2*pairs r D ∧ Stock ξ D h j a ∧ Ready P (seats R D k) D := by
  let A := Fin (4*r)
  let B := Fin (blocks r D)
  have b := l.toReadyDim
  by_cases c : a ≤ cutoff r*D
  · obtain ⟨P,t⟩ := light A B b.posD (l.light_enough c)
    have s : Stock ξ D 1 1 a := by
      refine ⟨by decide,le_rfl,?_,?_,?_⟩
      · push_cast;linarith [l.pos]
      · simp only [Nat.cast_one,log_one];linarith [l.long]
      simp only [Nat.cast_one,log_one]
      linarith only [b.allow,b.tight,log_natCast_nonneg D]
    refine ⟨2*pairs r D,1,1,?_⟩
    rw [one_mul]
    exact ⟨P,le_rfl,s,t⟩
  have u := not_le.mp c
  let W := Fin (parts r D * seats R D k)
  let _ : Nonempty W := Fin.pos_iff_nonempty.mp (Nat.mul_pos l.parts_pos l.seats_pos)
  have z : Fintype.card (B × Piece A) = (r-1)*extent r D := by
    rw [extent_eq]
    simp only [B,Piece,A,components,Fintype.card_prod,Fintype.card_fin]
    ring
  obtain ⟨P,t⟩ := dense (A:=A) (B:=B) (J:=Fin (pool r D)) (W:=W)
    b.rpos b.rle l.seats_pos (h:=parts r D) (Fintype.card_fin _).le (by rw [Fintype.card_fin, Fintype.card_prod,Fintype.card_fin,Fintype.card_fin];exact le_rfl)
    (padded b.rpos).1 z (used b.two b.tall) (by rw [Fintype.card_fin];exact l.directions u.le)
  refine ⟨0,parts r D,pool r D,P,Nat.zero_le _,⟨l.parts_pos,Nat.le_add_right ..,
    l.pool_eff,?_,l.pool_log.trans b.tight⟩,t⟩
  linarith only [l.pool_log,mul_le_mul_of_nonneg_left u.le l.pos.le,log_natCast_nonneg D]

end
end EpsNets3D.Transversals.Window16
