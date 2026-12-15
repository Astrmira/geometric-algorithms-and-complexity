module

public import EpsNetsAnalysis.Transversals.Ordered.Packing

@[expose] public section

namespace EpsNets3D.Transversals.Ordered
noncomputable section
open scoped Classical
open Finset

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W L R S T : Finset I} {A : Finset J} {F : J → Finset I}


variable [Fintype I]

def rank (f : I → κ) (i : I) := toLex (f i,Fintype.equivFin I i)

omit [DecidableEq I] in
theorem rank_le {i j : I} (h : rank f i ≤ rank f j) : f i ≤ f j :=
  Prod.Lex.monotone_fst _ _ h

omit [DecidableEq I] [LinearOrder κ] in
theorem rank_inj (f : I → κ) : Function.Injective (rank f) :=
  fun _ _ h => (Fintype.equivFin I).injective (congrArg Prod.snd (toLex.injective h))

structure Start (f : I → κ) (S X : Finset I) : Prop where
  sub : X ⊆ S
  init : ∀ i ∈ S,∀ j ∈ X,rank f i ≤ rank f j → i ∈ X

theorem start (f : I → κ) (u : l ≤ S.card) : ∃ X : Finset I,X.card=l ∧ Start f S X := by
  obtain ⟨X,Y,w,d,h,b⟩ := first_k (rank f) S l u
  refine ⟨X,h,subset_union_left.trans w.subset,?_⟩
  intro i a j l e
  rcases mem_union.mp (w.symm.subset a) with r|r
  · exact r
  exact (rank_inj f (le_antisymm e (b j l i r))).symm ▸ l

omit [DecidableEq I] in
theorem Alt.start {X Y : Finset I} (h : Alt (rank f) V X Y (s+1))
    (a : Start f S X) (b : Start f T Y) : Alt f V S T s := by
  obtain ⟨x,v,m⟩ := h
  refine ⟨x,fun i j u t => rank_le (v i j u (by omega)),?_⟩
  intro i r
  obtain ⟨g,p,q⟩ := m i (by omega)
  obtain ⟨_,j,k⟩ := m (i+1) (by omega)
  have z := v i (i+1) (by omega) (by omega)
  refine ⟨g,⟨fun e => ?_, fun t => a.sub (p.mpr t)⟩,⟨fun e => ?_,fun t => b.sub (q.mpr t)⟩⟩
  · by_contra! t
    exact t (p.mp (a.init _ e _ (j.mpr (by omega)) z))
  by_contra! t
  exact t (q.mp (b.init _ e _ (k.mpr (by omega)) z))

end
end EpsNets3D.Transversals.Ordered
