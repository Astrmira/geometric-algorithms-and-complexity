module

public import EpsNetsAnalysis.Transversals.Cross.Most
public import EpsNetsAnalysis.Transversals.Cross.Logs

@[expose] public section

namespace EpsNets3D.Transversals.Cross
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ ζ : Type} {X A B Y : Finset I} {x y : I}
  {f : I → α} {g : I → β} {c : I → γ} {t : I → ζ}
  {d i j k l a b p n D : ℕ} {K M w u v : ℝ}

open TimeGrid
variable {F : ℕ → I → α} {H : ℕ → I → β} {N : ℕ}


theorem Grid.slope (r : Grid X F H) (K : ℝ) (N i k l : ℕ) :
    Most X K X.card (fun x => k ≤ l →
      field N X F H x i k-field N X F H x i l ≤ (l:ℝ)-k+K) := by
  by_cases h : k ≤ l
  · let z := fun x => population X F H x i l*(population X F H x i k)⁻¹
    have q : (∑ x ∈ X,z x) ≤ X.card*exp ((l:ℝ)-k) :=
      split_cost (r.cols h i) (fun x m => by
        convert r.number h i x m using 1
        congr 3
        exact Subsingleton.elim _ _)
    unfold Most
    apply (mul_le_mul_iff_left₀ (exp_pos ((l:ℝ)-k))).mp
    rw [mul_right_comm]
    apply markov (z:=z) (fun x _ => by unfold z population;positivity) q
    · exact fun _ m => (failure.mp m).1
    intro x m
    obtain ⟨a,b⟩ := failure.mp m
    have v := not_le.mp (fun y => b (fun _ => y))
    change exp K*exp ((l:ℝ)-k) ≤ population X F H x i l*(population X F H x i k)⁻¹
    rw [← exp_add,← along N _ _ a,exp_le_exp,add_comm]
    exact v.le
  exact Most.all (fun _ _ x => (h x).elim) (by positivity)

theorem Grid.corner (r : Grid X F H) (K : ℝ) (N i j k l : ℕ) :
    Most X K X.card (fun x => i ≤ j → k ≤ l →
      field N X F H x j k+field N X F H x i l ≤
        field N X F H x i k+field N X F H x j l+K) := by
  by_cases h : i ≤ j ∧ k ≤ l
  · have q := cross_cost (r.rows h.1 l) (r.cols h.2 i) (fun x _ => r.meet h.1 h.2 x)
    unfold Most
    apply markov _ q
    · exact fun _ m => (failure.mp m).1
    · intro x m
      obtain ⟨a,b⟩ := failure.mp m
      have v := not_le.mp (fun y => b (fun _ _ => y))
      apply le_trans (b:=exp (field N X F H x j k+field N X F H x i l
          -field N X F H x i k-field N X F H x j l))
      · rw [exp_le_exp];linarith only [v]
      exact (four N F H a i j k l).le
    intro x _;positivity
  exact Most.all (fun _ _ x y => (h ⟨x,y⟩).elim) (by positivity)

end
end EpsNets3D.Transversals.Cross
