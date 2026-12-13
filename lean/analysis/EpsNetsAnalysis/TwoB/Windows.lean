module

public import EpsNetsAnalysis.TwoB.Merge

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset

variable {J : Type} {r M : ℕ} {L : J → ℝ} {l κ ε G : ℝ}
variable {I : Inner r M L l κ ε G} {S : Scales I}

namespace Merge

variable (W : Merge S)


def InSlot (g : W.O.Port) (x : ℝ) : Prop :=
  S.δ*S.β * W.U.t g ≤ x ∧ x ≤ W.U.t g

theorem slot_pos {g : W.O.Port} {x : ℝ} (h : W.InSlot g x) :
    0 < x ∧ x ≤ 1 :=
  ⟨lt_of_lt_of_le (mul_pos (mul_pos S.dpos S.bp) (W.U.ht g).1) h.1,
    h.2.trans (W.U.ht g).2⟩

theorem pos_slot (g : W.O.Port) {x : ℝ} (h : S.β ≤ x) (hu : x ≤ 1) :
    W.InSlot g (W.pos g x) := by
  have tg := (W.U.ht g).1
  unfold InSlot pos
  constructor
  · linarith only [mul_le_mul_of_nonneg_left h (mul_pos S.dpos tg).le]
  · have hl := mul_le_mul_of_nonneg_left hu (mul_pos S.dpos tg).le
    linarith only [hl, mul_le_mul_of_nonneg_right S.dcap tg.le, tg]

theorem port_slot (g : W.O.Port) (i : I.A.Port) : W.InSlot g (W.port g i) :=
  W.pos_slot g (S.bt i) (I.T.ht i).2

theorem row_slot (g : W.O.Port) (i : I.A.Row) : W.InSlot g (W.pos g (I.T.x i)) :=
  W.pos_slot g (S.bx i) (I.T.hx i).2

theorem split_slot (g : W.O.Port) (b : S.P.B) : W.InSlot g (W.split g b) := by
  have tg := (W.U.ht g).1
  have z := S.z_range b
  have h : S.δ * S.β ≤ S.z b := by nlinarith [S.dcap,S.bu,S.dpos]
  exact ⟨mul_le_mul_of_nonneg_right h tg.le, mul_le_of_le_one_left tg.le z.2⟩

theorem port_pos (g : W.O.Port) (i : I.A.Port) :
    0 < W.port g i ∧ W.port g i ≤ 1 := W.slot_pos (W.port_slot g i)

theorem test_pos (y : W.result.Row) : 0 < W.test y ∧ W.test y ≤ 1 := by
  rcases y with x|⟨g,x⟩|⟨g,b⟩
  · exact W.U.hx x
  · exact W.slot_pos (W.row_slot g x)
  · exact W.slot_pos (W.split_slot g b)

theorem time_gap {x y : ℝ} (hx : 0 < x) (h : S.GO*x ≤ y) :
    G*x ≤ S.δ*S.β*y := by
  linarith only [mul_le_mul_of_nonneg_right S.reach hx.le, mul_pos I.ok.gp hx,
    mul_le_mul_of_nonneg_left h (mul_pos S.dpos S.bp).le]

theorem cross_slot {g : W.O.Port} {x : ℝ} (hx : W.InSlot g x)
    (h : W.O.Port) (hne : g ≠ h) :
    G*x ≤ S.δ*S.β*W.U.t h ∨ G*W.U.t h ≤ x := by
  rcases W.U.pp g h hne with e|e
  · exact Or.inl ((mul_le_mul_of_nonneg_left hx.2 I.ok.gp.le).trans
      (time_gap (W.U.ht g).1 e))
  · exact Or.inr ((time_gap (W.U.ht h).1 e).trans hx.1)

theorem old_slot (y : W.O.Row) (g : W.O.Port) :
    G*W.U.x y ≤ S.δ*S.β*W.U.t g ∨ G*W.U.t g ≤ W.U.x y := by
  rcases W.U.rp y g with e|e
  · exact Or.inl (time_gap (W.U.hx y).1 e)
  · have b : S.δ*S.β ≤ 1 := by nlinarith [S.dpos,S.dcap,S.bu]
    exact Or.inr ((time_gap (W.U.ht g).1 e).trans
      (mul_le_of_le_one_left (W.U.hx y).1.le b))

