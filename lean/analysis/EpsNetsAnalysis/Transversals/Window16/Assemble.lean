module

public import EpsNetsAnalysis.Transversals.Window16.Costs

@[expose] public section

namespace EpsNets3D.Transversals.Window16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Filter Topology

variable {d D N k n r m h s j C T : ℕ} {w a x y z ξ δ γ A : ℝ}

open Polar16 Packet Fusion16 Tower Embedding16

variable {R : Rates ξ} {u : ℕ}


abbrev Group (r D : ℕ) := Embedding16.Part (Fin (4*r)) (Fin (blocks r D))
abbrev Axes (r D u : ℕ) := Ambient (Fin (4*r)) (Fin (blocks r D)) (Fin u)

theorem group_card (r D : ℕ) : Fintype.card (Group r D) = components r D := by
  simp [Group,Embedding16.Part,components]

namespace Run
variable (l : Run R r D N k a w)
include l

theorem fit_dim (v : u ≤ 2*pairs r D) : Fintype.card (Axes r D u) + 3 ≤ D := by
  have t := room l.two l.tall
  unfold Axes
  rw [ambient_size,Fintype.card_fin,Fintype.card_fin,Fintype.card_fin]
  omega

theorem size_control (v : u ≤ 2*pairs r D) (t : Stock ξ D h j a)
    {P : Ensemble r D u j (h*seats R D k)} (b : Ready P (seats R D k) D) :
    P.Sized N := by
  have a := (l.fit_dim v).trans l.ample
  have w : 0 < blocks r D := by
    have k := l.toReadyDim.components_pos
    rw [components] at k
    exact Nat.pos_of_mul_pos_right k
  refine b.sized ?_ l.scalar ?_ ?_ ?_
  · exact_mod_cast (show 4 ≤ N by linarith [l.points])
  · rw [Fintype.card_fin];exact Nat.cast_le.mpr (l.j_limit t)
  · simp only [Axes,Ambient,Initial,Fintype.card_sum,Fintype.card_unit] at a
    apply Nat.cast_le.mpr
    simp only [Fintype.card_prod,Fintype.card_sum,Fintype.card_fin] at a
    rw [Fintype.card_prod,Fintype.card_fin,Fintype.card_fin]
    have e := Nat.mul_le_mul_right (4*r*2+2) (show 1 ≤ blocks r D from w)
    omega
  simp only [Axes,Ambient,Initial,Fintype.card_sum,Fintype.card_unit] at a
  apply Nat.cast_le.mpr
  simp only [Coordinates,Fintype.card_sum]
  omega

theorem bits : 6*N*(N:ℝ)^283 ≤ (N:ℝ)^285 := by
  have a : (6:ℝ) ≤ N := by exact_mod_cast l.points
  rw [show 285=2+283 by decide,pow_add,sq]
  exact mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_right a l.npos.le) (by positivity)

theorem successful {X L : Type} [Fintype X] [Fintype L] (T : Model R k X L)
    (q : D ≤ d) : Example d N w ((1-12*ξ)*(D/2*a)) ((N:ℝ)^285) := by
  obtain ⟨u,h,j,P,v,t,b⟩ := Window16.allocate l
  let A := Fin (4*r)
  let B := Fin (blocks r D)
  let I := Group r D
  let W := Fin (h*seats R D k)
  let V := Index A B (Fin j) W T
  have n := l.fit_dim v
  have m : Fintype.card V ≤ Tower.count R k (components r D) j (h*seats R D k) := by
    have x := size_bound (I:=I) (J:=Fin j) (W:=W) T
    rw [show Fintype.card I=components r D from group_card ..,Fintype.card_fin,Fintype.card_fin] at x
    exact x
  have g := l.count_room t m n
  have c : (Fintype.card V:ℝ) ≤ N :=
    (le_mul_of_one_le_right (Nat.cast_nonneg _) (le_add_of_nonneg_left
      (show 0 ≤ kappa (Fintype.card (Axes r D u)+3) from Nat.cast_nonneg _))).trans g.le
  have y : (Fintype.card (Initial A B (Fin u)):ℝ) ≤ N := by
    have z := n.trans l.ample
    change Fintype.card (Initial A B (Fin u) ⊕ Unit)+3 ≤ N at z
    rw [Fintype.card_sum,Fintype.card_unit] at z
    exact Nat.cast_le.mpr (by omega)
  let _ : Nonempty I := Fintype.card_pos_iff.mp (by
    rw [show Fintype.card I=components r D from group_card ..]
    exact l.toReadyDim.components_pos)
  let _ : DecidableEq (Fin j) := fun a b => Classical.propDecidable (a=b)
  let M := ledger T P.part (by linarith [l.tiny]) l.width (l.pay_one t)
    b.balanced (l.priced (group_card ..)) (Nat.cast_pos.mpr l.seats_pos)
  let G := Embedding16.encode (l.size_control v t b) T l.smaller
    ((div_le_iff₀ R.pos).mp l.precision) b.spread y c
  have r₀ : (1:ℝ) ≤ N := by exact_mod_cast (show 1 ≤ N by linarith [l.points])
  have p : 0 ≤ (1-12*ξ)*(D/2*a) := mul_nonneg
    (by linarith [l.tiny]) (mul_nonneg (by positivity) l.apos.le)
  have e := hardness M G (one_le_pow₀ r₀) (by linarith [l.points] : 1 < N)
    (n.trans q) g (l.pay t) p (l.earns t (group_card ..))
  exact e.mono le_rfl le_rfl l.bits
end Run


end
end EpsNets3D.Transversals.Window16
