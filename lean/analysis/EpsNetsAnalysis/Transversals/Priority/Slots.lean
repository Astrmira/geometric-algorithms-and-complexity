module

public import EpsNetsAnalysis.Transversals.Priority.Last

@[expose] public section

namespace EpsNets3D.Transversals.Priority
noncomputable section
open scoped Classical
open Finset

variable {α β : Type} [LinearOrder β] {S : Finset α} {B : Finset β}
    {a : α → β} {U : β → Finset α} {J : β → ℕ} {q k L : ℕ}

def lastSlots (B : Finset β) (U : β → Finset α) (i : α) (L : ℕ) :=
  B.filter fun b => i ∈ U b ∧ (B.filter fun c => b < c ∧ i ∈ U c).card < L

theorem slots_size (B : Finset β) (U : β → Finset α) (i : α) (L : ℕ) :
    (lastSlots B U i L).card ≤ L := by
  let T := lastSlots B U i L
  change T.card ≤ L
  rcases T.eq_empty_or_nonempty with h|h
  · simp [h]
  let b := T.min' h
  have hb : b ∈ T := min'_mem _ _
  have sub : T.erase b ⊆ B.filter fun c => b < c ∧ i ∈ U c := by
    intro c hc
    obtain ⟨ne,hc⟩ := mem_erase.mp hc
    obtain ⟨hc',m,_⟩ := mem_filter.mp hc
    exact mem_filter.mpr ⟨hc',lt_of_le_of_ne (min'_le T c hc) (Ne.symm ne),m⟩
  have hl := lt_of_le_of_lt (card_le_card sub) (mem_filter.mp hb).2.2
  rw [card_erase_of_mem hb] at hl
  omega

/-- 给定存活集合和分时段的静态族，在全标号集上选择生成元，再按各标号的最后若干时段计费。 -/
theorem slots (F : β → Finset (Finset α)) (ha : ∀ i ∈ S, a i ∈ B)
    (hF : ∀ b ∈ B, ∀ e ∈ F b, ((S.filter fun i => a i < b) ∩ e).card ≤ k)
    (hq : 0 < q) (hk : 2*k ≤ L*q) (hl : 0 < L) :
    ∃ H : β → Finset (Finset α),
      let V := fun b => (H b).biUnion id
      (∀ b ∈ B, H b ⊆ F b ∧
        ∀ e ∈ F b, (((S.filter fun i => a i = b) ∩ e) \ V b).card < q) ∧
      q * (∑ b ∈ B, (H b).card) ≤ (active S a V).card ∧
      (active S a V).card ≤
        2 * (S.filter fun i => a i ∈ lastSlots B V i L).card := by
  have ex := fun b => greedy (S.filter fun i => a i = b) (F b) q hq
  let H := fun b => (ex b).choose
  have spec (b : β) := (ex b).choose_spec
  refine ⟨H,?_⟩
  intro V
  have same (b : β) (p : α → Prop) [DecidablePred p] :
      captured (S.filter p) (H b) = S.filter (fun i => p i ∧ i ∈ V b) := by
    ext i
    simp only [captured,V,mem_inter,mem_filter,and_assoc]
  have hc (b) (_ : b ∈ B) : q*(H b).card ≤ (S.filter fun i => a i = b ∧ i ∈ V b).card := by
    rw [← same b (fun i => a i = b)]
    exact (spec b).2.1
  have he (b) (hb : b ∈ B) : (S.filter fun i => a i < b ∧ i ∈ V b).card ≤ k*(H b).card := by
    rw [← same b (fun i => a i < b)]
    exact early _ _ _ fun e eH => hF b hb e ((spec b).1 eH)
  have bound := membership_bound (J:=fun b => (H b).card) ha hc he
  refine ⟨fun b _ => ⟨(spec b).1,(spec b).2.2⟩,bound.1,
    (half bound.1 bound.2 hk hl).trans (Nat.mul_le_mul_left _ (card_le_card ?_))⟩
  intro i hi
  obtain ⟨h,g⟩ := mem_filter.mp hi
  obtain ⟨mem,inc⟩ := mem_filter.mp h
  exact mem_filter.mpr ⟨mem,mem_filter.mpr ⟨ha i mem,inc,g⟩⟩

end
end EpsNets3D.Transversals.Priority