theorem outside_far {x : ℝ} {g : W.O.Port}
    (e : G*x ≤ S.δ*S.β*W.U.t g ∨ G*W.U.t g ≤ x) (i : I.A.Port) :
    Far G x (W.port g i) :=
  e.imp (fun h => h.trans (W.port_slot g i).1)
    (fun h => (mul_le_mul_of_nonneg_left (W.port_slot g i).2 I.ok.gp.le).trans h)

theorem same_far (g : W.O.Port) {x y : ℝ} (hx : 0 < x) (hy : 0 < y)
    (h : Far I.GA x y) : Far G (W.pos g x) (W.pos g y) := by
  have p := mul_pos S.dpos (W.U.ht g).1
  unfold pos
  rcases h with e|e
  · left
    have k := (mul_le_mul_of_nonneg_right I.ga hx.le).trans e
    linarith only [mul_le_mul_of_nonneg_left k p.le]
  · right
    have k := (mul_le_mul_of_nonneg_right I.ga hy.le).trans e
    linarith only [mul_le_mul_of_nonneg_left k p.le]

theorem port_gap (g h : W.O.Port) (i j : I.A.Port) (ne : (g,i) ≠ (h,j)) :
    Far G (W.port g i) (W.port h j) := by
  by_cases e : g = h
  · subst h
    exact W.same_far g (I.T.ht i).1 (I.T.ht j).1
      (I.T.pp i j (fun hh => ne (by rw [hh])))
  exact W.outside_far (W.cross_slot (W.port_slot g i) h e) j

theorem test_gap (y : W.result.Row) (h : W.O.Port) (j : I.A.Port) :
    Far G (W.test y) (W.port h j) := by
  rcases y with x|⟨g,x⟩|⟨g,b⟩
  · exact W.outside_far (W.old_slot x h) j
  · by_cases e : g = h
    · subst h
      exact W.same_far g (I.T.hx x).1 (I.T.ht j).1 (I.T.rp x j)
    exact W.outside_far (W.cross_slot (W.row_slot g x) h e) j
  · by_cases e : g = h
    · subst h
      have tg := (W.U.ht g).1
      have he := mul_le_mul_of_nonneg_left (I.T.ht j).2 (mul_pos S.dpos tg).le
      change Far G (W.split g b) (W.port g j)
      right
      unfold split port pos
      linarith only [mul_le_mul_of_nonneg_left he I.ok.gp.le,
        mul_le_mul_of_nonneg_right S.dg tg.le,
        mul_le_mul_of_nonneg_right (S.z_range b).1 tg.le,tg]
    exact W.outside_far (W.cross_slot (W.split_slot g b) h e) j

theorem local_low (g : W.O.Port) (v : I.A.Item) {x : ℝ} (h : 3/4*W.U.t g ≤ x) :
    (W.localV g v).score κ x < -2 := by
  have hs := W.ins_bound g v
  have hu : W.port g (I.A.home v) ≤ S.δ*W.U.t g :=
    mul_le_of_le_one_right (mul_pos S.dpos (W.U.ht g).1).le (I.T.ht _).2
  exact Curve.ins_past hs.1 I.ok (W.port_pos _ _).1 (I.sp.lo _) (I.sp.hi _)
    (W.U.ht g).1 hs.2 S.dcap hu h

theorem local_outside {x : ℝ} {g : W.O.Port} (hx : 0 < x)
    (e : G*x ≤ S.δ*S.β*W.U.t g ∨ G*W.U.t g ≤ x) (v : I.A.Item) :
    (W.localV g v).score κ x < -2 := by
  rcases e with a | a
  · have k := (W.ins_bound g v).1.future I.ok (W.port_pos _ _).1 (I.sp.lo _) (I.sp.hi _)
      hx (a.trans (W.port_slot g (I.A.home v)).1)
    linarith
  · exact W.local_low g v (by nlinarith [I.ok.big,(W.U.ht g).1])

theorem ext_low (g : W.O.Port) (x : I.A.Row) (v : W.O.Item) :
    (W.ext v).score κ (W.pos g (I.T.x x)) < -(1/2) := by
  have hx := (W.slot_pos (W.row_slot g x)).1
  have e := W.test_gap (.inr (.inl (g,x))) (W.O.home v) (W.O.rank v)
  have h := W.ext_info v
  rcases e with k|k
  · have b := h.1.future I.ok (W.port_pos _ _).1 I.ok.lu le_rfl hx k
    linarith
  · exact Curve.out_past h.1 I.ok (W.port_pos _ _).1 h.2 hx k

end Merge

end
end EpsNets3D.TwoB
