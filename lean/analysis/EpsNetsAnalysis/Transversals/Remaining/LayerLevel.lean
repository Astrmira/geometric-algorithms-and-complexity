module

public import EpsNetsAnalysis.Transversals.Remaining.DrawProfile
public import EpsNetsAnalysis.Transversals.Remaining.RampLimit

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

def triple (T : Parts A 3) (i : Fin 3) := ((listing T) i).val

omit [DecidableEq A] in
theorem triple_set (T : Parts A 3) : support (triple T) = T.val := by
  ext i
  rw [seen]
  exact ⟨fun ⟨k,e⟩ => e ▸ (listing T k).property,
    fun h => ⟨(listing T).symm ⟨i,h⟩,by simp [triple]⟩⟩

omit [DecidableEq A] in
theorem triple_inj (T : Parts A 3) : Function.Injective (triple T) :=
  Subtype.val_injective.comp (listing T).injective

def rim (b : Selector v) (T : Parts A 3) := b.normal (triple T)
def baseVal (b : Selector v) (T : Parts A 3) := b.offset (triple T)

omit [DecidableEq A] in
theorem on_base (b : Selector v) (m : p ∈ T.val) : rim b T (v p) = baseVal b T := by
  rw [← triple_set T] at m
  obtain ⟨i,rfl⟩ := seen.mp m
  exact b.through _ i

omit [DecidableEq A] in
theorem off_base (g : General v univ) (b : Selector v) (m : p ∉ T.val) :
    rim b T (v p) ≠ baseVal b T := by
  rw [← triple_set T] at m
  exact b.strict g (triple_inj T) m

def high (b : Selector v) (T : Parts A 3) := univ.filter (fun i => baseVal b T < rim b T (v i))
def low (b : Selector v) (T : Parts A 3) := univ.filter (fun i => rim b T (v i) < baseVal b T)
def score3 (b : Selector v) (T : Parts A 3) (S : Finset A) (r : ℕ) :=
  flag ((high b T ∩ S).card = r) + flag ((low b T ∩ S).card = r)
def onLayer (b : Selector v) (T : Parts A 3) (r : ℕ) :=
  flag ((high b T).card = r) + flag ((low b T).card = r)

theorem split_base (g : General v univ) (b : Selector v) (T : Parts A 3) :
    high b T ∪ low b T = T.valᶜ := by
  ext p
  simp only [mem_union,low,high,mem_filter,mem_univ,true_and,mem_compl]
  by_cases h : p ∈ T.val
  · simp [on_base b h,h]
  exact iff_of_true (lt_or_gt_of_ne (off_base g b h) |>.symm) h

theorem layer_size (g : General v univ) (b : Selector v) (T : Parts A 3) :
    (high b T).card + (low b T).card = Fintype.card A-3 := by
  have z : Disjoint (high b T) (low b T) := disjoint_left.mpr fun _ x y =>
    (mem_filter.mp x).2.not_gt (mem_filter.mp y).2
  rw [← card_union_of_disjoint z,split_base g,card_compl,size_part]

omit [Fintype A] [DecidableEq A] in
theorem in_positive {B : Type} [Fintype B] [DecidableEq B] {P : A → Prop} {y : B → A} {i : B} :
    i ∈ positives P y ↔ P (y i) := by simp [positives]

theorem layer_count (g : General v univ) (b : Selector v) (T : Parts A 3) (r : ℕ) :
    sides b T id r = onLayer b T r := by
  let y : (T.valᶜ:Finset A) → A := Subtype.val
  let P := b.up (triple T)
  have a : (positives P y).image y = high b T := by
    ext i;constructor
    · intro e
      obtain ⟨k,l,rfl⟩ := mem_image.mp e
      exact mem_filter.mpr ⟨mem_univ _,(mem_filter.mp l).2⟩
    · intro m
      have o : i ∈ T.valᶜ := (split_base g b T) ▸ mem_union_left (low b T) m
      exact mem_image.mpr ⟨⟨i,o⟩,mem_filter.mpr ⟨mem_univ _,(mem_filter.mp m).2⟩,rfl⟩
  have d : (positives (fun j => ¬ P j) y).image y = low b T := by
    ext i;constructor
    · intro e
      obtain ⟨k,l,rfl⟩ := mem_image.mp e
      exact mem_filter.mpr ⟨mem_univ _,lt_of_le_of_ne
        (not_lt.mp ((in_positive (P:=fun j => ¬ P j) (y:=y)).mp l)) (off_base g b (mem_compl.mp k.property))⟩
    · intro m
      have o : i ∈ T.valᶜ := (split_base g b T) ▸ mem_union_right (high b T) m
      exact mem_image.mpr ⟨⟨i,o⟩,(in_positive (P:=fun j => ¬ P j) (y:=y)).mpr (mem_filter.mp m).2.not_gt,rfl⟩
  have e : Function.Injective y := Subtype.val_injective
  rw [onLayer,← a,← d,card_image_of_injective _ e,card_image_of_injective _ e]
  rfl

end
end EpsNets3D.Transversals.Records
