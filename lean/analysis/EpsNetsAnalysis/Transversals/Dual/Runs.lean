module

public import EpsNetsAnalysis.TwoB.DSSwitch
public import Mathlib.Analysis.SpecialFunctions.Log.Basic

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS
variable {V : Type} {S T A B U : Finset ℝ} {f g : ℝ → V} {x y z : ℝ}

/-- 一个位置代表一段。在所选的任意两个同标号位置之间必须发生变化。 -/
def Diverse (f : ℝ → V) (S T : Finset ℝ) : Prop :=
  T ⊆ S ∧ ∀ x ∈ T, ∀ y ∈ T, x < y → ∃ z ∈ S, x ≤ z ∧ z < y ∧ f z ≠ f y

def runs (f : ℝ → V) (S : Finset ℝ) :=
  (S.powerset.filter (Diverse f S)).sup card

theorem Diverse.le (h : Diverse f S T) : T.card ≤ runs f S :=
  le_sup (f:=card) (mem_filter.mpr ⟨mem_powerset.mpr h.1,h⟩)

theorem optimal (f : ℝ → V) (S : Finset ℝ) : ∃ T, Diverse f S T ∧ T.card = runs f S := by
  have n : (S.powerset.filter (Diverse f S)).Nonempty :=
    ⟨∅,mem_filter.mpr ⟨mem_powerset.mpr (empty_subset _),by simp [Diverse]⟩⟩
  obtain ⟨T,w,e⟩ := exists_mem_eq_sup _ n card
  exact ⟨T,(mem_filter.mp w).2,e.symm⟩

theorem Diverse.sub (h : Diverse f S T) (a : A ⊆ T) (b : S ⊆ B) : Diverse f B A :=
  ⟨a.trans (h.1.trans b),fun x p y q l => by
    obtain ⟨z,w,e⟩ := h.2 x (a p) y (a q) l
    exact ⟨z,b w,e⟩⟩

theorem runs_mono (f : ℝ → V) (l : S ⊆ T) : runs f S ≤ runs f T := by
  obtain ⟨U,h,e⟩ := optimal f S
  exact e.ge.trans (h.sub (Subset.refl _) l).le

theorem Diverse.eq_or (h : T ⊆ S)
    (w : ∀ x ∈ T, ∀ y ∈ T, x < y → f x = f y → ∃ z ∈ S, x < z ∧ z < y ∧ f z ≠ f y) :
    Diverse f S T := by
  refine ⟨h,fun x p y q l => ?_⟩
  by_cases e : f x = f y
  · obtain ⟨z,r,u,v,g⟩ := w x p y q l e
    exact ⟨z,r,u.le,v,g⟩
  exact ⟨x,h p,le_rfl,l,e⟩

theorem Diverse.middle (h : Diverse f S T) (a : x ∈ T) (b : y ∈ T)
    (l : x < y) (e : f x = f y) : ∃ z ∈ S, x < z ∧ z < y ∧ f z ≠ f y := by
  obtain ⟨z,r,u,v,g⟩ := h.2 _ a _ b l
  exact ⟨z,r,u.lt_of_ne (by rintro rfl;contradiction),v,g⟩

theorem prev_mem (T : Finset ℝ) (a : x ∈ T) (l : x < y) :
    ∃ z ∈ T, z < y ∧ x ≤ z ∧ ∀ u ∈ T, u < y → u ≤ z := by
  let P := T.filter (· < y)
  have p : x ∈ P := mem_filter.mpr ⟨a,l⟩
  obtain ⟨z,r,g⟩ := exists_max_image P id ⟨_,p⟩
  obtain ⟨b,v⟩ := mem_filter.mp r
  exact ⟨z,b,v,g _ p,fun _ e d => g _ (mem_filter.mpr ⟨e,d⟩)⟩

theorem Diverse.cap (h : Diverse f S T) (b : Three f S) {i : ℕ}
    (r : 2*(S.image f).card+1 ≤ ack i 3) :
    T.card ≤ 52*(i+1)*(S.image f).card+1 := by
  rcases eq_empty_or_nonempty T with e|e
  · simp [e]
  let a := T.min' e
  have m : a ∈ T := min'_mem _ _
  have c : Changes S (T.erase a) f := by
    refine ⟨(erase_subset _ _).trans h.1,?_⟩
    intro y q
    obtain ⟨n,p⟩ := mem_erase.mp q
    have l : a < y := lt_of_le_of_ne (min'_le _ _ p) n.symm
    obtain ⟨x,u,v,_,g⟩ := prev_mem T m l
    obtain ⟨z,w,t,k,j⟩ := h.2 _ u _ p v
    exact ⟨z,w,k,j,fun _ b d => (g _ (mem_of_mem_erase b) d).trans t⟩
  have u := b.changes c r
  rw [card_erase_of_mem m] at u
  omega

end
end EpsNets3D.Transversals.Dual
