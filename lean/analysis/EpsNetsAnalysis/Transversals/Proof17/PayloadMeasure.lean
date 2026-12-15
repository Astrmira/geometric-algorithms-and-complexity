module

public import EpsNetsAnalysis.Transversals.Proof17.LineCapacity

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}
variable {u v : Payload} {k : ℕ}
variable {w : Weights} {d : Bool}

def weight (w : Weights) (u : Payload) :=
  (w.map fun x => if x.1 = u then x.2 else 0).sum

def prob (w : Weights) (u : Payload) := (weight w u:ℝ)/mass w

theorem project (w : Weights) (P : Payload → Prop) [DecidablePred P] :
    ∑ u ∈ univ.filter P, weight w u = (w.map fun x => if P x.1 then x.2 else 0).sum := by
  induction w with
  | nil => simp [weight]
  | cons x w ih =>
    have t (u : Payload) : weight (x::w) u = (if x.1 = u then x.2 else 0) + weight w u := rfl
    simp only [t,sum_add_distrib,ih,List.map_cons,List.sum_cons]
    rw [sum_ite_eq];simp

theorem projection (w : Weights) (P : Payload → Prop) [DecidablePred P] :
    ∑ u ∈ univ.filter P, prob w u =
    (((w.map fun x => if P x.1 then x.2 else 0).sum:ℕ):ℝ)/mass w := by
  simp only [prob,←sum_div,←Nat.cast_sum,project]

theorem nonneg (w : Weights) (u : Payload) : 0 ≤ prob w u := by unfold prob;positivity

theorem normalized (h : Balanced w) : ∑ u, prob w u = 1 := by
  have z : (mass w:ℝ) ≠ 0 := by exact_mod_cast h.1.ne'
  have t := projection w (fun _ => True)
  simp only [↓reduceIte,filter_true] at t
  exact t.trans (div_self z)

theorem live_mass (a : Compatible f w) (h : prob w u ≠ 0) : Present f u := by
  by_contra k
  have z : weight w u = 0 := by
    apply List.sum_eq_zero
    intro n t
    obtain ⟨x,r,rfl⟩ := List.mem_map.mp t
    exact ite_eq_right (show x.1 ≠ u from fun b => k (b ▸ a x r))
  simp [prob,z] at h

theorem marginal (h : Balanced w) (i : Label) :
    ∑ u ∈ univ.filter (fun u => has u i), prob w u = 3/14 := by
  rw [projection]
  have z : (0:ℝ) < mass w := by exact_mod_cast h.1
  apply (div_eq_iff z.ne').mpr
  change (through w i:ℝ) = _
  have t : 14*(through w i:ℝ) = 3*mass w := by exact_mod_cast h.2.1 i
  linarith

theorem side_mass (h : Balanced w) (d : Bool) :
    3/14 ≤ ∑ u ∈ univ.filter (fun u => fixed u = some d), prob w u := by
  rw [projection]
  have z : (0:ℝ) < mass w := by exact_mod_cast h.1
  apply (le_div_iff₀ z).mpr
  change _ ≤ (margin w d:ℝ)
  have t : 3*(mass w:ℝ) ≤ 14*margin w d := by exact_mod_cast h.2.2 d
  linarith

end
end EpsNets3D.Transversals.Records.Assign
