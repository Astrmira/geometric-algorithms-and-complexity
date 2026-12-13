module

public import EpsNetsAnalysis.Transversals.Rank.Value

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

def keep (A : Finset I) (U : Finset A) :=
  (U.map (Function.Embedding.subtype _)) ∪ (univ\A)

def restrictTo (A : Finset I) (S : Finset I) := S.subtype (· ∈ A)

theorem keep_at (A : Finset I) (U : Finset A) (h : i ∈ A) :
    i ∈ keep A U ↔ (⟨i,h⟩ : A) ∈ U := by
  constructor
  · intro v
    rcases mem_union.mp v with g|g
    · obtain ⟨x,a,b⟩ := mem_map.mp g
      rwa [←show x=⟨i,h⟩ from Subtype.ext b]
    exact False.elim ((mem_sdiff.mp g).2 h)
  intro k
  exact mem_union_left _ (mem_map.mpr ⟨_,k,rfl⟩)

theorem keep_out (A : Finset I) (U : Finset A) (h : i ∉ A) : i ∈ keep A U :=
  mem_union_right _ (mem_sdiff.mpr ⟨mem_univ i,h⟩)

omit [Fintype I] in
theorem cut_card (A S : Finset I) :
    (restrictTo A S).card=(S∩A).card := by
  rw [restrictTo,card_subtype]
  congr 1

theorem keep_card (A : Finset I) (U : Finset A) :
    (keep A U).card=U.card+(Fintype.card I-A.card) := by
  have g : Disjoint (U.map (Function.Embedding.subtype _)) (univ\A) := by
    refine disjoint_left.mpr ?_
    intro i t u
    obtain ⟨x,_,rfl⟩ := mem_map.mp t
    exact (mem_sdiff.mp u).2 x.property
  rw [keep,card_union_of_disjoint g,card_map,card_sdiff_of_subset (subset_univ _),card_univ]

theorem keep_inter (A : Finset I) (U : Finset A) (h : S ⊆ A) :
    (S ∩ keep A U).card = (restrictTo A S ∩ U).card := by
  rw [←card_map (f:=Function.Embedding.subtype _) (s:=restrictTo A S ∩ U)]
  congr 1
  ext i
  constructor
  · intro v
    obtain ⟨s,l⟩ := mem_inter.mp v
    exact mem_map.mpr ⟨⟨i,h s⟩,mem_inter.mpr ⟨by simpa [restrictTo] using s,
      (keep_at _ _ (h s)).mp l⟩,rfl⟩
  intro v
  obtain ⟨i,u,rfl⟩ := mem_map.mp v
  exact mem_inter.mpr ⟨by simpa [restrictTo] using (mem_inter.mp u).1,
    (keep_at _ _ i.property).mpr (mem_inter.mp u).2⟩

theorem keep_X (A S : Finset I) : (fun U => X S (keep A U)) = X (restrictTo A S) := by
  ext U
  have g : S ⊆ keep A U ↔ restrictTo A S ⊆ U := by
    constructor
    · intro v i t
      exact (keep_at _ _ i.property).mp (v (by simpa [restrictTo] using t))
    intro v i t
    by_cases a : i ∈ A
    · exact (keep_at _ _ a).mpr (v (by simpa [restrictTo] using t))
    exact keep_out _ _ a
  simp [X,g]

theorem Low.keep (h : Low d f) (A : Finset I) :
    Low d (fun U => f (Rank.keep A U)) := by
  induction h with
  | monoX S v =>
    rw [keep_X]
    exact .monoX _ (by rw [cut_card];exact (card_le_card inter_subset_left).trans v)
  | add _ _ a b => exact a.add b
  | smul r _ a => exact a.smul r

end
end EpsNets3D.Transversals.Rank
