module

public import EpsNetsAnalysis.Transversals.Remaining.HullKeep

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

variable [Fintype I] {x : Fin (m+1) → I}

def Shell.height (a : Shell R) (S : Finset I) := ((a.take S).card:ℝ)

theorem Shell.step (a : Shell R) (x : Fin (m+1) → I) (k : Fin (m+1)) :
    a.height (support x) ≤ a.height (without x k) + fresh R (without x k) (x k)
      + if lost a x k then 1 else 0 := by
  have e := (card_le_card (a.retain x k))
  have h : a.height (support x) ≤ a.height (without x k)+1 := by
    unfold height
    have z : (a.take (support x)).card ≤ (a.take (without x k)).card+1 := by
      by_cases g : x k ∈ a.take (support x)
      · have w := card_erase_add_one g
        omega
      rw [erase_eq_of_notMem g] at e
      omega
    exact_mod_cast z
  by_cases u : x k ∈ useful R (without x k)
  · simp only [fresh,ite_eq_left u]
    split <;> linarith
  simp only [fresh,ite_eq_right u,add_zero]
  split
  · exact h
  · next n =>
    have t : (a.take (support x)).card ≤ (a.take (without x k)).card := le_of_not_gt fun b => n ⟨b,u⟩
    unfold height
    rw [add_zero]
    exact_mod_cast t

theorem Shell.save (a : Shell R) (q : Prune R (a.take (support x))) :
    4*(visited R (support x):ℝ)+(univ.filter (lost a x)).card ≤
      4*a.height (support x) := by
  let F := univ.filter (lost a x)
  have sub : F.image x ⊆ a.take (support x) := by
    intro i h
    obtain ⟨k,hk,rfl⟩ := mem_image.mp h
    exact (a.loss (mem_filter.mp hk).2).2.1
  have z : ∀ i ∈ F.image x, soft R (a.take (support x)) i := by
    intro i h
    obtain ⟨k,hk,rfl⟩ := mem_image.mp h
    exact a.soft_loss (mem_filter.mp hk).2
  obtain ⟨A,hA,t,g⟩ := q _ sub z
  rw [card_image_of_injOn a.loss_inj] at t
  change F.card ≤ 4*A.card at t
  have c : Cover (targets R (support x)) (a.take (support x) \ A) := by
    intro j
    exact g j.val (a.hit _ j.val j.property)
  have y : visited R (support x) ≤ (a.take (support x) \ A).card := c.opt_le
  have e := card_sdiff_add_card_eq_card (hA.trans sub)
  unfold height
  change 4*(visited R (support x):ℝ)+(F.card:ℝ) ≤ _
  exact_mod_cast show 4*visited R (support x)+F.card ≤ 4*(a.take (support x)).card by omega

end
end EpsNets3D.Transversals.Records
