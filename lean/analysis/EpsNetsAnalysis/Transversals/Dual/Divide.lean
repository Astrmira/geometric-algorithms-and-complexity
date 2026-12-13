module

public import EpsNetsAnalysis.Transversals.Dual.Charts

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS
variable {V : Type} {M : V → ℝ → Prop} {K I J : Finset V}
  {U S : Finset ℝ} {x y z : ℝ} {i j : V} {L : ℕ}

variable [Nonempty V]

variable {C : Charts V}

def Charge (M : V → ℝ → Prop) (L : ℕ) (K I : Finset V) (U : Finset ℝ) :=
  U.card+1 ≤ debt M K U + fee L*I.card

def Smaller (C : Charts V) (M : V → ℝ → Prop) (L n : ℕ) :=
  ∀ (I : Finset V), I.card < n → I.Nonempty → ∀ K U,
    Pending M K I U → Above C K I U → Used M I U → Charge M L K I U

theorem debt_split {a : ℝ → ℤ} (c : Compatible M K U a) (b : ℤ)
    (A B : Finset ℝ) (u : A ∪ B = U)
    (l : ∀ x ∈ A, a x ≤ b) (r : ∀ y ∈ B, b < a y) :
    debt M K A + debt M K B ≤ debt M K U + 1 := by
  have v : live M K A ∪ live M K B = live M K U := by
    rw [←u,live,live,live,filter_union]
  have h : Ordered (live M K A) (live M K B) (pick M K) := by
    intro x p y q e
    exact c x (v ▸ mem_union_left _ p) y (v ▸ mem_union_right _ q) e
      ((l x (live_mem.mp p).1).trans_lt (r y (live_mem.mp q).1))
  have w := h.split (disjoint_left.mpr fun _ p q =>
    (l _ (live_mem.mp p).1).not_gt (r _ (live_mem.mp q).1))
  rwa [v] at w

theorem combine {A B : Finset ℝ} (h : Pending M K I U) (v : Above C K I U)
    (ih : Smaller C M L I.card) (p : A.Nonempty) (q : B.Nonempty)
    (e : A ∪ B = U) (a : Disjoint A B) (b : Disjoint (restrict M I A) (restrict M I B))
    (w : debt M K A + debt M K B ≤ debt M K U + 1) :
    Charge M L K I U := by
  have a1 : A ⊆ U := e ▸ subset_union_left
  have b1 : B ⊆ U := e ▸ subset_union_right
  have a2 : restrict M I A ⊆ I := filter_subset _ _
  have b2 : restrict M I B ⊆ I := filter_subset _ _
  have a3 := h.cut_ne a1 p
  have b3 := h.cut_ne b1 q
  have bound := card_le_card (union_subset a2 b2)
  rw [card_union_of_disjoint b] at bound
  have l := ih _ (by have := card_pos.mpr b3;omega : (restrict M I A).card < I.card)
    a3 _ _ (h.cut a1) (v.sub a2 a1) (Used.restrict _ _ _)
  have r := ih _ (by have := card_pos.mpr a3;omega : (restrict M I B).card < I.card)
    b3 _ _ (h.cut b1) (v.sub b2 b1) (Used.restrict _ _ _)
  have eq := card_union_of_disjoint a
  rw [e] at eq
  unfold Charge at l r ⊢
  linarith only [l,r,w,eq,Nat.mul_le_mul_left (fee L) bound]

theorem divide (h : Pending M K I U) (v : Above C K I U)
    (ih : Smaller C M L I.card) (a : ℝ → ℤ)
    (s : ConstantOn M I a) (c : Compatible M K U a) (t : ∃ x ∈ U, ∃ y ∈ U, a x < a y) :
    Charge M L K I U := by
  obtain ⟨x,p,y,q,b⟩ := t
  let A := U.filter fun z => a z ≤ a x
  let B := U.filter fun z => a x < a z
  have l : ∀ z ∈ A, a z ≤ a x := fun _ e => (mem_filter.mp e).2
  have r : ∀ z ∈ B, a x < a z := fun _ e => (mem_filter.mp e).2
  have u : A ∪ B = U := by
    ext z
    simp only [A,B,mem_union,mem_filter]
    exact ⟨fun h => h.elim And.left And.left,fun f => (le_or_gt (a z) (a x)).imp
      (fun e => ⟨f,e⟩) (fun e => ⟨f,e⟩)⟩
  refine combine (A:=A) (B:=B) h v ih ⟨x,mem_filter.mpr ⟨p,le_rfl⟩⟩ ⟨y,mem_filter.mpr ⟨q,b⟩⟩ u
    (disjoint_left.mpr fun z j k => (l _ j).not_gt (r z k)) ?_ (debt_split c _ A B u l r)
  apply disjoint_left.mpr
  intro i a1 a2
  obtain ⟨j,z,k,m⟩ := mem_filter.mp a1
  obtain ⟨_,z',k',m'⟩ := mem_filter.mp a2
  exact ((l _ k).trans_lt (r _ k')).ne (s _ j z z' m m')

end
end EpsNets3D.Transversals.Dual
