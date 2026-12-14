module

public import EpsNetsAnalysis.Transversals.TreePack.Stage

@[expose] public section

namespace EpsNets3D.Transversals.TreePack
noncomputable section
open scoped Classical
open Finset

open Ordered
variable {I J κ : Type} [LinearOrder κ] [DecidableEq I] [DecidableEq J]
  {s p l n : ℕ} {f : I → κ} {U V W H L R S T : Finset I} {A B : Finset J}
  {E F : J → Finset I} {i j : J} {x y z : I}


omit [DecidableEq J]

theorem Paths.truncate (h : Paths f E) (m : F i ⊆ E i) (n : F j ⊆ E j)
    (w : Alt f (spine f E U) (F i) (F j) (s+1)) :
    Alt f (common E (L ∪ U) i j) (F i) (F j) s := by
  obtain ⟨a,o,r⟩ := w
  refine ⟨a,fun x y e v => o x y e (by omega),?_⟩
  intro k t
  obtain ⟨c,g,b⟩ := r k (by omega)
  obtain ⟨d,x,y⟩ := r (k+1) (by omega)
  obtain ⟨p,l,u⟩ := h.spine_common c d
  have v {w : J} (t : a (k+1) ∈ E w) : a k ∈ E w := h l u (o k (k+1) (by omega) (by omega)) t
  refine ⟨mem_inter.mpr ⟨mem_inter.mpr ⟨mem_union_right _ (mem_filter.mp c).1,?_⟩,?_⟩,g,b⟩
  · by_cases e : k%2=0
    · exact m (g.mpr e)
    exact v (m (x.mpr (by omega)))
  by_cases e : k%2=1
  · exact n (b.mpr e)
  exact v (n (y.mpr (by omega)))

theorem Stage.heavy (h : Stage f E F A L U s l) (v : Paths f E)
    (sub : ∀ i ∈ A,F i ⊆ E i) (r : Apart F A l) (a : 0 < l) (b : U.card ≤ 2^p)
    (m : ∀ i ∈ A,4^(s+1)*l ≤ (F i ∩ spine f E U).card) :
    A.card*l ≤ price (s+1) p * (spine f E U).card := by
  refine packing (f:=f) (F:=F) a ⟨m,r,?_⟩ (.inl ?_)
  · intro i t j u e w
    exact h.short i t j u e (v.truncate (sub i t) (sub j u) w)
  exact (card_le_card (filter_subset ..)).trans (b.trans (Nat.le_mul_of_pos_right _ a))

theorem retained (b : F i ⊆ E i) (L : Finset I) :
    F i ∩ (L ∪ U) ⊆ F i ∩ (L ∪ E i ∩ spine f E U ∪ below f E U i) := by
  intro x t
  obtain ⟨y,r⟩ := mem_inter.mp t
  refine mem_inter.mpr ⟨y,?_⟩
  rcases mem_union.mp r with a|a
  · exact mem_union_left _ (mem_union_left _ a)
  by_cases v : x ∈ spine f E U
  · exact mem_union_left _ (mem_union_right _ (mem_inter.mpr ⟨b y,v⟩))
  exact mem_union_right _ (below_mem a (b y) v)

theorem Stage.light (h : Stage f E F A L U (s+1) l)
    (m : i ∈ A) (b : F i ⊆ E i) (c : (F i ∩ L).card < l)
    (v : (F i ∩ spine f E U).card < 4^(s+1+1)*l) :
    tailMass s l ≤ (F i ∩ below f E U i).card := by
  have w := (h.large i m).trans (card_le_card (retained (f:=f) b L))
  rw [inter_union_distrib_left,inter_union_distrib_left] at w
  have t := w.trans ((card_union_le ..).trans (Nat.add_le_add (card_union_le ..) le_rfl))
  have j : (F i ∩ (E i ∩ spine f E U)).card ≤ (F i ∩ spine f E U).card :=
    card_le_card (inter_subset_inter (Subset.refl _) inter_subset_right)
  have g : tailMass (s+1) l = 4*tailMass s l := by
    unfold tailMass
    rw [show s+1+2=s+2+1 by omega,pow_succ',mul_assoc]
  rw [g] at t
  have y : l ≤ tailMass s l := Nat.le_mul_of_pos_left _ (by positivity)
  change _ < tailMass s l at v
  omega

end
end EpsNets3D.Transversals.TreePack
