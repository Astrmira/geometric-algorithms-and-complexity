module

public import EpsNetsAnalysis.Transversals.Slots.Expansion
public import EpsNetsAnalysis.Transversals.Slots.Batch

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I U : Type} [Fintype I] [Fintype U] {R : I → I → Prop} {W : U → U → Prop}
  {π : U → I} {i : I} {u v : U} {D M m n t k B : ℕ} {a : I → ℕ} {c : Bool}

structure Portions (π : U → I) (m : ℕ) (a : I → ℕ) where
  piece : Fin m → I → Finset U
  label : ∀ b i u,u ∈ piece b i → π u=i
  size : ∀ b i,(piece b i).card=a i
  sep : ∀ b d,b ≠ d → ∀ i,Disjoint (piece b i) (piece d i)

variable (P : Portions π m a)

omit [Fintype I] [Fintype U] in
theorem Portions.count (b : Fin m) (S : Finset I) :
    (S.biUnion (P.piece b)).card = ∑ i ∈ S,a i := by
  rw [card_biUnion]
  · simp [P.size]
  exact fun i _ j _ e => disjoint_left.mpr fun u x y =>
    e ((P.label b i u x).symm.trans (P.label b j u y))

omit [Fintype U] in
theorem Portions.apart (b d : Fin m) (g : b ≠ d) :
    Disjoint (univ.biUnion (P.piece b)) (univ.biUnion (P.piece d)) := by
  refine disjoint_left.mpr fun u x y => ?_
  obtain ⟨i,_,s⟩ := mem_biUnion.mp x
  obtain ⟨j,_,l⟩ := mem_biUnion.mp y
  have e := (P.label b i u s).symm.trans (P.label d j u l)
  subst j
  exact disjoint_left.mp (P.sep b d g i) s l

def Portions.divide (g : Expansion R W π)
    (h : ∀ j,D ≤ ∑ i ∈ req R j,a i) : Slots W m (∑ i,a i) D where
  batch := fun b => univ.biUnion (P.piece b)
  disj := P.apart
  size := fun b => P.count b _
  rich := by
    intro b u
    apply (h (π u)).trans
    rw [←P.count b]
    apply card_le_card
    intro v z
    obtain ⟨i,x,y⟩ := mem_biUnion.mp z
    exact mem_inter.mpr ⟨mem_req.mpr (g.forward _ _ (by
      rw [P.label b i v y];exact mem_req.mp x)),mem_biUnion.mpr ⟨i,mem_univ _,y⟩⟩

def Portions.fromTags (f : ∀ i,Fin m → Fin (a i) → U)
    (l : ∀ i b j,π (f i b j)=i)
    (e : ∀ i b c j u,f i b j=f i c u → b=c ∧ j=u) :
    Portions π m a where
  piece := fun b i => univ.image (f i b)
  label := by
    intro b i u g
    obtain ⟨j,_,rfl⟩ := mem_image.mp g
    exact l i b j
  size := fun b i => by rw [card_image_of_injective _ (fun _ _ r => (e i b b _ _ r).2),
    card_univ,Fintype.card_fin]
  sep := by
    intro b c g i
    apply disjoint_left.mpr
    intro u h k
    obtain ⟨v,_,rfl⟩ := mem_image.mp h
    obtain ⟨w,_,x⟩ := mem_image.mp k
    exact g (e i b c v w x.symm).1

end
end EpsNets3D.Transversals.Rank
