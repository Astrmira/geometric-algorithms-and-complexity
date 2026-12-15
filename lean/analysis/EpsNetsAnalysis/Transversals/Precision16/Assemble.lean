module

public import EpsNetsAnalysis.Transversals.Precision16.Scale

@[expose] public section

namespace EpsNets3D.Transversals.Precision16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16 Fusion16 Polar16 Packet Window16 Tower
variable {d D N k h j r C u : ℕ} {w a x y z ξ δ T : ℝ} {R : Rates ξ}

/-- 在全部 d 个坐标中均摊编号，站点数的对数即便为二次量级也只需线性位数。 -/
theorem build (l : Run R r D (cap d) k a w) (q : D ≤ d) (p : 300 ≤ C)
    (e : 8*log R.b ≤ C) (f : 1/R.μ ≤ d)
    {X L : Type} [Fintype X] [Fintype L] (T : Model R k X L) :
    Core d (cap d) w ((1-12*ξ)*(D/2*a)) ((radix C d:ℝ)^284) := by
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
  have c : (Fintype.card V:ℝ) ≤ cap d :=
    (le_mul_of_one_le_right (Nat.cast_nonneg _) (le_add_of_nonneg_left
      (show 0 ≤ kappa (Fintype.card (Axes r D u)+3) from Nat.cast_nonneg _))).trans g.le
  have y : Fintype.card (Initial A B (Fin u)) ≤ d := by
    have z := n.trans q
    change Fintype.card (Initial A B (Fin u) ⊕ Unit)+3 ≤ d at z
    rw [Fintype.card_sum,Fintype.card_unit] at z
    omega
  let _ : Nonempty I := Fintype.card_pos_iff.mp (by
    rw [show Fintype.card I=components r D from group_card ..]
    exact l.toReadyDim.components_pos)
  let _ : DecidableEq (Fin j) := fun a b => Classical.propDecidable (a=b)
  let M := ledger T P.part (by linarith [l.tiny]) l.width (l.pay_one t)
    b.balanced (l.priced (group_card ..)) (Nat.cast_pos.mpr l.seats_pos)
  have U := sized l q p v t b
  have z := scale_bound l q e
  have i := (div_le_iff₀ R.pos).mp (f.trans (Nat.cast_le.mpr (large p)))
  have smalls := start_bound U T z
  have good := realize U T z i b.spread
  have s : Fintype.card V ≤ cap d := Nat.cast_le.mp c
  obtain ⟨G⟩ := pack good y (by linarith [U.high]) (large p) smalls (s.trans (enough p))
  have g₀ : 0 ≤ (1-12*ξ)*(D/2*a) := mul_nonneg
    (by linarith [l.tiny]) (mul_nonneg (by positivity) l.apos.le)
  exact core M G (by positivity) s (l.pay_one t) (l.pay t) g₀ (l.earns t (group_card ..))

end
end EpsNets3D.Transversals.Precision16
