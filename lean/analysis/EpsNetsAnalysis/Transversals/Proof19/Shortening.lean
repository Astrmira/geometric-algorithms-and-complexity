module

public import EpsNetsAnalysis.Transversals.Proof19.ShortProofs

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}
  {l : Option F ↪ I} {H : J → Option F ↪ I} {e : J} {A B : Finset J}

theorem support_budget (h : Expands H τ) {x : J → I → F} (c : A.card ≤ 2*τ)
    (p : ∀ e ∈ A, Dual (H e) (x e)) (v : ∀ e ∈ A, x e ≠ 0) :
    A.card ≤ 2 * wt (∑ e ∈ A, x e) := by
  have r := h A c
  rw [show 4*(Fintype.card F+1)*A.card = 2*(2*(Fintype.card F+1)*A.card) by ring] at r
  have := total_loss p v
  omega

theorem shorten (h : Expands H τ) (p : Der H (2*τ) a) (s : 2*wt a ≤ τ) : Der H τ a := by
  obtain ⟨A,x,c,r,v,rfl⟩ := active p
  exact ⟨A,x,(support_budget h c r v).trans s,r,rfl⟩

/-- 一行用局部距离三，两行用并大小的整数性。单靠实数斜率不足以排除后一种情况。 -/
theorem no_single (h : Expands H τ) (p : Der H (2*τ) a) (s : wt a ≤ 1) : a = 0 := by
  obtain ⟨A,x,c,r,v,rfl⟩ := active p
  have k := support_budget h c r v
  have g : A.card ≤ 2 := by omega
  interval_cases y : A.card
  · rw [card_eq_zero.mp y,sum_empty]
  · obtain ⟨e,rfl⟩ := card_eq_one.mp y
    rw [sum_singleton] at s
    have := dual_distance (r e (mem_singleton_self _)) (v e (mem_singleton_self _))
    omega
  have t := total_loss r v
  have z := h A (by rwa [y])
  rw [y] at t z
  omega

theorem stable (h : Expands H τ) (s : 2*wt a ≤ τ) (v : 2*wt b ≤ τ)
    (d : Der H τ (a-b)) : Der H τ a ↔ Der H τ b := by
  constructor
  · intro l
    apply shorten h _ v
    simpa using l.add d.neg
  intro l
  apply shorten h _ s
  simpa using d.add l

end
end EpsNets3D.Transversals.Hard.Code
