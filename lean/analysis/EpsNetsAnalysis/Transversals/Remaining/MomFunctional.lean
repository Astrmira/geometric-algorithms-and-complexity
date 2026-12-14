module

public import EpsNetsAnalysis.Transversals.Remaining.MomBeta
public import EpsNetsAnalysis.Transversals.Remaining.AnchorBonus

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

variable {t : ℕ} {q : ℝ} {w : I → E} {f g : ℝ → ℝ} {h : 0 < t}

def functional (w : I → E) (p : Law I) (q : ℝ) (h : 0 < t) (f : ℝ → ℝ) :=
  bonus w p q h 0 (wedge f) + bonus w p q h 1 (zeroth f) + (1/2)*bonus w p q h 2 f

theorem functional_add (w : I → E) (p : Law I) (q : ℝ) (h : 0 < t) (c : Continuous f)
    (d : Continuous g) :
    functional w p q h (fun z => f z + g z) = functional w p q h f + functional w p q h g := by
  have a : wedge (fun z => f z + g z) = fun x => wedge f x + wedge g x := by
    ext x
    rw [wedge,zeroth_add c d,first_add c d,wedge,wedge]
    ring
  rw [functional,a,show zeroth (fun z => f z + g z) = fun x => zeroth f x + zeroth g x
    from funext (zeroth_add c d)]
  simp only [functional,bonus_add]
  ring

theorem functional_scale (w : I → E) (p : Law I) (q : ℝ) (h : 0 < t) (a : ℝ) (f : ℝ → ℝ) :
    functional w p q h (fun z => a * f z) = a * functional w p q h f := by
  have e : wedge (fun z => a*f z) = fun x => a*wedge f x := by
    ext x
    rw [wedge,zeroth_scale,first_scale,wedge]
    ring
  rw [functional,e,show zeroth (fun z => a*f z) = fun x => a*zeroth f x
    from funext (zeroth_scale a f)]
  simp only [functional,bonus_scale]
  ring

theorem functional_pos (e : SeenBy R w) (l : Rich R p q) (lo : 0 ≤ q)
    (c : Continuous f) (u : ∀ z ∈ Set.Icc (0:ℝ) 1, 0 ≤ f z) :
    usefulMass R p t * wedge f q ≤ functional w p q h f := by
  have a := bonus_high (h:=h) (f:=wedge f) e l (fun _ => wedge_nn c u) (fun _ => wedge_grows c u lo)
  exact le_add_of_le_of_nonneg (le_add_of_le_of_nonneg a (bonus_nn (f:=zeroth f) (fun _ => zeroth_nn u)))
    (mul_nonneg (by norm_num) (bonus_nn u))

theorem functional_trial {v : Cloud I} (s : Fits R v) (l : Rich R p q) (lo : 0 ≤ q)
    (c : Continuous f) (u : ∀ z ∈ Set.Icc (0:ℝ) 1, 0 ≤ f z) (n : ℕ) :
    usefulMass R p t * wedge f q ≤ functional (v n) (divided p n) q h f := by
  rw [← (divided_splits p n).useful]
  exact functional_pos (s n).1 (split_mass (divided_splits p n) l) lo c u

end
end EpsNets3D.Transversals.Records
