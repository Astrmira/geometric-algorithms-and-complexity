module

public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section
namespace EpsNets3D.Transversals.GirthGap
open Finset
open scoped Classical

variable {V : Type} {E : Finset (V × V)} {U : Finset V}

/-- 每条无向边任取一个方向存放。删掉诱导边的首端，所余点集独立。 -/
theorem prune (E : Finset (V × V)) (U : Finset V) :
    ∃ T ⊆ U, (∀ e ∈ E, e.1 ∈ T → e.2 ∉ T) ∧
      U.card ≤ T.card + (E.filter fun e => e.1 ∈ U ∧ e.2 ∈ U).card := by
  let F := E.filter fun e => e.1 ∈ U ∧ e.2 ∈ U
  let D := F.image Prod.fst
  have sub : D ⊆ U := by
    intro x hx
    obtain ⟨e,h,rfl⟩ := mem_image.mp hx
    exact (mem_filter.mp h).2.1
  refine ⟨U \ D, sdiff_subset, ?_, ?_⟩
  · intro e he ha hb
    have h : e ∈ F := mem_filter.mpr ⟨he, (mem_sdiff.mp ha).1, (mem_sdiff.mp hb).1⟩
    exact (mem_sdiff.mp ha).2 (mem_image.mpr ⟨e,h,rfl⟩)
  · have size : D.card ≤ F.card := card_image_le
    rw [card_sdiff_of_subset sub]
    change U.card ≤ U.card - D.card + F.card
    omega

/-- 每个点的总入出度为三。允许任意方向，两个方向的度数不必相同。 -/
def CubicOn (E : Finset (V × V)) (X : Finset V) : Prop :=
  ∀ x ∈ X, (E.filter (fun e => e.1 = x)).card + (E.filter (fun e => e.2 = x)).card = 3

private theorem ends (E : Finset (V × V)) (U : Finset V) (f : V × V → V) :
    ∑ x ∈ U, (E.filter fun e => f e = x).card =
      ∑ e ∈ E, if f e ∈ U then 1 else 0 := by
  simp only [card_filter]
  rw [sum_comm]
  refine sum_congr rfl ?_
  intro e _
  by_cases a : f e ∈ U
  · rw [sum_eq_single_of_mem (f e) a (by
      intro x _ hx
      exact ite_eq_right (Ne.symm hx))]
    simp [a]
  · rw [ite_eq_right a]
    apply sum_eq_zero
    intro x hx
    exact ite_eq_right (fun h : f e = x => a (h.symm ▸ hx))

/-- 逐端计数推出割的估计，独立数的输入只需是一个上界。 -/
theorem cut {X : Finset V} {α : ℕ} (deg : CubicOn E X) (sub : U ⊆ X)
    (bound : ∀ T ⊆ X, (∀ e ∈ E, e.1 ∈ T → e.2 ∉ T) → T.card ≤ α) :
    (X \ U).card + (E.filter fun e => ¬ (e.1 ∈ U ↔ e.2 ∈ U)).card ≤ X.card + 2 * α := by
  obtain ⟨T,ht,ind,h⟩ := prune E U
  have top := bound T (ht.trans sub) ind
  have count : (∑ x ∈ U, ((E.filter (fun e => e.1 = x)).card +
      (E.filter (fun e => e.2 = x)).card)) = 3 * U.card := by
    rw [sum_congr rfl (fun x hx => deg x (sub hx))]
    simp [mul_comm]
  rw [sum_add_distrib, ends E U Prod.fst, ends E U Prod.snd, ← sum_add_distrib] at count
  have split : (E.filter fun e => ¬ (e.1 ∈ U ↔ e.2 ∈ U)).card +
      2 * (E.filter fun e => e.1 ∈ U ∧ e.2 ∈ U).card = 3 * U.card := by
    rw [← count, card_filter, card_filter, mul_sum, ← sum_add_distrib]
    refine sum_congr rfl ?_
    intro e _
    by_cases a : e.1 ∈ U <;> by_cases b : e.2 ∈ U <;> simp [a,b]
  rw [card_sdiff_of_subset sub]
  have := card_le_card sub
  omega

/-- 单个端口位减去该连接的违约数，至多等于是否跨割。 -/
theorem port (x y p : Bool) :
    p.toNat ≤ (xor x y).toNat + (xor (xor x y) p).toNat ∧
    (xor (xor x y) (xor x y)).toNat = 0 := by
  cases x <;> cases y <;> cases p <;> decide

/-- 计分不等式推出两侧的正底和否侧的额外间隔。使用自然数避免有符号截断。 -/
theorem thresholds {n k K α r weight bad : ℕ} (side : α ≤ k) (base : k ≤ 2*K)
    (heavy : 40*r*k + 2*k + 2*K ≤ weight)
    (score : weight ≤ 40*r*k + 2*α + bad) :
    k ≤ bad ∧ (1140*α + n ≤ 1140*K → 570*(2*k) + n ≤ 570*bad) := by
  constructor <;> omega

end EpsNets3D.Transversals.GirthGap
