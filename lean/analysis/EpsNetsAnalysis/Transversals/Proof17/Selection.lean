module

public import EpsNetsAnalysis.Transversals.Proof17.Critical

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

def Exact (k : ℕ) :=
  ∀ {I : Type} [Fintype I] [DecidableEq I] {v : I → Space 3},
    General v univ → points v univ = univ → Fintype.card I = 4*k+1 → Has v univ (k+1)

omit [DecidableEq A] in
theorem Exact.enough (r : Exact k) (g : General v univ)
    (d : S ⊆ V) (e : points v V = V) (l : 4*k+1 ≤ S.card) :
    ∃ D ⊆ S, k+1 ≤ D.card ∧ ∀ i ∈ D, ∀ j ∈ D, i ≠ j → ¬pairTop v V i j := by
  obtain ⟨U,u,h⟩ := exists_subset_card_eq l
  let w := v ∘ (Subtype.val : U → A)
  have g' : General w univ := general_tuple g Subtype.val_injective
  have e' : points w univ = univ := by
    refine eq_univ_of_forall fun i => ?_
    have q : i.val ∈ points v V := by rw [e];exact d (u i.property)
    obtain ⟨a,b⟩ := (mem_filter.mp q).2
    exact mem_filter.mpr ⟨mem_univ _,a,fun j _ n =>
      b j.val (d (u j.property)) (mt Subtype.ext n)⟩
  obtain ⟨D,_,b,q⟩ := r g' e' (by rw [Fintype.card_coe,h])
  refine ⟨D.image Subtype.val,image_subset_iff.mpr (fun i _ => u i.property),
    by rwa [card_image_of_injective _ Subtype.val_injective],?_⟩
  intro i t j a n f
  obtain ⟨i,m,rfl⟩ := mem_image.mp t
  obtain ⟨j,y,rfl⟩ := mem_image.mp a
  obtain ⟨c,p⟩ := f
  have ne : i ≠ j := fun h => n (congrArg Subtype.val h)
  exact q m y ((pair_iff e' ne).mpr ⟨c,fun z _ r b =>
    p _ (d (u z.property)) (mt Subtype.ext r) (mt Subtype.ext b)⟩)

theorem exact_small (hi : k ≤ 3) : Exact k := by
  induction k using Nat.strong_induction_on with
  | ind k ih =>
    intro I _ _ w g e n
    apply critical g e n hi
    intro t l U m
    obtain ⟨D,d,u,h⟩ := Exact.enough (k:=t) (ih t l (by omega)) g (subset_univ _) e m
    exact ⟨D,d,u,fun i a j b y =>
      h i a j b (in_nb.mp y).1 ((pair_iff e (in_nb.mp y).1).mp y)⟩

omit [DecidableEq A] in
/-- 至多十三个给定候选顶点中，至少四分之一可同时选取，且无一对能单独切出。 -/
theorem quarter (g : General v univ) (e : points v V = V) (d : S ⊆ V)
    (n : S.card ≤ 13) :
    ∃ D ⊆ S, S.card ≤ 4*D.card ∧ ∀ i ∈ D, ∀ j ∈ D, i ≠ j → ¬pairTop v V i j := by
  by_cases z : S.card = 0
  · exact ⟨∅,empty_subset _,by omega,by simp⟩
  let k := (S.card-1)/4
  have a : k ≤ 3 := by unfold k;omega
  obtain ⟨D,t,b,r⟩ := Exact.enough (k:=k) (exact_small a) g d e (by unfold k;omega)
  exact ⟨D,t,by unfold k at b;omega,r⟩

end
end EpsNets3D.Transversals.Records.Small
