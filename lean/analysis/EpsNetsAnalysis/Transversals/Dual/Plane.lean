module

public import EpsNetsAnalysis.Transversals.Dual.Finite

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {V X : Type} {I : Finset V} {E : V → Ell} {p : X → Pt}
  {j : V → ℤ} {d : Paint} {L : ℕ}

variable [Fintype V] [Fintype X] {U : V → X → Prop} {m : ℕ} {r t B : ℝ}

variable {l h : ℝ} {s : ℕ}

omit [Fintype X] in
theorem plane [Nonempty V] (E : V → Ell) (c : V → Bool)
    (hl : 0 < l) (w : ∀ i, l*(E i).b ≤ (E i).a ∧ (E i).a ≤ 2^(s+1)*l*(E i).b)
    (y : 1 ≤ t) :
    ∃ T, Tickets (fun i q => hit (c i) (E i) q) (Fintype.card V/t) T ∧
      (T.card:ℝ) ≤ cost s t := by
  let M i q := hit (c i) (E i) q
  let A := Thin.row M univ
  let Y := ↥(Set.range A)
  let _ : Fintype Y := Fintype.ofFinite Y
  choose p a using fun y : Y => y.property
  obtain ⟨T,g,b⟩ := finite_dual E p c hl w y
  refine ⟨T,fun q v => ?_,b⟩
  let z : Y := ⟨A q,q,rfl⟩
  have e : A (p z) = A q := a z
  obtain ⟨i,u,d⟩ := g z (show (Fintype.card V:ℝ)/t ≤ ((A (p z)).card:ℝ) by
    rw [e];exact v)
  have j : i ∈ A (p z) := Thin.in_row.mpr ⟨mem_univ _,d⟩
  rw [e] at j
  exact ⟨i,u,(Thin.in_row.mp j).2⟩

abbrev Interval (l h : ℝ) := {F : Ell // l*F.b < F.a ∧ F.a < h*F.b} × Bool

def query (l h : ℝ) (q : Pt) (i : Interval l h) := hit i.2 i.1.val q

theorem upper (hl : 0 < l) (hi : h ≤ 2^(s+1)*l) (y : 1 ≤ t)
    (P : Finset (Interval l h)) (n : P.Nonempty) :
    ∃ N, StrongNetAtLeast (query l h) (1/t) P N ∧ (N.card:ℝ) ≤ cost s t := by
  have := n.to_subtype
  let F : P → Ell := fun i => i.val.1.val
  let c : P → Bool := fun i => i.val.2
  obtain ⟨T,g,b⟩ := plane F c hl (s:=s) (fun i => ⟨i.val.1.property.1.le,
    i.val.1.property.2.le.trans (mul_le_mul_of_nonneg_right hi (F i).b_pos.le)⟩) y
  refine ⟨T.image Subtype.val,⟨image_subset_iff.mpr (fun i _ => i.property),?_⟩,
    (Nat.cast_le.mpr card_image_le).trans b⟩
  intro x u
  let A := Thin.row (fun (i : P) (z : Pt) => hit (c i) (F i) z) univ x
  have e : A.image Subtype.val = P.filter (query l h x) := by
    ext i
    simp [A,F,c,query]
    exact and_comm
  rw [←e,card_image_of_injective _ Subtype.val_injective,div_mul_eq_mul_div,one_mul] at u
  obtain ⟨i,w,o⟩ := g x (by rw [Fintype.card_coe];exact u)
  exact ⟨i.val,mem_image_of_mem _ w,o⟩

end
end EpsNets3D.Transversals.Dual
