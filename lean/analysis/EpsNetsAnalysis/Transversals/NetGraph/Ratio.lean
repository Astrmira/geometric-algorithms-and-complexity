module

public import EpsNetsAnalysis.Transversals.NetGraph.Rest

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {u v t : I} {d : I → I → ℝ}

variable [Fintype I] {P : I → ℂ} {G : Graph I} {S : Finset I}

def firstBranch (a : Small d) := assembly a (Matching.output (available d))

theorem first_good (a : Small d) : good d (firstBranch a) := assembly_good _ _

theorem first_bound (a : Small d) (h : good d G) :
    5 * total (firstBranch a) + 4 * total (forced d) ≤ 9 * total G := by
  have q := Matching.output_five (available d) (common d G) (contributes a h) (deg_le a G)
  have g := split_cost h
  have r := rest_bound d G
  have w := extra_rows a h
  have s := assembly_bound a (Matching.output (available d))
  unfold firstBranch
  omega

def solve (h : Function.Injective P) : Graph I :=
  let L := firstBranch (four h)
  let R := sparse h
  if cost L ≤ cost R then L else R

theorem feasible (h : Function.Injective P) : good (metric P) (solve h) := by
  unfold solve
  dsimp only
  split
  · exact first_good _
  exact (sparse_ok h).1

theorem choice_cost (h : Function.Injective P) :
    cost (solve h) = min (cost (firstBranch (four h))) (cost (sparse h)) := by
  unfold solve
  dsimp only
  split
  · exact (min_eq_left (by assumption)).symm
  · exact (min_eq_right (le_of_not_ge (by assumption))).symm

/-- 平面允许距离平局。将近似比直接写成对所有可行无向图的整数不等式。 -/
theorem ratio (h : Function.Injective P) (g : good (metric P) G) :
    17 * cost (solve h) ≤ 27 * cost G := by
  rw [choice_cost]
  rcases subsingleton_or_nontrivial I with small|big
  · have z (H : Graph I) : cost H = 0 := by
      have m (x : I) : H.adj x = ∅ := eq_empty_iff_forall_notMem.mpr
        (fun j => by rw [Subsingleton.elim j x]; exact H.free x)
      simp [cost,total,mass,m]
    rw [z,z,z];decide
  have q := first_bound (four h) g
  have n := forced_lower (metric P)
  have r := (sparse_ok h).2
  have f := twice (firstBranch (four h))
  have v := twice G
  omega

theorem approximation (h : Function.Injective P) :
    good (metric P) (solve h) ∧
    ∀ Q : Graph I, good (metric P) Q → 17 * cost (solve h) ≤ 27 * cost Q :=
  ⟨feasible h,fun _ => ratio h⟩

end
end EpsNets3D.Transversals.NetGraph
