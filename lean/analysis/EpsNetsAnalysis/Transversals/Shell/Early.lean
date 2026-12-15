module

public import EpsNetsAnalysis.Transversals.Shell.Phase
public import EpsNetsAnalysis.Transversals.Shell.Span
public import EpsNetsAnalysis.Transversals.Shell.Late

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}

variable {S : Finset I} {p q : I} {f : I → ℕ}

variable {K W h L₀ : ℝ}

variable {k : Key} {K₀ : ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B : J → Branch b} {T : Finset J}
  {d P₀ L N : ℕ} {P : I → Test d} {M W₀ w : ℝ} {Y₁ : ℕ → Finset J}

variable [Fintype I] [DecidableEq I] [DecidableEq J]

variable {R Q : ℕ} {H : ℝ}


def earlyFee (d L : ℕ) (M w H : ℝ) := M*(L*Octant.stripRate d w H)

theorem early (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (q : P₀ < Q*R) (r : 0 < R) (a : 0 ≤ H)
    (h : (P₀+1:ℝ)*(Q*((2^R : ℕ):ℝ)) ≤ exp H) (u : 0 < w)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧
      Span X (G j) (A₀ j) Y g b (z₀ j) (a₀ j) ∧ ∀ p ∈ A₀ j,
        Interior X (G j) Y g b (z₀ j) (o j) (a₀ j) (times j p) p ∧
        p ∈ block X Y σ (start b (index b (z₀ j) (o j)) (times j p)) (a₀ j) ∧
        First X Y σ R b (index b (z₀ j) (o j)) (a₀ j) (times j p)) :
    TimeGrid.Budget G Y₁ L M (earlyFee d L M w H*X.card) := by
  apply TimeGrid.Budget.constant (C:=Octant.stripRate d w H*X.card) _
    (by unfold earlyFee;exact le_of_eq (by ring))
  intro i t
  let l := fun j => index b (z₀ j) (o j)
  let V := fun j => finish b (l j) (times j) (A₀ j)
  let f := fun j => tier R (block X Y σ (l j) (a₀ j)).card
  apply Pockets.net (m:=floorSize R) (q:=f) (chain X Y σ (Y₁ i) l a₀)
    (chain X Y σ (Y₁ i) V a₀) _ _ _ _ _ _ _ _ m a u (by positivity) h dim
    (s i t) (fun j l => (y i t j l).1)
  · exact fun _ _ => tier_upper r _
  · intro j v
    have n : (A₀ j).Nonempty := card_pos.mp (Nat.cast_pos.mp
      ((div_pos (by positivity) u).trans_le (y i t j v).1))
    exact remains n (fun _ b => ((y i t j v).2.2 _ b).2.2)
  · exact fun _ _ => along _ _ _ _ (finish_le ..)
  · exact fun _ _ => tier_bound r ((card_filter_le ..).trans m) q
  · exact fun _ _ => filter_subset ..
  · exact fun _ _ => floor_pos ..
  · exact fun _ v _ d => initial_sub (((y i t _ v).2.2 _ d).2.1)
  intro x
  refine ⟨g,fun p => -Y p,fun p => score b (g p) (Y p) (Y x),?_⟩
  intro j v z U t₁
  exact envelope e z (fun _ d => ((y i t j v).2.2 _ d).1) (y i t j v).2.1 t₁

end
end EpsNets3D.Transversals.Shell
