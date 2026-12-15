module

public import EpsNetsAnalysis.Transversals.Proof17.OrderCells

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}

def strict (v : A → Space 3) (S : Finset A) : Set Score :=
  {x | ∀ i ∉ S, ∀ j ∈ S, 0 < gapAt v i j x}

omit [DecidableEq A] in
theorem strict_open (v : A → Space 3) (S : Finset A) : Patch ⊤ (strict v S) := by
  refine ⟨fun _ _ => Submodule.mem_top,?_,?_⟩
  · intro x hx y hy r s hr hs e i u j m
    exact convex_halfSpace_gt (gapAt v i j).isLinear 0 (hx i u j m) (hy i u j m) hr hs e
  intro x hx y _
  refine eventually_all.mpr fun i => ?_
  by_cases u : i ∈ S
  · exact Eventually.of_forall fun _ t => (t u).elim
  have z : ∀ᶠ r : ℝ in 𝓝 0, ∀ j ∈ S, 0 < gapAt v i j (x+r • y) := by
    refine (eventually_all_finset _).mpr fun j m => ?_
    have c : Continuous (fun r : ℝ => gapAt v i j (x+r • y)) := by
      simp only [map_add,map_smul,smul_eq_mul];fun_prop
    exact c.continuousAt.eventually (eventually_gt_nhds (by simpa using hx i u j m))
  exact z.mono fun _ t _ => t

theorem strict_cut (v : A → Space 3) (S : Finset A) :
    (strict v S).Nonempty ↔ cut v S := by
  refine ⟨fun ⟨x,t⟩ => ⟨x,fun i j => sub_pos.mp (t _ (mem_compl.mp i.property) _ j.property)⟩,?_⟩
  rintro ⟨x,t⟩
  exact ⟨x,fun i u j m => sub_pos.mpr (t ⟨i,mem_compl.mpr u⟩ ⟨j,m⟩)⟩

theorem strict_count (v : A → Space 3) (k : ℕ) :
    cells (signs v) (∑ S : Parts A k, test (strict v S.val)) = -countCuts v k := by
  rw [map_sum,countCuts,← sum_neg_distrib]
  refine sum_congr rfl fun S _ => ?_
  have t : Reads (signs v) Set.univ (strict v S.val) :=
    fun _ _ _ _ c h i m j n => (c _ (belongs v i j)).2.mp (h i m j n)
  rw [value _ (strict_open v S.val) t,mass,strict_cut,score_dim]
  unfold flag
  split <;> norm_num

/-- 两点并列时，给其余的同分点分别以零和一的权重读数，再取平均。 -/
def twin (v : A → Space 3) (k : ℕ) (D : Parts A 2) (x : Score) :=
  let p := (listing D 0).val
  off (wall v p D.val) x *
    half (gapAt v p) D.valᶜ (fun j => flag (j+1=k)) x

theorem twins_zero (g : General v univ) (m : 4 ≤ Fintype.card A) (k : ℕ) :
    cells (signs v) (∑ D : Parts A 2, twin v k D) = 0 := by
  rw [map_sum]
  exact sum_eq_zero fun D _ =>
    (pencil g m (listing D 0).property (size_part D)).half_zero (fun j => flag (j+1=k))

def ray (v : A → Space 3) (T : Parts A 3) (f : ℕ → ℝ) (x : Score) :=
  let p := triple T 0
  off (wall v p T.val) x * f (topAt v p x).card


end
end EpsNets3D.Transversals.Records.Fan
