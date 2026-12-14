module

public import EpsNetsAnalysis.Transversals.Rows.Price

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


/-- 只在实际查询位置上要求横截面连通。 -/
def Intervals (F : I → X → Prop) (f : X → T) :=
  ∀ i, ∀ x y z, f x ≤ f y → f y ≤ f z → F i x → F i z → F i y

def touches (F : I → X → Prop) (i j : I) := ∃ x,F i x ∧ F j x

def Beyond (W : Finset I) (F : I → X → Prop) (f : X → T) (x : X) :=
  (∀ i ∈ W,∃ y,F i y ∧ f x ≤ f y) ∨ (∀ i ∈ W,∃ y,F i y ∧ f y ≤ f x)

theorem Intervals.outside (h : Intervals F f) {i} (g : ∀ j ∈ W,touches F i j)
    {x} (q : ¬F i x) : Beyond W F f x := by
  by_cases r : ∀ z,F i z → f x ≤ f z
  · left; intro j m
    obtain ⟨y,a,b⟩ := g j m
    exact ⟨y,b,r y a⟩
  push Not at r
  obtain ⟨z,v,l⟩ := r
  right
  intro j m
  obtain ⟨y,a,b⟩ := g j m
  exact ⟨y,b,le_of_not_gt fun t => q (h i z x y l.le t.le v a)⟩

theorem common {x} (g : ∀ j ∈ W,F j x) (f : X → T) (z : X) : Beyond W F f z := by
  rcases le_total (f z) (f x) with l|l
  · exact Or.inl fun j m => ⟨x,g j m,l⟩
  exact Or.inr fun j m => ⟨x,g j m,l⟩

variable [Fintype X]

theorem Intervals.ends (h : Intervals F f) (W : Finset I) :
    ∃ V ⊆ W, V.card ≤ 2 ∧
      ∀ x, (∃ i ∈ W,F i x) → Beyond W F f x → ∃ i ∈ V,F i x := by
  let A := univ.filter fun x => ∃ i ∈ W,F i x
  have m (x) (v : ∃ i ∈ W,F i x) : x ∈ A := mem_filter.mpr ⟨mem_univ _,v⟩
  rcases A.eq_empty_or_nonempty with z|v
  · exact ⟨∅,empty_subset _,by simp,fun x q => False.elim (notMem_empty _ (z ▸ m x q))⟩
  obtain ⟨x,a,b⟩ := exists_min_image _ f v
  obtain ⟨y,c,d⟩ := exists_max_image _ f v
  obtain ⟨i,u,w⟩ := (mem_filter.mp a).2
  obtain ⟨j,g,r⟩ := (mem_filter.mp c).2
  refine ⟨{i,j},insert_subset u (singleton_subset_iff.mpr g),?_,fun z p t => ?_⟩
  · exact (card_insert_le ..).trans_eq (by simp)
  rcases t with t|t
  · obtain ⟨s,q,l⟩ := t i u
    exact ⟨i,by simp,h i x z s (b _ (m z p)) l w q⟩
  obtain ⟨s,q,l⟩ := t j g
  exact ⟨j,by simp,h j s z y l (d _ (m z p)) q r⟩


end
end EpsNets3D.Transversals.Rows
