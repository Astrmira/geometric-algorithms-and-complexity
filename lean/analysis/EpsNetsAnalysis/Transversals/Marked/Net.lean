module

public import EpsNetsAnalysis.Transversals.Marked.Lists
public import EpsNetsAnalysis.Transversals.LocalSample.Net

@[expose] public section

namespace EpsNets3D.Transversals.Marked
noncomputable section
open scoped Classical
open Finset Ordered LocalSample Shallow

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W : Finset I} {A : Finset J} {F M : J → Finset I}

variable {C : Type} [Fintype I] [Fintype J] [DecidableEq J] [DecidableEq C]
    {tag : J → C} {ord : C → I → κ} {L : C → Finset I} {h k : ℕ}

variable [Nonempty I] {d : ℕ} {G : J → Finset I} {E : I → Test d}

-- 扩充代表仅用于应用局部抽样定理，见证覆盖始终由原迹之间的交集提供。
theorem net (g : Lists M F tag ord L s h) (a : 0 < l) (hk : 0 < k)
    (hd : 4 ≤ d) (hh : 0 < h)
    (p0 : Fintype.card I ≤ 2^p ∨ Fintype.card J ≤ 2^p)
    (hi : ∀ j, Strict E (G j)) (sub : ∀ j,F j ⊆ G j)
    (v : ∀ j,4^s*l ≤ (M j).card)
    (u : ∀ j,(F j).card ≤ k*l) (hn : k*l ≤ Fintype.card I) :
    ∃ V : Finset I, (V.card:ℝ) ≤
      cost d k (price s p * (h:ℝ)) * (Fintype.card I:ℝ)/l + 1 ∧
      ∀ j,∃ i ∈ V,i ∈ G j := by
  obtain ⟨B,hb,hc⟩ := representatives g a p0 v
  choose T tt _ kt using fun j => exists_subsuperset_card_eq (subset_univ (F j)) (u j)
    (by rwa [card_univ])
  let H := univ.image G
  have strict : ∀ S ∈ H,Strict E S := by
    intro S m
    obtain ⟨j,_,rfl⟩ := mem_image.mp m
    exact hi j
  have cover : ∀ S ∈ H,∃ i ∈ B,l ≤ (S ∩ T i).card := by
    intro S m
    obtain ⟨j,_,rfl⟩ := mem_image.mp m
    obtain ⟨i,r,f⟩ := hc j
    rw [inter_comm] at f
    exact ⟨i,r,f.trans (card_le_card (inter_subset_inter (sub j) (tt i)))⟩
  have cap : (B.card:ℝ)*l ≤ (price s p * (h:ℝ))*Fintype.card I := by
    rw [mul_assoc]
    exact_mod_cast hb
  have hw : (1:ℝ) ≤ price s p * (h:ℝ) := by
    have hu : 1 ≤ price s p * h := Nat.mul_pos (lt_of_lt_of_le (by decide : 0 < 4) (price_pos s p)) hh
    exact_mod_cast hu
  obtain ⟨V,n,r⟩ := LocalSample.net hd a hk hw strict B T kt cap cover
  exact ⟨V,n,fun j => r _ (mem_image_of_mem _ (mem_univ j))⟩

end
end EpsNets3D.Transversals.Marked
