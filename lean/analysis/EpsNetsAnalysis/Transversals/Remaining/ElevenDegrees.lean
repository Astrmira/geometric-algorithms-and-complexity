module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenSigns

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

variable {m n : ℕ} {W : ℕ → ℕ} {q : Board m W n}
  {A B i j k l x y z : ℕ}

variable {p : Bool} {D : ℕ}

def Truth (p : Bool) (P : Prop) : Prop := if p then P else ¬P

def Board.extensions (q : Board m W n) (B A : ℕ) (p : Bool) : Prop :=
  ∀ i ∈ pick 11 A, Truth p (q.F (Nat.lor (bit i) B))

theorem Board.check_one (q : Board m W n) (B i : ℕ) (p : Bool) (h : i < 11)
    (u : Truth p (q.F (Nat.lor (bit i) B))) : q.extensions B (bit i) p := by
  intro j hj
  rw [pick_bit h,mem_singleton] at hj
  exact hj.symm ▸ u

theorem Board.combine (q : Board m W n) (B A D : ℕ) (p : Bool)
    (x : q.extensions B A p) (y : q.extensions B D p) :
    q.extensions B (Nat.lor A D) p := by
  intro i hi
  rw [pick_or,mem_union] at hi
  exact hi.elim (x i) (y i)

theorem Board.sub (q : Board m W n) (B A : ℕ) (bd : weight B 11 ≤ 4)
    (sub : Nat.lor A B = B) (h : q.F B) : q.F A := by
  have e := sel_or q.f A B
  rw [sub] at e
  exact Face.sub h q.hull (by rw [q.uniq.card];omega)
    (union_eq_right.mp e.symm)

theorem Board.not_many (q : Board m W n) (B A : ℕ)
    (shape : weight B 11 = 2 ∨ weight B 11 = 3)
    (dis : Nat.land A B = 0) (lo : (if weight B 11 = 2 then m else 2) < weight A 11)
    (all : q.extensions B A true) : False := by
  have same := q.uniq.card B
  have sub : sel q.f A ⊆ links q.v (sel q.f B) := by
    intro x hx
    obtain ⟨i,hi,rfl⟩ := mem_image.mp hx
    have l := (mem_pick.mp hi).1
    have k : ¬B.testBit i := by
      intro h
      change A &&& B = 0 at dis
      have e := congrArg (fun x : ℕ => x.testBit i) dis
      simp [Nat.testBit_and,(mem_pick.mp hi).2,h] at e
    refine mem_links.mpr ⟨mt (q.uniq.mem l).mp k,?_⟩
    rw [← sel_put q.f l]
    exact all i hi
  have h := card_le_card sub
  rw [q.uniq.card] at h
  obtain ⟨u,hu⟩ := card_pos.mp (show 0 < (links q.v (sel q.f B)).card by omega)
  obtain ⟨nu,fu⟩ := mem_links.mp hu
  have face := fu.sub q.hull (by rw [card_insert_of_notMem nu];omega) (subset_insert _ _)
  have w := q.wheel
  unfold Start at w
  split at lo
  · exact lo.not_ge (h.trans (w.maximal _ (by omega) face))
  rw [q.hull.ridge_card face (by omega)] at h
  omega

theorem Board.not_few (q : Board m W n) (B A : ℕ)
    (shape : weight B 11 = 2 ∨ weight B 11 = 3)
    (sz : 11 < weight (Nat.lor A B) 11 + (if weight B 11 = 2 then 3 else 2))
    (h : q.F B) (all : q.extensions B A false) : False := by
  have d : Disjoint (sel q.f (Nat.lor A B)) (links q.v (sel q.f B)) := by
    rw [sel_or,disjoint_left]
    intro i hi k
    obtain ⟨a,b⟩ := mem_links.mp k
    obtain ⟨j,hj,rfl⟩ := mem_image.mp ((mem_union.mp hi).resolve_right a)
    rw [← sel_put q.f (mem_pick.mp hj).1] at b
    exact all j hj b
  have z := (card_union_of_disjoint d).symm.le.trans (card_le_univ _)
  rw [q.uniq.card,q.hull.count] at z
  have same := q.uniq.card B
  split at sz
  · have first := (q.hull.polygon_bounds h (by omega)).1
    omega
  rw [q.hull.ridge_card h (by omega)] at z
  omega

end
end EpsNets3D.Transversals.Eleven
