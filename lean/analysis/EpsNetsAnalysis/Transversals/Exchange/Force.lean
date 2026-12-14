module

public import EpsNetsAnalysis.Transversals.Exchange.Yield
public import EpsNetsAnalysis.Transversals.Sample.Bound

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {A B Ω Ψ : Type} [Fintype A] [Fintype B] [Fintype Ω] [Fintype Ψ]
    [DecidableEq A] [DecidableEq B]


theorem flag_omitted {P S : Finset A} (h : S ⊆ P) :
    count (flag (paintSet P S)) = (P.card:ℝ)-S.card := by
  rw [count_card]
  have e : univ.filter (fun i => flag (paintSet P S) i=true) = P \ S := by
    ext i
    rw [mem_filter]
    by_cases u : i ∈ P <;> by_cases w : i ∈ S <;> simp [flag,paintSet,u,w]
  rw [e,card_sdiff_of_subset h,Nat.cast_sub (card_le_card h)]

def Force (G : Chip A) (P : Finset A) (H d : ℕ) (t : ℝ) :=
  ∀ k,Keys H k → ∀ S ⊆ P,(∀ i,(G.best (paintSet P S) i:ℝ) ≤ (k:ℝ)*d/16384) →
    t*Fintype.card A ≤ 32768*k*H*((P.card:ℝ)-S.card)

theorem fixed (g : Scale H t) (a : 0 < d) (r : 2*t*exp t*log H ≤ d)
    {G : Round A Ω} (v : G.Valid H d t g.basic) :
    ∃ (F : Chip A) (P : Finset A),F.legal ∧ H*(P.card:ℝ) ≤ 128*Fintype.card A ∧
      Force F P H d t := by
  obtain ⟨x,e⟩ := choose_turns g a r v
  obtain ⟨y,u,w⟩ := retain g a v x
  obtain ⟨T,a₁,a₂⟩ := v.2.1
  let P := univ.filter fun i => y i = true
  refine ⟨G.stage.chip x,P,⟨_,a₁,a₂ x⟩,by rw [count_card] at w; exact w,?_⟩
  intro k h S z i
  let c := paintSet P S
  have l : active c = y := by
    change holds (paintSet P S) = y
    rw [hold_set]
    funext j
    simp [P]
  have b : 0 < (Fintype.card A:ℝ) := by
    rw [v.1]
    have := g.nz
    positivity
  rw [←flag_omitted z]
  by_contra! j
  have o := received g h a b (count_pos _) j.le
    (show G.stage.toll x (active c) ≤ d*(Fintype.card A:ℝ)/16 by rw [l];exact u)
    (e k h (flag c)) (v.2.2.2.2 k h x c (fun _ => 0))
  have s := score_yield (G.stage.chip x) c _ (by positivity) i
  rw [l] at s
  linarith only [o, mul_le_mul_of_nonneg_left s (Nat.cast_nonneg (α:=ℝ) H),
    mul_le_mul_of_nonneg_left w (show 0 ≤ (k:ℝ)*d by positivity)]

end
end EpsNets3D.Transversals.Exchange
